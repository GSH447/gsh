import Link from "next/link";
import { CONTACT } from "@/data/site";
import { supportHref } from "@/data/routes";
import Icon from "./Icon";

/** Fixed Emergency / WhatsApp / Book bar on phones and small tablets. */
export default function MobileBar() {
  return (
    <nav className="mbar" aria-label="Quick contact">
      <a className="e" href={CONTACT.phoneTel}><Icon name="phone" size={22} color="currentColor" width={2} round={false} />Emergency</a>
      <a className="w" href={CONTACT.whatsapp}><Icon name="whatsapp" size={22} color="currentColor" width={2} round={false} />WhatsApp</a>
      <Link href={supportHref("Appointment")}><Icon name="cal" size={22} color="currentColor" width={2} round={false} />Book</Link>
    </nav>
  );
}
