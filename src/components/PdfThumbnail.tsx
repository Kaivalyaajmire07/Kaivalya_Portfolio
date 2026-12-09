import { useEffect, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { FileCheck2 } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

interface PdfThumbnailProps {
  pdfUrl: string;
  alt: string;
  scale?: number;
  className?: string;
}

export function PdfThumbnail({
  pdfUrl,
  alt,
  scale = 1.5,
  className = '',
}: PdfThumbnailProps) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    async function renderPage() {
      try {
        setFailed(false);
        loadingTask = pdfjsLib.getDocument(pdfUrl);
        const pdf = await loadingTask.promise;
        if (cancelled) return;
        const page = await pdf.getPage(1);
        if (cancelled) return;

        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas 2D context unavailable');

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        await page.render({ canvasContext: ctx, viewport }).promise;
        if (!cancelled) {
          setDataUrl(canvas.toDataURL('image/jpeg', 0.92));
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, [pdfUrl, scale]);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[#0b0d12] p-4 text-center">
        <FileCheck2 className="h-8 w-8 text-silver-400" />
        <p className="font-mono text-xs text-silver-300">{alt}</p>
        <span className="font-mono text-[10px] text-silver-500">PDF Document Ready</span>
      </div>
    );
  }

  if (!dataUrl) {
    return (
      <div className="flex aspect-[4/3] w-full animate-pulse items-center justify-center bg-[#0d0f14]">
        <span className="font-mono text-[11px] uppercase tracking-widest text-silver-500">
          Rendering Certificate...
        </span>
      </div>
    );
  }

  return (
    <img
      src={dataUrl}
      alt={alt}
      loading="lazy"
      className={`block h-auto w-full object-contain ${className}`}
    />
  );
}
