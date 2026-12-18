import React, { useEffect, useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import JSZip from 'jszip';
import { ArrowDown, ArrowUp, Download, FileText, Trash2, Upload } from 'lucide-react';
import { formatBytes, parsePageRange } from '../../utils/pdfImageHelpers';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

interface RenderedPage {
  pageNumber: number;
  blob: Blob;
  previewUrl: string;
  width: number;
  height: number;
}

export const PdfToJpgTool: React.FC = () => {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [scale, setScale] = useState<number>(1.5);
  const [quality, setQuality] = useState<number>(88);
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isConverting, setIsConverting] = useState(false);

  useEffect(() => {
    return () => {
      pages.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [pages]);

  const convertPdf = async (file: File, renderScale: number, jpgQual: number) => {
    setError(null);
    setIsConverting(true);
    setStatusMsg('Reading PDF pages...');
    pages.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPages([]);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
      const pdfDoc = await loadingTask.promise;
      const total = pdfDoc.numPages;
      const rendered: RenderedPage[] = [];

      for (let i = 1; i <= total; i++) {
        setStatusMsg(`Rendering page ${i} of ${total}...`);
        const page = await pdfDoc.getPage(i);
        const viewport = page.getViewport({ scale: renderScale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        await page.render({ canvas, viewport }).promise;

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => (b ? resolve(b) : reject(new Error(`Failed encoding page ${i}`))),
            'image/jpeg',
            jpgQual / 100
          );
        });

        rendered.push({
          pageNumber: i,
          blob,
          previewUrl: URL.createObjectURL(blob),
          width: canvas.width,
          height: canvas.height,
        });
      }

      setPages(rendered);
      setStatusMsg(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process this PDF.');
      setStatusMsg(null);
    } finally {
      setIsConverting(false);
    }
  };

  const handleFilePick = (file: File | undefined) => {
    if (!file) return;
    setPdfFile(file);
    convertPdf(file, scale, quality);
  };

  const downloadZip = async () => {
    if (!pdfFile || pages.length === 0) return;
    const zip = new JSZip();
    const base = pdfFile.name.replace(/\.pdf$/i, '');
    pages.forEach((p) => {
      zip.file(`${base}-page-${p.pageNumber}.jpg`, p.blob);
    });
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    triggerDownload(zipBlob, `${base}-pages-jpg.zip`);
  };

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center gap-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div>
          <label htmlFor="pdf-jpg-scale" className="mr-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            Render Resolution
          </label>
          <select
            id="pdf-jpg-scale"
            value={scale}
            onChange={(e) => {
              const nextScale = Number(e.target.value);
              setScale(nextScale);
              if (pdfFile) convertPdf(pdfFile, nextScale, quality);
            }}
            className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value={1}>1× Standard (72 DPI)</option>
            <option value={1.5}>1.5× Crisp (108 DPI)</option>
            <option value={2}>2× High Detail (144 DPI)</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="pdf-jpg-quality" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            JPG Quality ({quality}%)
          </label>
          <input
            id="pdf-jpg-quality"
            type="range"
            min={50}
            max={100}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-32 accent-blue-600"
          />
          {pdfFile && (
            <button
              type="button"
              onClick={() => convertPdf(pdfFile, scale, quality)}
              disabled={isConverting}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Re-render
            </button>
          )}
        </div>
      </div>

      <label
        htmlFor="pdf-to-jpg-upload"
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-950/60"
      >
        <Upload className="h-7 w-7 text-purple-600 dark:text-purple-400" aria-hidden="true" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
          {pdfFile ? `Selected: ${pdfFile.name}` : 'Select a PDF document to convert to JPG images'}
        </span>
        <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          100% browser rendering · Private & instant
        </span>
        <input
          id="pdf-to-jpg-upload"
          type="file"
          accept="application/pdf,.pdf"
          onChange={(e) => handleFilePick(e.target.files?.[0])}
          className="sr-only"
        />
      </label>

      {statusMsg && (
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{statusMsg}</p>
      )}
      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {pages.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Rendered {pages.length} {pages.length === 1 ? 'page' : 'pages'}
            </p>
            <button
              type="button"
              onClick={downloadZip}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
            >
              <Download className="h-4 w-4" />
              Download All Pages (ZIP)
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p) => (
              <div
                key={p.pageNumber}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <img
                  src={p.previewUrl}
                  alt={`PDF Page ${p.pageNumber}`}
                  className="mb-3 max-h-60 w-full rounded-lg border border-slate-200 bg-white object-contain dark:border-slate-800"
                />
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      Page {p.pageNumber}
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {p.width}×{p.height} · {formatBytes(p.blob.size)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      triggerDownload(
                        p.blob,
                        `${pdfFile?.name.replace(/\.pdf$/i, '') || 'document'}-page-${p.pageNumber}.jpg`
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    JPG
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface QueuedImage {
  id: string;
  file: File;
  previewUrl: string;
}

export const JpgToPdfTool: React.FC = () => {
  const [images, setImages] = useState<QueuedImage[]>([]);
  const [pageSize, setPageSize] = useState<'fit' | 'a4' | 'letter'>('a4');
  const [margin, setMargin] = useState<number>(24);
  const [isBuilding, setIsBuilding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      images.forEach((i) => URL.revokeObjectURL(i.previewUrl));
    };
  }, [images]);

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    setError(null);
    const added: QueuedImage[] = Array.from(files).map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...added]);
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    setImages((prev) => {
      const next = [...prev];
      const swapIdx = idx + dir;
      if (swapIdx < 0 || swapIdx >= next.length) return prev;
      [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
      return next;
    });
  };

  const removeItem = (id: string) => {
    setImages((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  const buildPdf = async () => {
    if (images.length === 0) return;
    setError(null);
    setIsBuilding(true);

    try {
      const pdfDoc = await PDFDocument.create();

      for (const item of images) {
        const bytes = await item.file.arrayBuffer();
        const isPng = item.file.type === 'image/png' || item.file.name.toLowerCase().endsWith('.png');
        const isJpg =
          item.file.type === 'image/jpeg' ||
          item.file.name.toLowerCase().endsWith('.jpg') ||
          item.file.name.toLowerCase().endsWith('.jpeg');

        let embeddedImage;
        if (isPng) {
          embeddedImage = await pdfDoc.embedPng(bytes);
        } else if (isJpg) {
          embeddedImage = await pdfDoc.embedJpg(bytes);
        } else {
          // Convert WebP or other image formats to PNG bytes via Canvas
          const img = new Image();
          await new Promise<void>((res, rej) => {
            img.onload = () => res();
            img.onerror = () => rej(new Error(`Cannot decode ${item.file.name}`));
            img.src = item.previewUrl;
          });
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0);
          const pngBlob = await new Promise<Blob>((res, rej) =>
            canvas.toBlob((b) => (b ? res(b) : rej(new Error('Encoding failed'))), 'image/png')
          );
          embeddedImage = await pdfDoc.embedPng(await pngBlob.arrayBuffer());
        }

        const { width: imgW, height: imgH } = embeddedImage.scale(1);

        if (pageSize === 'fit') {
          const page = pdfDoc.addPage([imgW + margin * 2, imgH + margin * 2]);
          page.drawImage(embeddedImage, {
            x: margin,
            y: margin,
            width: imgW,
            height: imgH,
          });
        } else {
          const pageDims: [number, number] =
            pageSize === 'a4' ? [595.28, 841.89] : [612, 792];
          const [pw, ph] = pageDims;
          const page = pdfDoc.addPage([pw, ph]);
          const availW = Math.max(40, pw - margin * 2);
          const availH = Math.max(40, ph - margin * 2);
          const scaleFactor = Math.min(availW / imgW, availH / imgH);
          const drawW = imgW * scaleFactor;
          const drawH = imgH * scaleFactor;
          page.drawImage(embeddedImage, {
            x: (pw - drawW) / 2,
            y: (ph - drawH) / 2,
            width: drawW,
            height: drawH,
          });
        }
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      triggerDownload(blob, 'freetoolkit-images.pdf');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to build PDF.');
    } finally {
      setIsBuilding(false);
    }
  };

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center gap-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div>
          <label htmlFor="jpg-pdf-size" className="mr-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            Page Size
          </label>
          <select
            id="jpg-pdf-size"
            value={pageSize}
            onChange={(e) => setPageSize(e.target.value as typeof pageSize)}
            className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="a4">A4 (Printable)</option>
            <option value="letter">US Letter</option>
            <option value="fit">Fit to Each Image</option>
          </select>
        </div>

        <div>
          <label htmlFor="jpg-pdf-margin" className="mr-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            Page Margin
          </label>
          <select
            id="jpg-pdf-margin"
            value={margin}
            onChange={(e) => setMargin(Number(e.target.value))}
            className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value={0}>No Margin (0 pt)</option>
            <option value={24}>Standard Margin (24 pt)</option>
            <option value={48}>Wide Margin (48 pt)</option>
          </select>
        </div>
      </div>

      <label
        htmlFor="jpg-to-pdf-upload"
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-950/60"
      >
        <Upload className="h-7 w-7 text-purple-600 dark:text-purple-400" aria-hidden="true" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
          Add JPG, PNG, or WebP images to combine into a PDF
        </span>
        <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Reorder pages below before generating your PDF
        </span>
        <input
          id="jpg-to-pdf-upload"
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => addFiles(e.target.files)}
          className="sr-only"
        />
      </label>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {images.length > 0 && (
        <div className="space-y-4">
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {images.map((item, idx) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs font-bold text-slate-400">
                    #{idx + 1}
                  </span>
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="h-11 w-11 shrink-0 rounded border border-slate-200 object-cover dark:border-slate-700"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      {item.file.name}
                    </p>
                    <p className="font-mono text-xs text-slate-500">
                      {formatBytes(item.file.size)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    aria-label={`Move ${item.file.name} up`}
                    className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === images.length - 1}
                    aria-label={`Move ${item.file.name} down`}
                    className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.file.name}`}
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-red-600 dark:border-slate-700 dark:text-slate-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={buildPdf}
            disabled={isBuilding}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            {isBuilding ? 'Creating PDF...' : `Create PDF (${images.length} ${images.length === 1 ? 'page' : 'pages'})`}
          </button>
        </div>
      )}
    </div>
  );
};

interface QueuedPdf {
  id: string;
  file: File;
  pageCount: number;
}

export const MergePdfTool: React.FC = () => {
  const [pdfs, setPdfs] = useState<QueuedPdf[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addPdfs = async (files: FileList | null) => {
    if (!files) return;
    setError(null);
    const loaded: QueuedPdf[] = [];
    for (const file of Array.from(files)) {
      try {
        const bytes = await file.arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        loaded.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          file,
          pageCount: doc.getPageCount(),
        });
      } catch {
        setError(`Could not read "${file.name}". Ensure it is a valid, unencrypted PDF.`);
      }
    }
    setPdfs((prev) => [...prev, ...loaded]);
  };

  const movePdf = (idx: number, dir: -1 | 1) => {
    setPdfs((prev) => {
      const next = [...prev];
      const swapIdx = idx + dir;
      if (swapIdx < 0 || swapIdx >= next.length) return prev;
      [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
      return next;
    });
  };

  const mergeAll = async () => {
    if (pdfs.length < 2) {
      setError('Add at least two PDF files to merge.');
      return;
    }
    setError(null);
    setIsMerging(true);
    try {
      const merged = await PDFDocument.create();
      for (const item of pdfs) {
        const bytes = await item.file.arrayBuffer();
        const src = await PDFDocument.load(bytes);
        const copied = await merged.copyPages(src, src.getPageIndices());
        copied.forEach((page) => merged.addPage(page));
      }
      const outBytes = await merged.save();
      const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      triggerDownload(blob, 'freetoolkit-merged.pdf');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Merge failed.');
    } finally {
      setIsMerging(false);
    }
  };

  const totalPages = pdfs.reduce((sum, p) => sum + p.pageCount, 0);

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <label
        htmlFor="merge-pdf-upload"
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-950/60"
      >
        <Upload className="h-7 w-7 text-purple-600 dark:text-purple-400" aria-hidden="true" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
          Select PDF files to merge
        </span>
        <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Add multiple PDFs at once or one by one · Reorder before merging
        </span>
        <input
          id="merge-pdf-upload"
          type="file"
          multiple
          accept="application/pdf,.pdf"
          onChange={(e) => addPdfs(e.target.files)}
          className="sr-only"
        />
      </label>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {pdfs.length > 0 && (
        <div className="space-y-4">
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {pdfs.map((item, idx) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="h-5 w-5 shrink-0 text-purple-600 dark:text-purple-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {idx + 1}. {item.file.name}
                    </p>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {item.pageCount} {item.pageCount === 1 ? 'page' : 'pages'} · {formatBytes(item.file.size)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => movePdf(idx, -1)}
                    disabled={idx === 0}
                    aria-label={`Move ${item.file.name} up`}
                    className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => movePdf(idx, 1)}
                    disabled={idx === pdfs.length - 1}
                    aria-label={`Move ${item.file.name} down`}
                    className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPdfs((prev) => prev.filter((p) => p.id !== item.id))}
                    aria-label={`Remove ${item.file.name}`}
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-red-600 dark:border-slate-700 dark:text-slate-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
              Combined total: {pdfs.length} files · {totalPages} pages
            </p>
            <button
              type="button"
              onClick={mergeAll}
              disabled={isMerging || pdfs.length < 2}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              {isMerging ? 'Merging...' : 'Merge PDFs & Download'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const SplitPdfTool: React.FC = () => {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [mode, setMode] = useState<'range' | 'all-zip'>('range');
  const [rangeStr, setRangeStr] = useState('1');
  const [isSplitting, setIsSplitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilePick = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    try {
      const bytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      const count = doc.getPageCount();
      setPdfFile(file);
      setTotalPages(count);
      setRangeStr(count > 1 ? `1-${Math.min(2, count)}` : '1');
    } catch {
      setError('Unable to open this PDF. Please verify it is a valid, unencrypted PDF file.');
    }
  };

  const handleSplit = async () => {
    if (!pdfFile) return;
    setError(null);
    setIsSplitting(true);

    try {
      const bytes = await pdfFile.arrayBuffer();
      const srcDoc = await PDFDocument.load(bytes);
      const base = pdfFile.name.replace(/\.pdf$/i, '');

      if (mode === 'range') {
        const parsed = parsePageRange(rangeStr, totalPages);
        if (!parsed.valid) {
          setError(parsed.error);
          setIsSplitting(false);
          return;
        }
        const outDoc = await PDFDocument.create();
        const copied = await outDoc.copyPages(srcDoc, parsed.indices);
        copied.forEach((p) => outDoc.addPage(p));
        const outBytes = await outDoc.save();
        const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        triggerDownload(blob, `${base}-extracted.pdf`);
      } else {
        const zip = new JSZip();
        for (let i = 0; i < totalPages; i++) {
          const single = await PDFDocument.create();
          const [page] = await single.copyPages(srcDoc, [i]);
          single.addPage(page);
          const singleBytes = await single.save();
          zip.file(`${base}-page-${i + 1}.pdf`, singleBytes);
        }
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        triggerDownload(zipBlob, `${base}-split-pages.zip`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Split failed.');
    } finally {
      setIsSplitting(false);
    }
  };

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <label
        htmlFor="split-pdf-upload"
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-950/60"
      >
        <Upload className="h-7 w-7 text-purple-600 dark:text-purple-400" aria-hidden="true" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
          {pdfFile ? `Loaded: ${pdfFile.name}` : 'Upload a PDF file to split or extract pages'}
        </span>
        {pdfFile && (
          <span className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
            {totalPages} {totalPages === 1 ? 'page' : 'pages'} · {formatBytes(pdfFile.size)}
          </span>
        )}
        <input
          id="split-pdf-upload"
          type="file"
          accept="application/pdf,.pdf"
          onChange={(e) => handleFilePick(e.target.files?.[0])}
          className="sr-only"
        />
      </label>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {pdfFile && (
        <div className="space-y-5">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
            <button
              type="button"
              onClick={() => setMode('range')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                mode === 'range'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Extract Page Range
            </button>
            <button
              type="button"
              onClick={() => setMode('all-zip')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                mode === 'all-zip'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Split Every Page (ZIP)
            </button>
          </div>

          {mode === 'range' ? (
            <div>
              <label htmlFor="split-range-input" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Pages to extract (Total pages: {totalPages})
              </label>
              <input
                id="split-range-input"
                type="text"
                value={rangeStr}
                onChange={(e) => setRangeStr(e.target.value)}
                placeholder="e.g. 1-3, 5"
                className="h-11 w-full max-w-sm rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                Separate single pages or ranges with commas (example: 1-3, 5).
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Creates {totalPages} separate 1-page PDF files and bundles them in a single ZIP download.
            </p>
          )}

          <button
            type="button"
            onClick={handleSplit}
            disabled={isSplitting}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            {isSplitting
              ? 'Processing PDF...'
              : mode === 'range'
              ? 'Extract Selected Pages'
              : 'Split All Pages (ZIP)'}
          </button>
        </div>
      )}
    </div>
  );
};
