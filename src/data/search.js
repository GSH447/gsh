/**
 * Site-wide search. Builds one index from the service pages, special pages,
 * clinicians and the specialist list, so new content is searchable automatically.
 * SYN maps everyday words people type (piles, keyhole, kidney...) to the words used on the site.
 * Add a synonym here if people search for something and get no result.
 */
import { units, groups } from "./services";
import { CLINICIANS, SPECIALISTS, clinicianPath, clinicianImg } from "./clinicians";
import { href } from "./routes";

export const SYN = {piles:'haemorrhoids',hemorrhoids:'haemorrhoids',keyhole:'laparoscopic',lap:'laparoscopic',chole:'cholecystectomy gallbladder',gallstones:'gallbladder cholecystectomy',gallstone:'gallbladder cholecystectomy',appendix:'appendicectomy appendicitis',kidney:'nephrology dialysis nephrologist',renal:'dialysis nephrology',sugar:'diabetes',diabetic:'diabetes',pregnancy:'maternity antenatal obstetrics',pregnant:'maternity antenatal obstetrics',antenatal:'maternity',delivery:'maternity labour caesarean',baby:'maternity paediatrics immunisation newborn',child:'paediatrics children',children:'paediatrics children',kids:'paediatrics children',vaccine:'immunisation',vaccines:'immunisation',vaccination:'immunisation',womb:'gynaecology',fibroids:'gynaecology fibroid',scan:'ultrasound imaging diagnostics',xray:'x-ray imaging diagnostics',lab:'laboratory diagnostics',bloodtest:'laboratory',checkup:'primecheck health check',check:'primecheck health check',screening:'primecheck screening',medical:'primecheck medical',heart:'cardiac cardiology heart',cardiac:'heart cardiology',bp:'blood pressure hypertension',hypertension:'blood pressure',stroke:'neurology stroke',lungs:'pulmonology thoracic chest',lung:'pulmonology thoracic chest',asthma:'pulmonology',chest:'thoracic pulmonology',stomach:'gastroenterology endoscopy gastroscopy',ulcer:'gastroenterology gastroscopy',ogd:'gastroscopy endoscopy',camera:'endoscopy colonoscopy gastroscopy',bowel:'colorectal colon bowel',colon:'colorectal bowel',rectum:'rectal colorectal',cancer:'cancer oncology chemotherapy',chemo:'chemotherapy oncology',breast:'breast',thyroid:'thyroid goitre',goitre:'thyroid',prostate:'urology prostate',bones:'orthopaedics',joints:'orthopaedics rheumatology',fracture:'orthopaedics',spine:'neurosurgery spine',brain:'neurosurgery neurology',eye:'eye ophthalmology',eyes:'eye ophthalmology',teeth:'dental dentist',tooth:'dental dentist',physio:'physiotherapy',icu:'intensive care icu',emergency:'emergency icu',doctor:'clinician consultant',gp:'family physician family medicine',family:'family physician',stoma:'stoma',hernia:'hernia',varicose:'varicose vascular',fistula:'fistula',fissure:'fissure',fertility:'fertility ivf',ivf:'fertility',pacemaker:'pacemaker cardiac devices',online:'online teleconsultation',teleconsultation:'online consultations'};

/** Pages that are not standard service pages: [route id, title, subtitle, keywords]. */
const PAGES = [['primecheck','PrimeCheck health checks','Health checks','health check screening medical checkup executive essential comprehensive women men heart digestive metabolic senior corporate hmo'],['maternity','PrimeMaternity','Obstetrics & gynaecology','pregnancy antenatal labour delivery caesarean section high-risk pregnancy nicu obstetrician gynaecologist gynaecology laparoscopy fibroids packages'],['heart','Heart Programme','Cardiothoracic surgery','open heart surgery children adults congenital valve bypass cabg asd vsd gold star cardiac surgery initiative'],['primecheck-breast','PrimeCheck Breast','Breast health','breast lump breast clinic mammography ultrasound biopsy one-stop'],['child-immunisation','Child immunisation','BabyCard & BabyBook','vaccines vaccination immunisation baby children growth development babycard babybook'],['services','All services','Services directory','services specialties departments'],['clinicians','Our clinicians','Find a doctor','doctors consultants clinicians specialists find a doctor find a specialist'],['about','About us','Who we are','vision mission values circle'],['about-team','How we are organised','Leadership','leadership directorates management team'],['about-foundation','Gracespring Health Foundation','Our charitable arm','charity foundation donate sponsor gold star'],['news','News & media','Stories','news events stories'],['support','Book or refer','Patient support','book appointment teleconsultation homecare second opinion refer a patient referral'],['contact','Contact & directions','Find us','contact address directions phone whatsapp map location sangotedo']];

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, " ");
const STOP = ["the", "and", "for", "of", "in", "a", "my", "i", "me", "to", "with", "near", "lagos", "doctor", "dr", "hospital"];
let IDX = null;

