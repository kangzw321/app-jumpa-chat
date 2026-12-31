import { Fragment, type ReactNode } from "react";
import type { NativeRouteProps } from "./registry";
import type { PageSection } from "@/lib/content";
import { Faq, Section } from "@/components/Layout";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import { MiddleAd, NativeAd, ResponsiveAd } from "@/components/Adsterra";

const DISCLOSURE = "Independent guide. Not affiliated with, sponsored, or endorsed by Jumpa.";

function renderInline(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const [, label, href] = m;
        const isExternal = /^https?:\/\//i.test(href);
        tokens.push(
          <a
            key={key++}
            href={href}
            {...(isExternal ? { rel: "noopener noreferrer" } : {})}
          >
            {label}
          </a>
        );
      } else {
        tokens.push(token);
      }
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }
  return tokens;
}

function renderMarkdownBlocks(markdown: string): ReactNode[] {
  const blocks: ReactNode[] = [];
  const lines = markdown.split("\n");
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    // Markdown table
    if (line.startsWith("|") && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const parseRow = (row: string) =>
        row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push(
        <div key={key++} className="address-table-wrap">
          <table className="address-table">
            <thead>
              <tr>
                {headers.map((h, idx) => (
                  <th key={idx} scope="col">{renderInline(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, rIdx) => (
                <tr key={rIdx}>
                  {r.map((cell, cIdx) => (
                    <td key={cIdx}>{renderInline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered list
    if (/^-\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^-\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^-\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++} style={{ listStyle: "disc", paddingLeft: "20px", display: "grid", gap: "6px" }}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={key++} style={{ listStyle: "decimal", paddingLeft: "22px", display: "grid", gap: "8px" }}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (consume consecutive non-empty plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^-\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith("|")
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length === 0) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(<p key={key++}>{renderInline(paraLines.join(" "))}</p>);
  }

  return blocks;
}

export default function EditorialArticlePage({ config, content }: NativeRouteProps) {
  const strings = uiStringsFor(config.language);
  const officialCta = content.ctas?.find((c) => c.href === "https://app.jumpa.chat/");

  return (
    <>
      <SiteHeader config={config} />
      <main id="main" className="site-main guide-body">
        <header className="page-intro ss-container" style={{ paddingTop: "32px", paddingBottom: "8px" }}>
          <p className="independent-note">{DISCLOSURE}</p>
          <h1 className="text-display">{content.h1}</h1>
          <div className="copy-lines">{renderMarkdownBlocks(content.heroText)}</div>
          {officialCta ? (
            <p style={{ marginTop: "20px" }}>
              <a className="ss-primary" href="https://app.jumpa.chat/" rel="noopener noreferrer">
                Go to the official Jumpa site
              </a>
            </p>
          ) : null}
        </header>

        <ResponsiveAd />

        {content.sections.map((section, index) => {
          const md = (section as PageSection & { rawMarkdown?: string }).rawMarkdown ?? section.body;
          return (
            <Fragment key={section.id}>
              <Section id={section.id} title={section.title}>
                {renderMarkdownBlocks(md)}
              </Section>
              {index === Math.floor(content.sections.length / 2) - 1 ? <MiddleAd /> : null}
            </Fragment>
          );
        })}

        {content.faq?.length ? (
          <Section id="faq" title={strings.faqTitle}>
            <Faq
              items={content.faq.map((entry) => ({
                question: entry.question,
                answer: <Fragment>{renderMarkdownBlocks(entry.answer)}</Fragment>,
              }))}
            />
          </Section>
        ) : null}

        <div className="ss-container" style={{ paddingBottom: "48px" }}>
          <a className="text-link legal-return" href="/">{strings.backToGuide}</a>
        </div>
        <NativeAd />
      </main>
      <SiteFooter config={config} />
    </>
  );
}
