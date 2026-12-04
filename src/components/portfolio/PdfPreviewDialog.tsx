import { ExternalLink, FileText, Tag } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { PdfDocumentItem } from "@/data/portfolioData";

interface PdfPreviewDialogProps {
  doc: PdfDocumentItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PdfPreviewDialog({ doc, open, onOpenChange }: PdfPreviewDialogProps) {
  if (!doc) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[88vh] max-w-5xl flex-col gap-0 overflow-hidden rounded-[1.5rem] border-[1.5px] border-ink bg-card p-0">
        <DialogHeader className="border-b border-ink/15 bg-secondary/60 px-6 py-4 pr-12 text-left">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            <span>{doc.category}</span>
            <span>·</span>
            <span>{doc.issuer}</span>
            <span>·</span>
            <span>{doc.date}</span>
            {doc.credentialCode ? (
              <>
                <span>·</span>
                <span className="text-foreground">{doc.credentialCode}</span>
              </>
            ) : null}
          </div>
          <DialogTitle className="mt-1 font-display text-xl leading-snug text-foreground md:text-2xl">
            {doc.title}
          </DialogTitle>
          <DialogDescription className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
            {doc.summary}
          </DialogDescription>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-foreground">
              <Tag className="h-3.5 w-3.5 text-petal" />
              <span className="font-medium">Keterampilan inti:</span>
              <span className="text-muted-foreground">{doc.coreSkills.join(" · ")}</span>
            </div>
            <a
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sticker inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Menuju Link PDF
            </a>
          </div>
        </DialogHeader>

        <div className="relative flex-1 bg-muted/40">
          <iframe
            src={doc.url}
            title={doc.title}
            className="h-full w-full border-0"
            loading="lazy"
          />
          <noscript>
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <FileText className="h-10 w-10 text-muted-foreground" />
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 underline"
              >
                Buka dokumen PDF
              </a>
            </div>
          </noscript>
        </div>
      </DialogContent>
    </Dialog>
  );
}
