import { Fragment, type ReactNode } from "react";
import { CalendarDays, ExternalLink, Eye, GraduationCap, MapPin } from "lucide-react";

import {
  EDUCATION_HISTORY,
  PDF_DOCUMENTS,
  type EducationItem,
  type PdfDocumentItem,
} from "@/data/portfolioData";

function renderInlineFormatting(text: string): ReactNode[] {
  const parts = text.split(/(\*\*.+?\*\*|<b>.+?<\/b>)/gi);

  return parts.map((part, index) => {
    const markdownBold = part.startsWith("**") && part.endsWith("**");
    const htmlBold = /^<b>.*<\/b>$/i.test(part);
    if (markdownBold || htmlBold) {
      const content = markdownBold ? part.slice(2, -2) : part.slice(3, -4);
      const previousPart = parts[index - 1] ?? "";
      const nextPart = parts[index + 1] ?? "";
      const needsLeftGap = /:\s*$/.test(previousPart);
      const needsRightGap = /:$/.test(content) && /^[\s]*[\p{L}\p{N}]/u.test(nextPart);

      return (
        <strong
          key={index}
          className={`${needsLeftGap ? "ml-1" : ""} ${needsRightGap ? "mr-1" : ""}`}
        >
          {content}
        </strong>
      );
    }

    const followsBoldColon = /:$/.test(parts[index - 1]?.replace(/\*\*|<\/?b>/gi, "") ?? "");
    const content = followsBoldColon ? part.trimStart() : part;
    const precedesBoldAfterColon =
      /:\s+$/.test(part) && /^(\*\*.+?\*\*|<b>.+?<\/b>)/i.test(parts[index + 1] ?? "");

    return <Fragment key={index}>{precedesBoldAfterColon ? part.trimEnd() : content}</Fragment>;
  });
}

interface EducationNoteListItem {
  content: string;
  children: EducationNoteListItem[];
}

type EducationNoteBlock =
  { type: "paragraph"; content: string } | { type: "list"; items: EducationNoteListItem[] };

function renderNoteList(items: EducationNoteListItem[], nested = false): ReactNode {
  return (
    <ul className={`list-outside list-disc pl-5 ${nested ? "mt-1" : ""}`}>
      {items.map((item, index) => (
        <li key={index}>
          {renderInlineFormatting(item.content)}
          {item.children.length > 0 ? renderNoteList(item.children, true) : null}
        </li>
      ))}
    </ul>
  );
}

function renderNotes(notes: string) {
  const blocks: EducationNoteBlock[] = [];
  let listStack: Array<{ indent: number; items: EducationNoteListItem[] }> = [];

  for (const line of notes.split(/\r?\n/)) {
    const listMatch = line.match(/^([ \t]*)[-*]\s+(.*)$/);
    if (listMatch) {
      let listBlock = blocks[blocks.length - 1];
      if (listBlock?.type !== "list") {
        listBlock = { type: "list", items: [] };
        blocks.push(listBlock);
        listStack = [];
      }

      const indent = listMatch[1].replace(/\t/g, "  ").length;
      if (listStack.length === 0) {
        listStack.push({ indent, items: listBlock.items });
      } else {
        while (listStack.length > 1 && indent < listStack[listStack.length - 1].indent) {
          listStack.pop();
        }

        const currentList = listStack[listStack.length - 1];
        if (indent > currentList.indent) {
          const parentItem = currentList.items[currentList.items.length - 1];
          if (parentItem) {
            listStack.push({ indent, items: parentItem.children });
          }
        }
      }

      listStack[listStack.length - 1].items.push({
        content: listMatch[2],
        children: [],
      });
      continue;
    }

    if (!line.trim()) continue;

    listStack = [];
    const previousBlock = blocks[blocks.length - 1];
    if (previousBlock?.type === "paragraph") {
      previousBlock.content += ` ${line.trim()}`;
    } else {
      blocks.push({ type: "paragraph", content: line.trim() });
    }
  }

  return blocks.map((block, index) =>
    block.type === "list" ? (
      <div key={index}>{renderNoteList(block.items)}</div>
    ) : (
      <p key={index}>{renderInlineFormatting(block.content)}</p>
    ),
  );
}

interface EducationSectionProps {
  onOpenPdf?: ((doc: PdfDocumentItem) => void) | undefined;
}

function EducationPhotoFrame({
  photo,
  level,
  compact = false,
}: {
  photo: string;
  level: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`shrink-0 rounded-lg border-2 border-ink/25 bg-white p-1 shadow-sm ${
        compact ? "w-12" : "w-28"
      }`}
    >
      <img
        src={photo}
        alt={`Pas foto Hanik Hatul Halimah saat jenjang ${level}`}
        loading="lazy"
        className="aspect-[2/3] w-full rounded-sm object-cover"
      />
    </div>
  );
}

