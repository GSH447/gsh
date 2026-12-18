import React from "react";
import styles from "./HeartFeature.module.css";

import { inlineLinks } from "./inlineLinks.js";

function Inline({ text }) {
  return inlineLinks(text).map((part, i) =>
    typeof part === "string" ? part : <a key={i} href={part.href}>{part.label}</a>
  );
}

export default function HeartFeature({ post }) {
  return (
    <article className={styles.feature}>
      <small>GRACESPRING HOSPITALS　 /　 18 DECEMBER 2026</small>
      <h1>{post.title}</h1>
      <p className={styles.lead}><Inline text={post.metadata} /></p>
      {post.blocks.map(({type, text, src, alt, caption, track}, i) => {
        switch (type) {
          case "image": return <figure key={src}><img src={src} alt={alt} loading={i ? "lazy" : "eager"} /><figcaption><Inline text={caption} /></figcaption></figure>;
          case "video": return <figure key={src}><video aria-label={caption} controls playsInline preload="metadata" src={src}><track kind="captions" srcLang="en" label="English" src={track} /></video><figcaption><Inline text={caption} /></figcaption></figure>;
          case "h2": return <h2 key={i}><Inline text={text} /></h2>;
          case "h3": return <h3 key={i}><Inline text={text} /></h3>;
          case "quote": return <blockquote key={i}>“<Inline text={text} />”<cite>Dr Augustine Olugbemi, via Radio Nigeria</cite></blockquote>;
          default: return <p key={i}><Inline text={text} /></p>;
        }
      })}
      <h2>Sources and further reading</h2>
      <p>Joint press release from GHCTF, Marine Platforms and Gracespring Hospitals, 16 December 2026, and recordings from the Lagos briefing.</p>
      {post.references.map(r => <a key={r.url} href={r.url}>{r.title}</a>)}
    </article>
  );
}
