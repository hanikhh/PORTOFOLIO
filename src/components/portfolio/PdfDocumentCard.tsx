import { Award, Eye } from "lucide-react";

import type { PdfDocumentItem } from "@/data/portfolioData";

interface PdfDocumentCardProps {
  label: string;
  date: string;
  title: string;
  certificateNumber?: string;
  previewImage?: string;
  documentUrl?: string;
  metadata?: string;
  actionLabel?: string;
  highlighted?: boolean;
  showAwardIcon?: boolean;
  onOpen?: () => void;
}

export function PdfDocumentCard({
  label,
  date,
  title,
  certificateNumber,
  previewImage,
  documentUrl,
  metadata,
  actionLabel,
  highlighted = false,
  showAwardIcon = false,
  onOpen,
}: PdfDocumentCardProps) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-2xl border border-ink/20 bg-background p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className={`border border-ink/20 px-2 py-0.5 text-[10px] font-semibold uppercase ${
              highlighted ? "bg-primary/50" : "bg-secondary"
            }`}
          >
            {label}
          </span>
          {date || metadata ? (
            <p className="text-xs text-muted-foreground">
              {date}
              {date && metadata ? " · " : ""}
              {metadata}
            </p>
          ) : null}
        </div>
        {showAwardIcon ? <Award className="h-4 w-4 shrink-0 text-petal" /> : null}
      </div>

      <div className="overflow-hidden rounded-xl border border-ink/15 bg-white">
        {previewImage ? (
          <img
            src={previewImage}
            alt={`Preview ${title}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-64 w-full object-contain"
          />
        ) : documentUrl ? (
          <iframe
            src={`${documentUrl}#toolbar=0&navpanes=0&view=FitH`}
            title={title}
            className="h-64 w-full"
            loading="lazy"
          />
        ) : (
          <div className="flex h-64 items-center justify-center text-xs text-muted-foreground">
            Preview sertifikat belum tersedia
          </div>
        )}
      </div>

      <div>
        <h4 className="font-display text-lg leading-snug text-foreground">{title}</h4>
        {certificateNumber ? (
          <p className="mt-1 font-mono text-[11px] text-muted-foreground">
            No. Sertifikat: {certificateNumber}
          </p>
        ) : null}
      </div>

      {onOpen || documentUrl ? (
        <div className="border-t border-ink/15 pt-3">
          {onOpen ? (
            <button
              type="button"
              onClick={onOpen}
              className="sticker inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
            >
              <Eye className="h-3.5 w-3.5" />
              {actionLabel ?? "Lihat PDF"}
            </button>
          ) : (
            <a
              href={documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sticker inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
            >
              <Eye className="h-3.5 w-3.5" />
              {actionLabel ?? (previewImage ? "Lihat Sertifikat" : "Lihat PDF")}
            </a>
          )}
        </div>
      ) : null}
    </div>
  );
}
