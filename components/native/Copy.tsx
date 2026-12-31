import type { ReactNode } from 'react';

type CopyEntry = { title: string; body: string };
type SectionTable = { headers?: string[]; columns?: string[]; caption?: string; rows: (string | { cells: string[] })[]; lastCheckedAt?: string };
type CopySection = {
  body?: string;
  paragraphs?: string[];
  steps?: CopyEntry[];
  items?: CopyEntry[];
  table?: SectionTable;
  lastCheckedAt?: string;
};

export function CopyLines({ text, body, paragraphs }: { text?: string; body?: string; paragraphs?: string[] }) {
  const lines = paragraphs ?? (text ?? body ?? '').split(/\n{2,}/).filter(Boolean);
  return <div className="copy-lines">{lines.map((line, index) => <p key={`${index}-${line.slice(0, 24)}`}><InlineCopy text={line} /></p>)}</div>;
}

function InlineCopy({ text }: { text: string }) {
  const tokens = text.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`)/g).filter(Boolean);
  return <>{tokens.map((token, index) => {
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = /^https?:\/\//.test(link[2]);
      return <a key={index} href={link[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{link[1]}</a>;
    }
    if (token.startsWith('`') && token.endsWith('`')) return <code key={index}>{token.slice(1, -1)}</code>;
    return <span key={index}>{token}</span>;
  })}</>;
}

export function CopyTable({ table }: { table: SectionTable }) {
  const rows = table.rows.map((row) => typeof row === 'string' ? row.split('|').map((cell) => cell.trim()) : row.cells);
  const headers = table.headers ?? table.columns ?? [];
  return <div className="ss-scroll address-table-wrap"><table className="address-table">{table.caption && <caption>{table.caption}</caption>}<thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{rows.map((cells, index) => <tr key={index}>{cells.map((cell, cellIndex) => cellIndex === 0 ? <th key={cellIndex} scope="row"><InlineCopy text={cell} /></th> : <td key={cellIndex}><InlineCopy text={cell} /></td>)}</tr>)}</tbody></table></div>;
}

export function CopySection({ section }: { section: CopySection }): ReactNode {
  return <>
    {section.body ? <CopyLines text={section.body} /> : null}
    {section.paragraphs ? <CopyLines paragraphs={section.paragraphs} /> : null}
    {section.steps ? <ol className="guide-steps">{section.steps.map((step) => <li key={step.title}><div><h3>{step.title}</h3><CopyLines text={step.body} /></div></li>)}</ol> : null}
    {section.items ? <div className="guide-items">{section.items.map((item) => <article key={item.title}><h3>{item.title}</h3><CopyLines text={item.body} /></article>)}</div> : null}
    {section.table ? <CopyTable table={section.table} /> : null}
  </>;
}

export function SectionCopy({
  section,
  text,
  checked,
}: {
  section?: CopySection;
  text?: string;
  checked?: string;
}) {
  if (text !== undefined) return <InlineCopy text={text} />;
  if (!section) return null;
  return <>
    <CopySection section={section} />
    {section.lastCheckedAt && checked ? <p className="checked-date">{checked} <time dateTime={section.lastCheckedAt}>{section.lastCheckedAt}</time></p> : null}
  </>;
}
