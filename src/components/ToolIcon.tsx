import React from 'react';
import {
  AlignLeft,
  ArrowLeftRight,
  Calculator,
  CalendarDays,
  CaseSensitive,
  Eraser,
  FileDown,
  FileImage,
  FilePlus2,
  Files,
  Hash,
  ImageDown,
  Maximize2,
  Percent,
  RefreshCw,
  Scale,
  Scissors,
  Tag,
} from 'lucide-react';

interface ToolIconProps {
  slug: string;
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ slug, className = 'h-5 w-5' }) => {
  switch (slug) {
    case 'word-counter':
      return <AlignLeft className={className} aria-hidden="true" />;
    case 'character-counter':
      return <Hash className={className} aria-hidden="true" />;
    case 'case-converter':
      return <CaseSensitive className={className} aria-hidden="true" />;
    case 'remove-extra-spaces':
      return <Eraser className={className} aria-hidden="true" />;
    case 'text-reverser':
      return <ArrowLeftRight className={className} aria-hidden="true" />;
    case 'percentage-calculator':
      return <Percent className={className} aria-hidden="true" />;
    case 'age-calculator':
      return <CalendarDays className={className} aria-hidden="true" />;
    case 'bmi-calculator':
      return <Scale className={className} aria-hidden="true" />;
    case 'discount-calculator':
      return <Tag className={className} aria-hidden="true" />;
    case 'simple-calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'image-resizer':
      return <Maximize2 className={className} aria-hidden="true" />;
    case 'image-compressor':
      return <ImageDown className={className} aria-hidden="true" />;
    case 'jpg-to-png':
    case 'png-to-jpg':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'pdf-to-jpg':
      return <FileImage className={className} aria-hidden="true" />;
    case 'jpg-to-pdf':
      return <FilePlus2 className={className} aria-hidden="true" />;
    case 'merge-pdf':
      return <Files className={className} aria-hidden="true" />;
    case 'split-pdf':
      return <Scissors className={className} aria-hidden="true" />;
    default:
      return <FileDown className={className} aria-hidden="true" />;
  }
};