function buildIndex() {
  const ix = [];
  const lab = {}; groups.forEach(([, items]) => items.forEach(([n, id]) => { (lab[id] = lab[id] || []).push(n); }));
  const sp = {}; SPECIALISTS.forEach(([, items]) => items.forEach(([n, id]) => { (sp[id] = sp[id] || []).push(n); }));
  Object.entries(units).forEach(([id, u]) => {
    const items = u.b.flatMap((b) => [b[0], ...b[1]]);
    ix.push({ h: href(id), t: u.t, s: u.e, kind: "Service", items, k: [u.t, u.e, u.l, ...(lab[id] || []), ...(sp[id] || []), ...items].join(" ") });
  });
  PAGES.forEach(([id, t, s, k]) => { if (units[id]) return; ix.push({ h: href(id), t, s, kind: "Page", items: [], k: [t, s, k, ...(lab[id] || []), ...(sp[id] || [])].join(" ") }); });
  Object.entries(CLINICIANS).forEach(([slug, c]) => {
    const items = c.g.flatMap((g) => [g[0], ...g[1].map((x) => (Array.isArray(x) ? x[0] : x))]);
    ix.push({ h: clinicianPath(slug), t: c.n, s: c.t, kind: "Doctor", img: clinicianImg(c.img), items, k: [c.n, c.t, c.sp, c.pn, "doctor consultant", ...items].join(" ") });
  });
  SPECIALISTS.forEach(([, items]) => items.forEach(([n, id]) => ix.push({ h: href(id), t: n, s: "Specialist consultant", kind: "Specialist", items: [], k: `${n} specialist consultant` })));
  ix.forEach((e) => { e.kl = e.k.toLowerCase(); e.tl = `${e.t} ${e.s}`.toLowerCase(); });
  return ix;
}

/** Returns up to 10 results: { h, t, s, kind, img?, snip }. */
export function searchSite(q) {
  IDX = IDX || buildIndex();
  const raw = norm(q).split(/\s+/).filter((w) => w.length > 1 && !STOP.includes(w));
  if (!raw.length) return [];
  const terms = raw.map((w) => [w, ...(SYN[w] || "").split(" ").filter(Boolean)]);
  const ph = norm(q).trim();
  const res = IDX.map((e) => {
    let sc = 0, hitAll = true;
    terms.forEach((alts) => {
      let best = 0;
      alts.forEach((w, i) => {
        const wt = i ? 0.7 : 1; const x = w.replace(/[-]/g, "\\-");
        const rw = new RegExp(`\\b${x}(s|es)?\\b`), rp = new RegExp(`\\b${x}`);
        if (rw.test(e.tl)) best = Math.max(best, 6 * wt);
        else if (rw.test(e.kl)) best = Math.max(best, 2.5 * wt);
        else if (w.length > 3 && rp.test(e.tl)) best = Math.max(best, 2 * wt);
        else if (w.length > 3 && rp.test(e.kl)) best = Math.max(best, 0.8 * wt);
      });
      if (!best) hitAll = false; sc += best;
    });
    if (!sc) return null;
    if (hitAll) sc += 4;
    if (ph.length > 3 && e.tl.includes(ph)) sc += 8;
    if (e.kind === "Doctor") sc += 0.5;
    const tw0 = terms.map((t) => t[0]);
    sc += Math.min(3, 0.5 * e.items.filter((x) => tw0.some((w) => new RegExp(`\\b${w}`).test(x.toLowerCase()))).length);
    const tw = terms.flat();
    const snip = e.items.find((x) => tw.some((w) => new RegExp(`\\b${w}`).test(x.toLowerCase()))) || "";
    return { ...e, sc, snip, all: hitAll };
  }).filter(Boolean);
  const full = res.filter((x) => x.all);
  return (full.length ? full : res).sort((a, b) => b.sc - a.sc).slice(0, 10);
}

export const POPULAR = ["Hernia", "Gallstones", "Pregnancy", "Health check", "Heart surgery", "Kidney & dialysis", "Bowel cancer", "Gynaecologist", "Child vaccines"];
