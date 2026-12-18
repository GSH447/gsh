import Image from "next/image";
import Crumbs from "./Crumbs";
import Strip from "./Strip";
import { IMG } from "@/data/site";

/** PrimeCheck-branded hero (navy #1A1464 with gold). */
export default function PcHero({ crumbs, img, alt, pos, children }) {
  return (
    <>
      <div className="pchero">
        <div className="wrap in">
          <div>
            <Crumbs items={crumbs} />
            {children}
          </div>
          <div className="ph">
            <Image src={IMG(img)} alt={alt} fill priority sizes="(max-width:860px) 100vw, 45vw" style={{ objectFit: "cover", objectPosition: pos }} />
          </div>
        </div>
      </div>
      <Strip />
    </>
  );
}
