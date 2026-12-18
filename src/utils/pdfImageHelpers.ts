export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  const value = bytes / Math.pow(1024, i);
  return `${value.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function computeAspectDimensions(
  originalWidth: number,
  originalHeight: number,
  changedAxis: 'width' | 'height',
  newValue: number
): { width: number; height: number } {
  if (originalWidth <= 0 || originalHeight <= 0 || newValue <= 0) {
    return { width: Math.max(1, originalWidth), height: Math.max(1, originalHeight) };
  }
  const ratio = originalWidth / originalHeight;
  if (changedAxis === 'width') {
    return {
      width: Math.round(newValue),
      height: Math.max(1, Math.round(newValue / ratio)),
    };
  }
  return {
    width: Math.max(1, Math.round(newValue * ratio)),
    height: Math.round(newValue),
  };
}

/**
 * Parses a human page range string such as "1-3, 5, 7-9" into 0-based page indices.
 */
export function parsePageRange(
  rangeInput: string,
  totalPages: number
): { valid: true; indices: number[] } | { valid: false; error: string } {
  const cleaned = rangeInput.trim();
  if (!cleaned) {
    return { valid: false, error: 'Enter page numbers or ranges (for example: 1-3, 5).' };
  }
  if (totalPages <= 0) {
    return { valid: false, error: 'Document has no pages.' };
  }

  const parts = cleaned.split(',').map((p) => p.trim()).filter(Boolean);
  const seen = new Set<number>();
  const ordered: number[] = [];

  for (const part of parts) {
    if (/^\d+$/.test(part)) {
      const pageNum = Number(part);
      if (pageNum < 1 || pageNum > totalPages) {
        return { valid: false, error: `Page ${pageNum} is outside 1–${totalPages}.` };
      }
      if (!seen.has(pageNum - 1)) {
        seen.add(pageNum - 1);
        ordered.push(pageNum - 1);
      }
    } else if (/^\d+\s*-\s*\d+$/.test(part)) {
      const [startStr, endStr] = part.split('-');
      const start = Number(startStr.trim());
      const end = Number(endStr.trim());
      if (start < 1 || end > totalPages || start > end) {
        return {
          valid: false,
          error: `Range "${part}" is invalid for a ${totalPages}-page PDF.`,
        };
      }
      for (let p = start; p <= end; p++) {
        if (!seen.has(p - 1)) {
          seen.add(p - 1);
          ordered.push(p - 1);
        }
      }
    } else {
      return { valid: false, error: `Invalid range syntax near "${part}".` };
    }
  }

  if (ordered.length === 0) {
    return { valid: false, error: 'No valid pages selected.' };
  }

  return { valid: true, indices: ordered };
}

export function calcSavingsPercent(originalSize: number, newSize: number): number {
  if (originalSize <= 0) return 0;
  return Number((((originalSize - newSize) / originalSize) * 100).toFixed(1));
}
