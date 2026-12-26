"use client";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import CircularProgress from "@mui/material/CircularProgress";
import axiosInstance from "../../../lib/axios";
import { CONTACT, PAYMENT_OPTIONS, REQ_API_TYPE, REQ_TYPES } from "@/data/site";
import { pc } from "@/data/primecheck";
import { units } from "@/data/services";

/** Service choices: same list as the approved design, plus every specialty page. */
const BASE = ["General consultation", "PrimeCheck · help me choose", ...pc.map((p) => `PrimeCheck ${p.n}`), "PrimeCheck Breast",
  "Child immunisation", "PrimeCheck · corporate / HMO enquiry", "Heart surgery consultation", "Pacemaker / ICD consultation",
  "Vascular consultation", "C-arm guided procedure", "Cardiothoracic referral", "Gold Star sponsorship enquiry",
  "PrimeMaternity booking", "Gynaecology clinic", "Surgical consultation", "Endoscopy", "Dialysis", "Intensive care enquiry",
  "Diagnostic test", "Oncology / chemotherapy"];
export const SERVICE_OPTIONS = [...new Set([...BASE, ...Object.values(units).map((u) => u.svc), "Other"])];

const today = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return [values.year, values.month, values.day].join("-");
};
const empty = { referrer: "", name: "", phone: "", email: "", date: "", payment: PAYMENT_OPTIONS[0], message: "" };

/** Map requested names onto the option list; unknown names become "Other" and go into the message. */
const normalise = (list) => {
  const known = [], unknown = [];
  list.filter(Boolean).forEach((v) => (SERVICE_OPTIONS.includes(v) ? known : unknown).push(v));
  if (unknown.length) known.push("Other");
  return { rows: [...new Set(known)], note: unknown.join(", ") };
};