function EducationTimelineCard({
  item,
  isLeft,
  onOpenPdf,
}: {
  item: EducationItem;
  isLeft: boolean;
  onOpenPdf?: ((doc: PdfDocumentItem) => void) | undefined;
}) {
  const attachedDoc = item.docId ? PDF_DOCUMENTS[item.docId] : undefined;

  return (
    <article
      className={`reveal relative ml-10 rounded-[1.75rem] border-[1.5px] border-ink/25 bg-card p-5 transition-colors hover:border-ink/50 md:ml-0 md:p-6 ${
        isLeft ? "md:col-start-1 md:row-start-1" : "md:col-start-3 md:row-start-1"
      }`}
      style={{ boxShadow: "var(--shadow-soft)" }}
    >
      <span className="absolute top-5 right-5 z-10 inline-flex items-center rounded-full border border-ink bg-ink px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-background uppercase md:top-6 md:right-6">
        {item.level}
      </span>
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-start gap-2 pr-14">
          <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-petal tabular-nums">
            <CalendarDays className="h-3.5 w-3.5" />
            {item.period}
          </span>
          {item.logoUrl ? (
            <div className="ml-auto flex items-center gap-2 md:hidden">
              <img
                src={item.logoUrl}
                alt=""
                aria-hidden="true"
                title={item.institution}
                loading="lazy"
                className="h-9 w-9 object-contain opacity-70 transition-opacity duration-300 hover:opacity-100"
              />
              <EducationPhotoFrame photo={item.portraitPhoto} level={item.level} compact />
            </div>
          ) : null}
        </div>
        <h3
          className={`font-display text-lg leading-snug md:text-xl ${
            item.isPlaceholder ? "text-foreground/80" : "text-foreground"
          }`}
        >
          {item.institution}
        </h3>
        <p className="mt-1 text-xs font-medium text-foreground/85">{item.programOrMajor}</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 shrink-0 text-petal" />
          {item.location}
        </p>
        {item.highlight ? (
          <div className="mt-3 flex">
            <span className="inline-flex items-center rounded-md border border-ink/25 bg-secondary px-3 py-1.5 font-mono text-xs font-normal text-foreground tabular-nums">
              {renderInlineFormatting(item.highlight)}
            </span>
          </div>
        ) : null}
      </div>

      {item.notes ? (
        <div className="mt-4 border-t border-ink/15 pt-3 text-left text-xs leading-relaxed text-foreground/80 md:text-sm">
          {renderNotes(item.notes)}
        </div>
      ) : null}

      {(item.photo || attachedDoc) && (
        <div className="mt-4 flex flex-wrap items-center justify-start gap-2 border-t border-ink/15 pt-3">
          <div className="flex flex-wrap items-center gap-3">
            {item.photo ? (
              <img
                src={item.photo}
                alt={`${item.level} — ${item.institution}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-16 w-28 rounded-xl border border-ink/20 object-cover"
              />
            ) : null}
            {attachedDoc && onOpenPdf ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenPdf(attachedDoc)}
                  className="sticker inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Lihat PDF
                </button>
                <a
                  href={attachedDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-ink/25 bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Link
                </a>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </article>
  );
}

export function EducationSection({ onOpenPdf }: EducationSectionProps) {
  return (
    <section id="pendidikan" className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase">
            Pendidikan
          </p>
          <h2 className="mt-2 font-display text-3xl leading-[1.08] md:text-5xl">
            Perjalanan belajar <span className="italic text-petal">TK sampai S1.</span>
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground md:text-sm">
          Riwayat pendidikan formal dari taman kanak-kanak hingga perguruan tinggi, beserta capaian
          akademik yang relevan.
        </p>
      </div>

      <div
        className="reveal mt-10 rounded-[2.25rem] border-[1.5px] border-ink bg-card px-6 py-2 md:px-8"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <div className="flex items-center justify-between gap-3 border-b border-ink/15 py-4 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          <span className="inline-flex items-center gap-2 text-foreground">
            <GraduationCap className="h-4 w-4 text-petal" />
            Jalur Pendidikan Formal
          </span>
        </div>

        <div className="relative py-6">
          <div
            aria-hidden="true"
            className="absolute inset-y-4 left-4 w-px bg-ink/20 md:left-1/2 md:-translate-x-1/2"
          />
          <div className="space-y-5 md:space-y-6">
            {EDUCATION_HISTORY.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="relative grid gap-0 md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] md:items-center"
                >
                  <EducationTimelineCard item={item} isLeft={isLeft} onOpenPdf={onOpenPdf} />
                  <div
                    className={`hidden min-w-0 items-center gap-4 md:row-start-1 md:self-center md:flex ${
                      isLeft ? "md:col-start-3" : "md:col-start-1 md:flex-row-reverse"
                    }`}
                  >
                    {item.logoUrl ? (
                      <>
                        <div className="flex min-w-0 flex-1 items-center justify-center">
                          <img
                            src={item.logoUrl}
                            alt=""
                            aria-hidden="true"
                            title={item.institution}
                            loading="lazy"
                            className="h-32 w-auto max-w-full object-contain opacity-35 transition-opacity duration-300 hover:opacity-100"
                          />
                        </div>
                        <EducationPhotoFrame photo={item.portraitPhoto} level={item.level} />
                      </>
                    ) : null}
                  </div>
                  <span
                    className="absolute left-0 top-6 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-primary font-mono text-[10px] font-bold text-ink shadow-sm md:static md:col-start-2 md:row-start-1 md:mx-auto"
                    aria-label={`Urutan pendidikan ${item.index}`}
                  >
                    {item.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute left-8 top-10 h-px w-2 bg-ink/25 md:hidden"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
