import React, { useEffect, useState } from 'react';
import JSZip from 'jszip';
import { Download, Lock, Trash2, Unlock, Upload } from 'lucide-react';
import {
  calcSavingsPercent,
  computeAspectDimensions,
  formatBytes,
} from '../../utils/pdfImageHelpers';

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function loadImageFromFile(file: File): Promise<{ img: HTMLImageElement; url: string }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, url });
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Unable to decode image: ${file.name}`));
    };
    img.src = url;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to export image blob.'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export const ImageResizerTool: React.FC = () => {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [targetW, setTargetW] = useState(800);
  const [targetH, setTargetH] = useState(600);
  const [lockAspect, setLockAspect] = useState(true);
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [sourceUrl, resultUrl]);

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    try {
      const { img, url } = await loadImageFromFile(file);
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      setSourceFile(file);
      setSourceUrl(url);
      setOrigW(img.naturalWidth);
      setOrigH(img.naturalHeight);
      setTargetW(img.naturalWidth);
      setTargetH(img.naturalHeight);
      setResultBlob(null);
      if (resultUrl) {
        URL.revokeObjectURL(resultUrl);
        setResultUrl(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid image file.');
    }
  };

  const handleWidthChange = (val: number) => {
    const safeW = Math.max(1, Math.min(10000, val || 1));
    if (lockAspect && origW > 0 && origH > 0) {
      const dims = computeAspectDimensions(origW, origH, 'width', safeW);
      setTargetW(dims.width);
      setTargetH(dims.height);
    } else {
      setTargetW(safeW);
    }
  };

  const handleHeightChange = (val: number) => {
    const safeH = Math.max(1, Math.min(10000, val || 1));
    if (lockAspect && origW > 0 && origH > 0) {
      const dims = computeAspectDimensions(origW, origH, 'height', safeH);
      setTargetW(dims.width);
      setTargetH(dims.height);
    } else {
      setTargetH(safeH);
    }
  };

  const applyPreset = (w: number, h: number) => {
    setLockAspect(false);
    setTargetW(w);
    setTargetH(h);
  };

  const handleResize = async () => {
    if (!sourceUrl) return;
    setError(null);
    try {
      const img = new Image();
      await new Promise<void>((res, rej) => {
        img.onload = () => res();
        img.onerror = () => rej(new Error('Could not load image for resizing.'));
        img.src = sourceUrl;
      });
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable.');
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);
      const blob = await canvasToBlob(canvas, format, 0.92);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      setResultBlob(blob);
      setResultUrl(URL.createObjectURL(blob));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Resize failed.');
    }
  };

  const ext = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <label
          htmlFor="resizer-upload"
          className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-950/60"
        >
          <Upload className="h-7 w-7 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
            {sourceFile ? `Loaded: ${sourceFile.name}` : 'Click to upload an image (JPG, PNG, WebP)'}
          </span>
          {sourceFile && (
            <span className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              Original: {origW} × {origH} px · {formatBytes(sourceFile.size)}
            </span>
          )}
          <input
            id="resizer-upload"
            type="file"
            accept="image/*"
            onChange={(e) => handleFileChange(e.target.files?.[0])}
            className="sr-only"
          />
        </label>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {sourceFile && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 items-end">
            <div>
              <label htmlFor="resize-w" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Width (px)
              </label>
              <input
                id="resize-w"
                type="number"
                min={1}
                max={10000}
                value={targetW}
                onChange={(e) => handleWidthChange(parseInt(e.target.value, 10))}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="resize-h" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Height (px)
              </label>
              <input
                id="resize-h"
                type="number"
                min={1}
                max={10000}
                value={targetH}
                onChange={(e) => handleHeightChange(parseInt(e.target.value, 10))}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="resize-fmt" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Output Format
              </label>
              <select
                id="resize-fmt"
                value={format}
                onChange={(e) => setFormat(e.target.value as typeof format)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="image/jpeg">JPG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setLockAspect((p) => !p)}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                lockAspect
                  ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                  : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              {lockAspect ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              {lockAspect ? 'Aspect Locked' : 'Unlocked'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Presets:</span>
            {[
              { label: '1080×1080 Square', w: 1080, h: 1080 },
              { label: '1920×1080 Full HD', w: 1920, h: 1080 },
              { label: '1200×630 Social OG', w: 1200, h: 630 },
              { label: '800×600 Web', w: 800, h: 600 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p.w, p.h)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleResize}
              className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Resize Image
            </button>
            {resultBlob && (
              <button
                type="button"
                onClick={() =>
                  triggerBlobDownload(
                    resultBlob,
                    `${sourceFile.name.replace(/\.[^.]+$/, '')}-${targetW}x${targetH}.${ext}`
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/50"
              >
                <Download className="h-4 w-4" />
                Download Resized ({formatBytes(resultBlob.size)})
              </button>
            )}
          </div>

          {resultUrl && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                Resized Preview ({targetW} × {targetH} px)
              </p>
              <img
                src={resultUrl}
                alt="Resized output preview"
                className="max-h-72 rounded-lg border border-slate-200 object-contain dark:border-slate-800"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const ImageCompressorTool: React.FC = () => {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [origDims, setOrigDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [quality, setQuality] = useState(75);
  const [maxWidth, setMaxWidth] = useState(0);
  const [format, setFormat] = useState<'image/jpeg' | 'image/webp'>('image/jpeg');
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      if (compressedUrl) URL.revokeObjectURL(compressedUrl);
    };
  }, [sourceUrl, compressedUrl]);

  const runCompression = async (
    url: string,
    q: number,
    fmt: 'image/jpeg' | 'image/webp',
    maxW: number
  ) => {
    try {
      const img = new Image();
      await new Promise<void>((res, rej) => {
        img.onload = () => res();
        img.onerror = () => rej(new Error('Failed to load image'));
        img.src = url;
      });

      let w = img.naturalWidth;
      let h = img.naturalHeight;
      if (maxW > 0 && w > maxW) {
        const scaled = computeAspectDimensions(w, h, 'width', maxW);
        w = scaled.width;
        h = scaled.height;
      }

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);

      const blob = await canvasToBlob(canvas, fmt, q / 100);
      setCompressedBlob(blob);
      setCompressedUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(blob);
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Compression failed.');
    }
  };

  const onFilePick = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    try {
      const { img, url } = await loadImageFromFile(file);
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      setSourceFile(file);
      setSourceUrl(url);
      setOrigDims({ w: img.naturalWidth, h: img.naturalHeight });
      await runCompression(url, quality, format, maxWidth);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid image.');
    }
  };

  useEffect(() => {
    if (sourceUrl) {
      runCompression(sourceUrl, quality, format, maxWidth);
    }
  }, [quality, format, maxWidth]);

  const savings =
    sourceFile && compressedBlob
      ? calcSavingsPercent(sourceFile.size, compressedBlob.size)
      : 0;

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <label
        htmlFor="compress-upload"
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-950/60"
      >
        <Upload className="h-7 w-7 text-blue-600 dark:text-blue-400" aria-hidden="true" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
          {sourceFile ? `Loaded: ${sourceFile.name}` : 'Upload an image to compress (JPG, PNG, WebP)'}
        </span>
        {sourceFile && (
          <span className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
            {origDims.w} × {origDims.h} px · Original size: {formatBytes(sourceFile.size)}
          </span>
        )}
        <input
          id="compress-upload"
          type="file"
          accept="image/*"
          onChange={(e) => onFilePick(e.target.files?.[0])}
          className="sr-only"
        />
      </label>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {sourceFile && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="compress-quality">Quality</label>
                <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400">
                  {quality}%
                </span>
              </div>
              <input
                id="compress-quality"
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>

            <div>
              <label htmlFor="compress-format" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Output Format
              </label>
              <select
                id="compress-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as typeof format)}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="image/jpeg">JPEG (.jpg)</option>
                <option value="image/webp">WebP (.webp)</option>
              </select>
            </div>

            <div>
              <label htmlFor="compress-maxw" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Max Width Cap (0 = Keep original)
              </label>
              <input
                id="compress-maxw"
                type="number"
                min={0}
                max={8000}
                step={100}
                value={maxWidth}
                onChange={(e) => setMaxWidth(Math.max(0, Number(e.target.value) || 0))}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          {compressedBlob && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-wrap gap-6 text-sm">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Original</p>
                  <p className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {formatBytes(sourceFile.size)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Compressed</p>
                  <p className="font-mono font-bold tabular-nums text-blue-600 dark:text-blue-400">
                    {formatBytes(compressedBlob.size)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Size Change</p>
                  <p className="font-mono font-bold tabular-nums text-purple-600 dark:text-purple-400">
                    {savings >= 0 ? `${savings}% smaller` : `${Math.abs(savings)}% larger`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  triggerBlobDownload(
                    compressedBlob,
                    `${sourceFile.name.replace(/\.[^.]+$/, '')}-compressed.${
                      format === 'image/webp' ? 'webp' : 'jpg'
                    }`
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
              >
                <Download className="h-4 w-4" />
                Download Compressed
              </button>
            </div>
          )}

          {compressedUrl && sourceUrl && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">Original Preview</p>
                <img src={sourceUrl} alt="Original upload" className="max-h-60 w-full rounded object-contain" />
              </div>
              <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">Compressed Preview</p>
                <img src={compressedUrl} alt="Compressed output" className="max-h-60 w-full rounded object-contain" />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface ConvertedItem {
  id: string;
  originalName: string;
  outputName: string;
  originalSize: number;
  outputBlob: Blob;
  previewUrl: string;
}

export const ImageFormatConverterTool: React.FC<{ direction: 'jpg-to-png' | 'png-to-jpg' }> = ({
  direction,
}) => {
  const [items, setItems] = useState<ConvertedItem[]>([]);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [jpgQuality, setJpgQuality] = useState(90);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isJpgToPng = direction === 'jpg-to-png';
  const targetMime = isJpgToPng ? 'image/png' : 'image/jpeg';
  const targetExt = isJpgToPng ? 'png' : 'jpg';

  useEffect(() => {
    return () => {
      items.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, [items]);

  const processFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    setIsProcessing(true);

    try {
      const converted: ConvertedItem[] = [];
      for (const file of Array.from(fileList)) {
        const { img, url } = await loadImageFromFile(file);
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable.');

        if (!isJpgToPng) {
          ctx.fillStyle = bgColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);

        const blob = await canvasToBlob(
          canvas,
          targetMime,
          isJpgToPng ? undefined : jpgQuality / 100
        );
        const baseName = file.name.replace(/\.[^.]+$/, '');
        converted.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          originalName: file.name,
          outputName: `${baseName}.${targetExt}`,
          originalSize: file.size,
          outputBlob: blob,
          previewUrl: URL.createObjectURL(blob),
        });
      }
      setItems((prev) => [...prev, ...converted]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadAllZip = async () => {
    if (items.length === 0) return;
    const zip = new JSZip();
    items.forEach((item) => {
      zip.file(item.outputName, item.outputBlob);
    });
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    triggerBlobDownload(zipBlob, `freetoolkit-${direction}.zip`);
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      {!isJpgToPng && (
        <div className="flex flex-wrap items-center gap-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center gap-3">
            <label htmlFor="png-bg-fill" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Transparency Fill Color
            </label>
            <input
              id="png-bg-fill"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
            />
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="png-jpg-quality" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              JPG Quality ({jpgQuality}%)
            </label>
            <input
              id="png-jpg-quality"
              type="range"
              min={40}
              max={100}
              value={jpgQuality}
              onChange={(e) => setJpgQuality(Number(e.target.value))}
              className="w-36 accent-blue-600"
            />
          </div>
        </div>
      )}

      <label
        htmlFor={`convert-${direction}`}
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-950/60"
      >
        <Upload className="h-7 w-7 text-blue-600 dark:text-blue-400" aria-hidden="true" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
          {isProcessing
            ? 'Converting images...'
            : isJpgToPng
            ? 'Select one or more JPG images to convert to PNG'
            : 'Select one or more PNG images to convert to JPG'}
        </span>
        <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Supports batch selection · Converted locally in browser
        </span>
        <input
          id={`convert-${direction}`}
          type="file"
          multiple
          accept={isJpgToPng ? 'image/jpeg,image/jpg,image/*' : 'image/png,image/*'}
          onChange={(e) => processFiles(e.target.files)}
          className="sr-only"
        />
      </label>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {items.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Converted Files ({items.length})
            </p>
            <div className="flex items-center gap-2">
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={downloadAllZip}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download All (ZIP)
                </button>
              )}
              <button
                type="button"
                onClick={() => setItems([])}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
              >
                Clear List
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {items.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.previewUrl}
                    alt={item.outputName}
                    className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.outputName}
                    </p>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {formatBytes(item.originalSize)} → {formatBytes(item.outputBlob.size)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => triggerBlobDownload(item.outputBlob, item.outputName)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.outputName}`}
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-red-600 dark:border-slate-700 dark:text-slate-400"
                  >
                    <Trash2 className="h-4 w-4" />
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