function Form({ initialType, initialServices = [] }) {
  const [rq, setRq] = useState(REQ_TYPES.includes(initialType) ? initialType : "Appointment");
  const [f, setF] = useState(empty);
  const [rows, setRows] = useState([""]); // one or more chosen services
  const [bad, setBad] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [err, setErr] = useState("");
  const [minDate, setMinDate] = useState("");
  const pending = useRef(false);
  const retry = useRef(null);
  const [reference, setReference] = useState("");
  const refs = { email: useRef(null), date: useRef(null), name: useRef(null), phone: useRef(null), service: useRef(null) };
  const doneRef = useRef(null);

  useEffect(() => setMinDate(today()), []);
  useEffect(() => {
    if (REQ_TYPES.includes(initialType)) setRq(initialType);
    if (initialServices.length) {
      const { rows: r, note } = normalise(initialServices);
      setRows(r.length ? r : [""]);
      if (note) setF((x) => ({ ...x, message: note }));
    }
  }, [initialType, initialServices.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps

  const services = [...new Set(rows.filter(Boolean))];
  const setRow = (i) => (e) => { const v = e.target.value; setRows((r) => r.map((x, k) => (k === i ? v : x))); if (bad.service) setBad((b) => ({ ...b, service: false })); };
  const addRow = () => setRows((r) => [...r, ""]);
  const removeRow = (i) => setRows((r) => r.filter((_, k) => k !== i));
  const lastRef = useRef(null);
  const prevLen = useRef(1);
  useEffect(() => { if (rows.length > prevLen.current) lastRef.current?.focus(); prevLen.current = rows.length; }, [rows.length]);

  const set = (k) => (e) => { setF((x) => ({ ...x, [k]: e.target.value })); if (bad[k]) setBad((b) => ({ ...b, [k]: false })); };
  const ref = rq === "Refer a patient";
  const sponsor = rq === "Sponsor or partner";

  const summary = useMemo(() => [
    `${rq} – Gracespring Hospitals`, `Service: ${services.join(", ") || "-"}`, `Name: ${f.name || "-"}`, `Phone: ${f.phone || "-"}`,
    f.date ? `Preferred date: ${f.date}` : "", ref && f.referrer ? `Referred by: ${f.referrer}` : "", `Payment: ${f.payment}`,
    f.message ? `Note: ${f.message}` : "",
  ].filter(Boolean).join("\n"), [rq, f, ref, services.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
  const wa = `${CONTACT.whatsapp}?text=${encodeURIComponent(summary)}`;

  const submit = async (e) => {
    e.preventDefault();
    if (pending.current) return;
    const number = parsePhoneNumberFromString(f.phone.trim(), { defaultCountry: "NG", extract: false });
    const checks = {
      name: f.name.trim().length > 1,
      phone: number?.isPossible() && !number.ext,
      email: !!f.email.trim() && refs.email.current.validity.valid,
      date: refs.date.current.validity.valid && (!f.date || f.date >= today()),
      service: services.length > 0
    };
    const nb = Object.fromEntries(Object.entries(checks).map(([k, ok]) => [k, !ok]));
    setBad(nb);
    const first = Object.keys(checks).find((k) => !checks[k]);
    if (first) { refs[first].current?.focus(); return; }

    pending.current = true;
    setState("sending"); setErr("");
    const [firstName, ...rest] = f.name.trim().split(/\s+/);
    const payload = {
      type: REQ_API_TYPE[rq],
      requestType: rq,
      firstName,
      lastName: rest.join(" "),
      email: f.email.trim(),
      phone: number.number,
      countryCode: "+" + number.countryCallingCode,
      services,
      service: services.join(", "), // kept for the current /contact endpoint
      preferredDate: f.date || null,
      payment: f.payment,
      referrer: ref ? f.referrer.trim() : "",
      message: f.message.trim(),
      source: typeof window !== "undefined" ? window.location.pathname : "",
    };
    try {
      const signature = JSON.stringify(payload);
      if (retry.current?.signature !== signature) {
        retry.current = { signature, id: window.crypto.randomUUID() };
      }
      const res = await axiosInstance.post("/contact", { ...payload, requestId: retry.current.id },
        { withCredentials: false, timeout: 15000 });
      if (res.data?.status !== "success" || !res.data?.data?.reference) {
        throw new Error("Unexpected response");
      }
      setReference(res.data.data.reference);
      setState("sent");
      setTimeout(() => doneRef.current?.focus(), 0);
    } catch (e2) {
      setState("error");
      setErr(e2?.response?.status === 422 && typeof e2.response.data?.message === "string"
        ? e2.response.data.message
        : "We couldn’t confirm receipt. Retry with the same details or call us.");
    } finally {
      pending.current = false;
    }
  };

  const reset = () => { retry.current = null; setReference(""); setF(empty); setRows([""]); setBad({}); setState("idle"); setRq("Appointment"); };
  const doneText = ref
    ? `Referral for ${f.name} (${services.join(", ")}). Our team will review the referral.`
    : sponsor ? `Thank you, ${f.name}. Our partnerships team will contact you.`
    : `Thank you, ${f.name}. Patient services will call you about ${services.join(", ")} to confirm a time.`;

  if (state === "sent") {
    return (
      <div className="done" ref={doneRef} tabIndex={-1}>
        <h3 style={{ font: "600 24px var(--serif)" }}>Request sent</h3>
        <p style={{ marginTop: 8 }}>{doneText}</p>
        <p className="note" style={{ marginTop: 10 }}>Reference <strong>{reference}</strong>. We’ll send a receipt to {f.email.trim()}. In an emergency, call {CONTACT.phoneDisplay}.</p>
        <div className="row" style={{ marginTop: 16 }}>
          <a className="btn g" href={wa}>Also send on WhatsApp ↗</a>
          <button className="btn o" type="button" onClick={reset}>New request</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="req" role="group" aria-label="Request type">
        {REQ_TYPES.map((r) => <button disabled={state === "sending"} key={r} type="button" aria-pressed={r === rq} onClick={() => setRq(r)}>{r}</button>)}
      </div>
      <form className="card" style={{ padding: "clamp(18px,3vw,28px)" }} noValidate onSubmit={submit}>
        <fieldset disabled={state === "sending"} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
        <div className="f">
          {ref && <div className="full"><label htmlFor="fRef">Referring doctor and hospital</label><input id="fRef" maxLength={255} autoComplete="off" placeholder="e.g. Dr A. Bello, Lekki General" value={f.referrer} onChange={set("referrer")} /></div>}
          <div className={bad.name ? "bad" : ""}><label htmlFor="fName">{ref ? "Patient full name" : sponsor ? "Your name and organisation" : "Your full name"}</label>
            <input id="fName" ref={refs.name} autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!bad.name} /><p className="err">Please enter a name.</p></div>
          <div className={bad.phone ? "bad" : ""}><label htmlFor="fPhone">Phone or WhatsApp (use + for international numbers)</label>
            <input id="fPhone" ref={refs.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 000 0000" value={f.phone} onChange={set("phone")} aria-invalid={!!bad.phone} /><p className="err">Please enter a number we can reach.</p></div>
          <div className={bad.email ? "bad" : ""}><label htmlFor="fEmail">{ref ? "Referrer email for confirmation" : "Email for confirmation"} (required)</label><input id="fEmail" ref={refs.email} required maxLength={254} aria-invalid={!!bad.email} type="email" autoComplete="email" value={f.email} onChange={set("email")} /><p className="err">Enter a valid email address.</p></div>
          <div className={bad.date ? "bad" : ""}><label htmlFor="fDate">Preferred date</label><input id="fDate" ref={refs.date} aria-invalid={!!bad.date} type="date" min={minDate} value={f.date} onChange={set("date")} /><p className="err">Choose today or a future date in Lagos.</p></div>
          <div className={`full${bad.service ? " bad" : ""}`}><label htmlFor="fSvc">Service</label>
            {rows.map((v, i) => {
              const sel = (
                <select id={i === 0 ? "fSvc" : undefined} aria-label={i === 0 ? undefined : "Another service"}
                  ref={i === 0 ? refs.service : i === rows.length - 1 ? lastRef : undefined}
                  value={v} onChange={setRow(i)} aria-invalid={i === 0 ? !!bad.service : undefined}>
                  <option value="">Choose a service…</option>
                  {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              );
              return i === 0 ? <div key="r0">{sel}</div> : (
                <div className="svr" key={`r${i}`}>{sel}<button type="button" aria-label="Remove this service" onClick={() => removeRow(i)}>×</button></div>
              );
            })}
            <button type="button" className="addsvc" disabled={rows.length >= 50} onClick={addRow}>+ Add another service</button>
            <p className="err">Please choose a service.</p></div>
          <div className="full"><label htmlFor="fPay">How will care be paid for?</label>
            <select id="fPay" value={f.payment} onChange={set("payment")}>{PAYMENT_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select></div>
          <div className="full"><label htmlFor="fMsg">{ref ? "Reason for referral and urgency" : sponsor ? "How would you like to help?" : "Anything we should know?"}</label>
            <textarea id="fMsg" maxLength={4000} value={f.message} onChange={set("message")} /></div>
        </div>
        </fieldset>
        <p className="note" style={{ marginTop: 12 }}>Please don&apos;t include detailed medical history. A clinician will take it when we call you.</p>
        {state === "error" && <p className="form-msg" role="alert">{err}</p>}
        <div className="row" style={{ marginTop: 16 }}>
          <button className="btn" type="submit" disabled={state === "sending"}>
            {state === "sending" ? <><CircularProgress size={16} sx={{ color: "#fff" }} /> Sending…</> : "Send request"}
          </button>
          <a className="btn o" href={wa}>Send on WhatsApp ↗</a>
        </div>
      </form>
    </>
  );
}

function FormFromUrl() {
  const p = useSearchParams();
  const list = (p.get("services") || p.get("service") || "").split("|").map((x) => x.trim()).filter(Boolean);
  return <Form initialType={p.get("type")} initialServices={list} />;
}

export default function RequestForm() {
  return (
    <Suspense fallback={<Form />}>
      <FormFromUrl />
    </Suspense>
  );
}

























// "use client";
// import Link from "next/link";
// import { Suspense, useEffect, useMemo, useRef, useState } from "react";
// import { useSearchParams } from "next/navigation";
// import CircularProgress from "@mui/material/CircularProgress";
// import axiosInstance from "../../../lib/axios";
// import { CONTACT, PAYMENT_OPTIONS, REQ_API_TYPE, REQ_TYPES } from "@/data/site";
// import { pc } from "@/data/primecheck";
// import { units } from "@/data/services";

// /** Service choices: same list as the approved design, plus every specialty page. */
// const BASE = ["General consultation", "PrimeCheck · help me choose", ...pc.map((p) => `PrimeCheck ${p.n}`), "PrimeCheck Breast",
//   "Child immunisation", "PrimeCheck · corporate / HMO enquiry", "Heart surgery consultation", "Pacemaker / ICD consultation",
//   "Vascular consultation", "C-arm guided procedure", "Cardiothoracic referral", "Gold Star sponsorship enquiry",
//   "PrimeMaternity booking", "Gynaecology clinic", "Surgical consultation", "Endoscopy", "Dialysis", "Intensive care enquiry",
//   "Diagnostic test", "Oncology / chemotherapy"];
// export const SERVICE_OPTIONS = [...new Set([...BASE, ...Object.values(units).map((u) => u.svc), "Other"])];

// const today = () => {
//   const d = new Date();
//   return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
// };
// const empty = { referrer: "", name: "", phone: "", email: "", date: "", payment: PAYMENT_OPTIONS[0], message: "" };

// /** Map requested names onto the option list; unknown names become "Other" and go into the message. */
// const normalise = (list) => {
//   const known = [], unknown = [];
//   list.filter(Boolean).forEach((v) => (SERVICE_OPTIONS.includes(v) ? known : unknown).push(v));
//   if (unknown.length) known.push("Other");
//   return { rows: [...new Set(known)], note: unknown.join(", ") };
// };

// function Form({ initialType, initialServices = [] }) {
//   const [rq, setRq] = useState(REQ_TYPES.includes(initialType) ? initialType : "Appointment");
//   const [f, setF] = useState(empty);
//   const [rows, setRows] = useState([""]); // one or more chosen services
//   const [bad, setBad] = useState({});
//   const [state, setState] = useState("idle"); // idle | sending | sent | error
//   const [err, setErr] = useState("");
//   const [minDate, setMinDate] = useState("");
//   const refs = { name: useRef(null), phone: useRef(null), service: useRef(null) };
//   const doneRef = useRef(null);

//   useEffect(() => setMinDate(today()), []);
//   useEffect(() => {
//     if (REQ_TYPES.includes(initialType)) setRq(initialType);
//     if (initialServices.length) {
//       const { rows: r, note } = normalise(initialServices);
//       setRows(r.length ? r : [""]);
//       if (note) setF((x) => ({ ...x, message: note }));
//     }
//   }, [initialType, initialServices.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps

//   const services = [...new Set(rows.filter(Boolean))];
//   const setRow = (i) => (e) => { const v = e.target.value; setRows((r) => r.map((x, k) => (k === i ? v : x))); if (bad.service) setBad((b) => ({ ...b, service: false })); };
//   const addRow = () => setRows((r) => [...r, ""]);
//   const removeRow = (i) => setRows((r) => r.filter((_, k) => k !== i));
//   const lastRef = useRef(null);
//   const prevLen = useRef(1);
//   useEffect(() => { if (rows.length > prevLen.current) lastRef.current?.focus(); prevLen.current = rows.length; }, [rows.length]);

//   const set = (k) => (e) => { setF((x) => ({ ...x, [k]: e.target.value })); if (bad[k]) setBad((b) => ({ ...b, [k]: false })); };
//   const ref = rq === "Refer a patient";
//   const sponsor = rq === "Sponsor or partner";

//   const summary = useMemo(() => [
//     `${rq} – Gracespring Hospitals`, `Service: ${services.join(", ") || "-"}`, `Name: ${f.name || "-"}`, `Phone: ${f.phone || "-"}`,
//     f.date ? `Preferred date: ${f.date}` : "", ref && f.referrer ? `Referred by: ${f.referrer}` : "", `Payment: ${f.payment}`,
//     f.message ? `Note: ${f.message}` : "",
//   ].filter(Boolean).join("\n"), [rq, f, ref, services.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
//   const wa = `${CONTACT.whatsapp}?text=${encodeURIComponent(summary)}`;

//   const submit = async (e) => {
//     e.preventDefault();
//     const checks = { name: f.name.trim().length > 1, phone: f.phone.replace(/\D/g, "").length >= 7, service: services.length > 0 };
//     const nb = Object.fromEntries(Object.entries(checks).map(([k, ok]) => [k, !ok]));
//     setBad(nb);
//     const first = Object.keys(checks).find((k) => !checks[k]);
//     if (first) { refs[first].current?.focus(); return; }

//     setState("sending"); setErr("");
//     const [firstName, ...rest] = f.name.trim().split(/\s+/);
//     // All request types go to the existing /contact endpoint for now, tagged with `type`.
//     // When the backend adds a dedicated endpoint, change it here only.
//     const payload = {
//       type: REQ_API_TYPE[rq],
//       requestType: rq,
//       firstName,
//       lastName: rest.join(" ") || "-",
//       email: f.email.trim(),
//       phone: f.phone.trim(),
//       countryCode: "+234",
//       services,
//       service: services.join(", "), // kept for the current /contact endpoint
//       preferredDate: f.date || null,
//       payment: f.payment,
//       referrer: ref ? f.referrer.trim() : "",
//       message: summary,
//       source: typeof window !== "undefined" ? window.location.pathname : "",
//     };
//     try {
//       const res = await axiosInstance.post("/contact", payload);
//       if (res.data?.status && res.data.status !== "success") throw new Error(res.data?.message || "Not sent");
//       setState("sent");
//       setTimeout(() => doneRef.current?.focus(), 0);
//     } catch (e2) {
//       setState("error");
//       setErr(e2?.response?.data?.message || "We couldn't send your request just now. Please send it on WhatsApp or call us.");
//     }
//   };

//   const reset = () => { setF(empty); setRows([""]); setBad({}); setState("idle"); setRq("Appointment"); };
//   const doneText = ref
//     ? `Referral for ${f.name} (${services.join(", ")}). A consultant will confirm acceptance within 24 hours.`
//     : sponsor ? `Thank you, ${f.name}. Our partnerships team will contact you.`
//     : `Thank you, ${f.name}. Patient services will call you about ${services.join(", ")} to confirm a time.`;

//   if (state === "sent") {
//     return (
//       <div className="done" ref={doneRef} tabIndex={-1}>
//         <h3 style={{ font: "600 24px var(--serif)" }}>Request sent</h3>
//         <p style={{ marginTop: 8 }}>{doneText}</p>
//         <p className="note" style={{ marginTop: 10 }}>Our patient services team at {CONTACT.careEmail} has your request. In an emergency, call {CONTACT.phoneDisplay}.</p>
//         <div className="row" style={{ marginTop: 16 }}>
//           <a className="btn g" href={wa}>Also send on WhatsApp ↗</a>
//           <button className="btn o" type="button" onClick={reset}>New request</button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <div className="req" role="group" aria-label="Request type">
//         {REQ_TYPES.map((r) => <button key={r} type="button" aria-pressed={r === rq} onClick={() => setRq(r)}>{r}</button>)}
//       </div>
//       <form className="card" style={{ padding: "clamp(18px,3vw,28px)" }} noValidate onSubmit={submit}>
//         <div className="f">
//           {ref && <div className="full"><label htmlFor="fRef">Referring doctor and hospital</label><input id="fRef" autoComplete="off" placeholder="e.g. Dr A. Bello, Lekki General" value={f.referrer} onChange={set("referrer")} /></div>}
//           <div className={bad.name ? "bad" : ""}><label htmlFor="fName">{ref ? "Patient full name" : sponsor ? "Your name and organisation" : "Your full name"}</label>
//             <input id="fName" ref={refs.name} autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!bad.name} /><p className="err">Please enter a name.</p></div>
//           <div className={bad.phone ? "bad" : ""}><label htmlFor="fPhone">Phone or WhatsApp</label>
//             <input id="fPhone" ref={refs.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 000 0000" value={f.phone} onChange={set("phone")} aria-invalid={!!bad.phone} /><p className="err">Please enter a number we can reach.</p></div>
//           <div><label htmlFor="fEmail">Email (optional)</label><input id="fEmail" type="email" autoComplete="email" value={f.email} onChange={set("email")} /></div>
//           <div><label htmlFor="fDate">Preferred date</label><input id="fDate" type="date" min={minDate} value={f.date} onChange={set("date")} /></div>
//           <div className={`full${bad.service ? " bad" : ""}`}><label htmlFor="fSvc">Service</label>
//             {rows.map((v, i) => {
//               const sel = (
//                 <select id={i === 0 ? "fSvc" : undefined} aria-label={i === 0 ? undefined : "Another service"}
//                   ref={i === 0 ? refs.service : i === rows.length - 1 ? lastRef : undefined}
//                   value={v} onChange={setRow(i)} aria-invalid={i === 0 ? !!bad.service : undefined}>
//                   <option value="">Choose a service…</option>
//                   {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
//                 </select>
//               );
//               return i === 0 ? <div key="r0">{sel}</div> : (
//                 <div className="svr" key={`r${i}`}>{sel}<button type="button" aria-label="Remove this service" onClick={() => removeRow(i)}>×</button></div>
//               );
//             })}
//             <button type="button" className="addsvc" onClick={addRow}>+ Add another service</button>
//             <p className="err">Please choose a service.</p></div>
//           <div className="full"><label htmlFor="fPay">How will care be paid for?</label>
//             <select id="fPay" value={f.payment} onChange={set("payment")}>{PAYMENT_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select></div>
//           <div className="full"><label htmlFor="fMsg">{ref ? "Reason for referral and urgency" : sponsor ? "How would you like to help?" : "Anything we should know?"}</label>
//             <textarea id="fMsg" value={f.message} onChange={set("message")} /></div>
//         </div>
//         <p className="note" style={{ marginTop: 12 }}>Please don&apos;t include detailed medical history. A clinician will take it when we call you.</p>
//         {state === "error" && <p className="form-msg" role="alert">{err}</p>}
//         <div className="row" style={{ marginTop: 16 }}>
//           <button className="btn" type="submit" disabled={state === "sending"}>
//             {state === "sending" ? <><CircularProgress size={16} sx={{ color: "#fff" }} /> Sending…</> : "Send request"}
//           </button>
//           <a className="btn o" href={wa}>Send on WhatsApp ↗</a>
//         </div>
//       </form>
//     </>
//   );
// }

// function FormFromUrl() {
//   const p = useSearchParams();
//   const list = (p.get("services") || p.get("service") || "").split("|").map((x) => x.trim()).filter(Boolean);
//   return <Form initialType={p.get("type")} initialServices={list} />;
// }

// export default function RequestForm() {
//   return (
//     <Suspense fallback={<Form />}>
//       <FormFromUrl />
//     </Suspense>
//   );
// }
