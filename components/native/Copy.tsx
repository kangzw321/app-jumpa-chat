import type { ReactNode } from "react";

import type { PageSection } from '@/lib/content';

export function SectionCopy({section:s, checked}:{section:PageSection;checked:string}) {
  const table=s.table;
  return <div className="section-copy">
    <CopyLines text={s.body}/>
    {s.image && <figure><img src={s.image.src} alt={s.image.alt}/>{s.image.caption && <figcaption>{s.image.caption}</figcaption>}</figure>}
    {table && <div className="ss-scroll"><table>
      <caption>{table.caption} {table.lastCheckedAt && <>{checked} <time dateTime={table.lastCheckedAt}>{table.lastCheckedAt}</time></>}</caption>
      <thead><tr>{table.columns.map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>{table.rows.map(({cells},i)=><tr key={i}>{cells.map((cell,j)=><td key={j}><InlineCopy text={cell}/></td>)}</tr>)}</tbody>
    </table></div>}
    {s.steps && <ol className="steps">{s.steps.map(step=><li key={step.title}><h3>{step.title}</h3><CopyLines text={step.body}/>{step.image && <img src={step.image.src} alt={step.image.alt}/>}</li>)}</ol>}
    {s.items?.map(item=><div key={item.title} className="topic"><h3><InlineCopy text={item.title}/></h3><CopyLines text={item.body}/></div>)}
  </div>;
}

const SAFE_HREF = /^(?:[/#?]|https?:\/\/|mailto:)/i;

/** Render the approved copy's small Markdown subset without injecting HTML. */
export function InlineCopy({ text }: { text: string }): ReactNode {
  const tokens = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return tokens.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      if (!SAFE_HREF.test(link[2])) return <span key={index}>{link[1]}</span>;
      const external = /^https?:\/\//.test(link[2]);
      return <a key={index} href={link[2]} {...(external ? { rel: "noopener noreferrer" } : {})}>{link[1]}</a>;
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    return bold ? <strong key={index}>{bold[1]}</strong> : <span key={index}>{part}</span>;
  });
}

export function CopyLines({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`copy-lines ${className}`.trim()}>
      {text.split(/\n{2,}|\n/).filter((line) => line.trim()).map((line, index) => (
        <p key={index}><InlineCopy text={line} /></p>
      ))}
    </div>
  );
}
