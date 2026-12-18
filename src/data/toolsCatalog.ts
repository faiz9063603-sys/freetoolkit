import { ToolCategoryId, ToolItem } from '../types';

export interface CategoryMeta {
  id: ToolCategoryId;
  title: string;
  description: string;
  accent: 'blue' | 'purple';
}

export const TOOL_CATEGORIES: CategoryMeta[] = [
  {
    id: 'text',
    title: 'Text & Writing Tools',
    description: 'Count words, enforce character limits, convert letter casing, and clean messy formatting instantly.',
    accent: 'blue',
  },
  {
    id: 'calculators',
    title: 'Smart Calculators',
    description: 'Compute percentages, exact age, body mass index, retail discounts, and everyday arithmetic.',
    accent: 'purple',
  },
  {
    id: 'images',
    title: 'Image Converters & Editors',
    description: 'Resize, compress, and convert JPG and PNG photos directly in your browser with zero uploads.',
    accent: 'blue',
  },
  {
    id: 'pdf',
    title: 'PDF Utilities',
    description: 'Merge, split, convert PDFs to JPG pages, or combine images into a clean PDF document.',
    accent: 'purple',
  },
];

export const TOOLS_CATALOG: ToolItem[] = [
  {
    id: 'word-counter',
    slug: 'word-counter',
    name: 'Word Counter',
    shortTitle: 'Word Counter',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Count words, characters, sentences, paragraphs, reading time, and top keyword density in real time.',
    seoTitle: 'Free Word Counter & Keyword Density Checker | FreeToolKit',
    seoDescription: 'Count words, characters, sentences, paragraphs, and reading time instantly in your browser with our free online Word Counter.',
    popular: true,
    keywords: ['word count', 'words', 'reading time', 'keyword density', 'essay', 'writing'],
    howToSteps: [
      'Paste or type your essay, article, or draft into the text editor.',
      'Review real-time word, sentence, paragraph, and reading time metrics.',
      'Inspect the keyword frequency table to balance repetition before publishing.',
    ],
    faqs: [
      {
        question: 'How is reading time calculated?',
        answer: 'Reading time assumes an average silent reading speed of 225 words per minute, rounded up to the nearest minute.',
      },
      {
        question: 'Is my text stored or sent to any server?',
        answer: 'No. Every calculation runs locally inside your browser tab. Your draft never leaves your device.',
      },
    ],
  },
  {
    id: 'character-counter',
    slug: 'character-counter',
    name: 'Character Counter',
    shortTitle: 'Character Counter',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Measure total characters, characters without spaces, UTF-8 byte size, and social/SEO length limits.',
    seoTitle: 'Character Counter with Social & SEO Limits | FreeToolKit',
    seoDescription: 'Check character counts with and without spaces, UTF-8 bytes, and platform limits for SEO titles, meta descriptions, and social posts.',
    keywords: ['character count', 'char limit', 'meta description', 'twitter', 'seo title', 'bytes'],
    howToSteps: [
      'Enter your headline, meta description, or social caption in the input field.',
      'Watch the live character count and UTF-8 byte count update as you type.',
      'Check the built-in limit bars for SEO titles (60 chars), meta descriptions (160 chars), and X posts (280 chars).',
    ],
    faqs: [
      {
        question: 'Why does UTF-8 byte size differ from character count?',
        answer: 'Standard English letters use 1 byte each, while accented characters and emojis require 2 to 4 bytes in UTF-8 encoding.',
      },
      {
        question: 'What is the ideal length for an SEO meta description?',
        answer: 'Search engines typically display between 120 and 160 characters before truncating snippets.',
      },
    ],
  },
  {
    id: 'case-converter',
    slug: 'case-converter',
    name: 'Case Converter',
    shortTitle: 'Case Converter',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Switch text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, and kebab-case.',
    seoTitle: 'Online Case Converter – Title, Upper, Lower & Code Cases | FreeToolKit',
    seoDescription: 'Convert text instantly between Title Case, Sentence case, uppercase, lowercase, camelCase, snake_case, and kebab-case.',
    popular: true,
    keywords: ['case converter', 'uppercase', 'lowercase', 'title case', 'camelcase', 'snake case'],
    howToSteps: [
      'Type or paste the text you want to reformat.',
      'Select any case style button such as Title Case, Sentence case, or kebab-case.',
      'Copy the converted result to your clipboard or download it as a .txt file.',
    ],
    faqs: [
      {
        question: 'How does Title Case handle small words?',
        answer: 'Minor articles and prepositions such as "and", "of", "the", and "in" stay lowercase unless they appear as the first or last word.',
      },
    ],
  },
  {
    id: 'remove-extra-spaces',
    slug: 'remove-extra-spaces',
    name: 'Remove Extra Spaces',
    shortTitle: 'Remove Spaces',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Strip duplicate spaces, trailing whitespace, tabs, and unwanted blank lines from messy copied text.',
    seoTitle: 'Remove Extra Spaces & Clean Whitespace Online | FreeToolKit',
    seoDescription: 'Clean copied text by removing multiple spaces, leading/trailing whitespace, tabs, and blank lines in one click.',
    keywords: ['remove spaces', 'trim whitespace', 'clean text', 'blank lines', 'formatting'],
    howToSteps: [
      'Paste text copied from PDFs, emails, or spreadsheets.',
      'Toggle the cleanup options you want (collapse spaces, trim edges, remove empty lines).',
      'Copy the cleaned output or download it as plain text.',
    ],
    faqs: [
      {
        question: 'Will this preserve single line breaks between paragraphs?',
        answer: 'Yes. Uncheck "Remove empty lines" if you want to keep paragraph spacing while still collapsing extra spaces within each line.',
      },
    ],
  },
  {
    id: 'text-reverser',
    slug: 'text-reverser',
    name: 'Text Reverser',
    shortTitle: 'Text Reverser',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Reverse full strings, flip word order, reverse individual words, or invert line sequence.',
    seoTitle: 'Free Online Text Reverser – Flip Words, Lines & Characters | FreeToolKit',
    seoDescription: 'Reverse text by character, word order, individual words, or line order instantly in your browser.',
    keywords: ['reverse text', 'backwards text', 'flip words', 'reverse lines'],
    howToSteps: [
      'Enter or paste your text in the input area.',
      'Choose how you want to flip it: all characters, word order, each word, or line order.',
      'Copy or download the reversed output immediately.',
    ],
    faqs: [
      {
        question: 'Does it handle emojis and Unicode characters cleanly?',
        answer: 'Yes. The reverser splits strings into Unicode code points so multi-byte characters are not corrupted.',
      },
    ],
  },
  {
    id: 'percentage-calculator',
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortTitle: 'Percentage Calc',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Solve percentage of a number, percentage ratio, and percentage increase or decrease with step-by-step formulas.',
    seoTitle: 'Percentage Calculator – Ratio & Percent Change | FreeToolKit',
    seoDescription: 'Calculate percentages, percentage ratios, and percent increase or decrease with clear step-by-step formulas.',
    popular: true,
    keywords: ['percentage', 'percent increase', 'percent decrease', 'ratio', 'math'],
    howToSteps: [
      'Pick the calculation mode you need (Percent of, What %, or Percent Change).',
      'Enter your numbers in the labeled inputs.',
      'Read the exact result and the underlying arithmetic formula below.',
    ],
    faqs: [
      {
        question: 'How is percentage change calculated?',
        answer: 'Percentage change equals ((New Value − Old Value) ÷ |Old Value|) × 100. Positive values indicate growth; negative values indicate decline.',
      },
    ],
  },
  {
    id: 'age-calculator',
    slug: 'age-calculator',
    name: 'Age Calculator',
    shortTitle: 'Age Calculator',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Find exact age in years, months, and days, plus total weeks, hours, birth weekday, and next birthday countdown.',
    seoTitle: 'Exact Age Calculator – Years, Months, Days & Birthday Countdown | FreeToolKit',
    seoDescription: 'Calculate exact chronological age in years, months, weeks, and days from any birth date to today or a custom date.',
    keywords: ['age calculator', 'birthday countdown', 'date difference', 'chronological age'],
    howToSteps: [
      'Select your Date of Birth.',
      'Leave "Calculate Age As Of" on today or choose any past or future date.',
      'View your exact breakdown in years, months, days, total hours, and upcoming birthday countdown.',
    ],
    faqs: [
      {
        question: 'Does the calculator account for leap years and varying month lengths?',
        answer: 'Yes. Calendar arithmetic respects 28-, 29-, 30-, and 31-day months as well as leap years.',
      },
    ],
  },
  {
    id: 'bmi-calculator',
    slug: 'bmi-calculator',
    name: 'BMI Calculator',
    shortTitle: 'BMI Calculator',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Calculate Body Mass Index in metric or imperial units with category classification and healthy weight range.',
    seoTitle: 'BMI Calculator – Metric & Imperial Body Mass Index | FreeToolKit',
    seoDescription: 'Calculate your Body Mass Index (BMI) using metric (cm/kg) or imperial (ft/in/lbs) units and see your healthy weight range.',
    popular: true,
    keywords: ['bmi', 'body mass index', 'healthy weight', 'metric', 'imperial'],
    howToSteps: [
      'Choose Metric (cm / kg) or Imperial (ft, in / lbs) units.',
      'Enter your height and weight.',
      'Review your BMI value, standard WHO category, and estimated healthy weight range for your height.',
    ],
    faqs: [
      {
        question: 'What are the standard adult BMI categories?',
        answer: 'Underweight is below 18.5, Normal weight is 18.5–24.9, Overweight is 25.0–29.9, and Obesity is 30.0 or higher.',
      },
      {
        question: 'Is BMI a complete medical diagnosis?',
        answer: 'No. BMI is a general screening metric and does not distinguish between muscle mass and body fat. Consult a healthcare professional for personalized guidance.',
      },
    ],
  },
  {
    id: 'discount-calculator',
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    shortTitle: 'Discount Calc',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Calculate sale prices, stackable promo codes, sales tax, and total dollars saved while shopping.',
    seoTitle: 'Discount & Sale Price Calculator with Tax | FreeToolKit',
    seoDescription: 'Quickly calculate final sale price, stackable coupon discounts, sales tax, and total savings.',
    keywords: ['discount', 'sale price', 'coupon', 'savings', 'tax calculator'],
    howToSteps: [
      'Enter the original retail price.',
      'Type the primary discount percentage and an optional second stackable discount or tax rate.',
      'See the discounted price, tax amount, final total, and exact savings.',
    ],
    faqs: [
      {
        question: 'How do stackable discounts work?',
        answer: 'A second discount is applied sequentially to the already-reduced price rather than added directly to the first percentage.',
      },
    ],
  },
  {
    id: 'simple-calculator',
    slug: 'simple-calculator',
    name: 'Simple Calculator',
    shortTitle: 'Calculator',
    category: 'calculators',
    categoryLabel: 'Calculators',
    description: 'Clean everyday calculator with full keyboard support, parentheses, percentages, and clickable history tape.',
    seoTitle: 'Free Online Simple Calculator with History Tape | FreeToolKit',
    seoDescription: 'Perform fast arithmetic with keyboard shortcuts, percentage support, and a clickable calculation history log.',
    keywords: ['calculator', 'arithmetic', 'math', 'keyboard calculator', 'history'],
    howToSteps: [
      'Click buttons or type directly on your keyboard (numbers, +, -, *, /, %, Enter, Backspace).',
      'Press = or Enter to evaluate the expression.',
      'Click any previous entry in the calculation tape to reuse its result.',
    ],
    faqs: [
      {
        question: 'Can I use my physical keyboard?',
        answer: 'Yes. Standard digits, operators (+, -, *, /), parentheses, Enter, and Escape work whenever the calculator is focused.',
      },
    ],
  },
  {
    id: 'image-resizer',
    slug: 'image-resizer',
    name: 'Image Resizer',
    shortTitle: 'Image Resizer',
    category: 'images',
    categoryLabel: 'Image Tools',
    description: 'Resize JPG, PNG, or WebP images to exact pixel dimensions with optional aspect-ratio lock and social presets.',
    seoTitle: 'Free Online Image Resizer – Resize Photos Privately | FreeToolKit',
    seoDescription: 'Resize images to custom pixel dimensions or social presets right in your browser without uploading files.',
    popular: true,
    keywords: ['resize image', 'image dimensions', 'pixel resizer', 'aspect ratio'],
    howToSteps: [
      'Upload a JPG, PNG, or WebP image from your device.',
      'Adjust width and height (keep Lock Aspect Ratio enabled to avoid stretching) or pick a preset size.',
      'Choose your output format and download the resized image.',
    ],
    faqs: [
      {
        question: 'Are my photos uploaded to a remote server?',
        answer: 'No. Resizing uses the HTML5 Canvas API locally in your browser memory.',
      },
    ],
  },
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    name: 'Image Compressor',
    shortTitle: 'Compress Image',
    category: 'images',
    categoryLabel: 'Image Tools',
    description: 'Shrink image file sizes with an adjustable quality slider, optional max width cap, and live KB savings.',
    seoTitle: 'Free Image Compressor – Reduce JPG & WebP File Size | FreeToolKit',
    seoDescription: 'Compress photos in your browser to reduce file size for websites, email, and forms while checking live before-and-after previews.',
    popular: true,
    keywords: ['compress image', 'reduce file size', 'optimize photo', 'webp', 'jpeg quality'],
    howToSteps: [
      'Upload an image file (JPG, PNG, or WebP).',
      'Drag the quality slider and optionally set a maximum width for oversized camera photos.',
      'Compare original vs. compressed size and download your optimized file.',
    ],
    faqs: [
      {
        question: 'Which format achieves the smallest file size?',
        answer: 'WebP typically saves 25–35% more space than JPEG at comparable visual sharpness, and works in all modern browsers.',
      },
    ],
  },
  {
    id: 'jpg-to-png',
    slug: 'jpg-to-png',
    name: 'JPG to PNG',
    shortTitle: 'JPG to PNG',
    category: 'images',
    categoryLabel: 'Image Tools',
    description: 'Convert single or multiple JPG/JPEG images into lossless PNG files and download individually or as a ZIP.',
    seoTitle: 'JPG to PNG Converter – Batch Browser Conversion | FreeToolKit',
    seoDescription: 'Convert JPG photos to lossless PNG images directly in your browser. Supports batch files and ZIP download.',
    keywords: ['jpg to png', 'jpeg to png', 'image converter', 'batch convert'],
    howToSteps: [
      'Select one or more JPG/JPEG images.',
      'Wait a moment while your browser converts each image into lossless PNG format.',
      'Download individual PNG files or grab all of them in a single ZIP archive.',
    ],
    faqs: [
      {
        question: 'Why are PNG files often larger than JPG files?',
        answer: 'PNG uses lossless compression so every pixel is preserved without JPEG artifacts, which results in larger files for photographs.',
      },
    ],
  },
  {
    id: 'png-to-jpg',
    slug: 'png-to-jpg',
    name: 'PNG to JPG',
    shortTitle: 'PNG to JPG',
    category: 'images',
    categoryLabel: 'Image Tools',
    description: 'Convert PNG images to lightweight JPG files with customizable background fill for transparent areas.',
    seoTitle: 'PNG to JPG Converter with Transparency Fill | FreeToolKit',
    seoDescription: 'Convert PNG files to compact JPG images in your browser with custom background color and adjustable quality.',
    keywords: ['png to jpg', 'png to jpeg', 'convert png', 'transparent background'],
    howToSteps: [
      'Upload one or multiple PNG images.',
      'Choose a background fill color (white by default) for transparent regions and adjust JPEG quality.',
      'Download converted JPG files individually or as a ZIP package.',
    ],
    faqs: [
      {
        question: 'What happens to transparent areas when converting PNG to JPG?',
        answer: 'Because the JPG format does not support transparency, transparent pixels are filled with the background color you select.',
      },
    ],
  },
  {
    id: 'pdf-to-jpg',
    slug: 'pdf-to-jpg',
    name: 'PDF to JPG',
    shortTitle: 'PDF to JPG',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Render every page of a PDF document into crisp JPG images at selectable resolution and download as ZIP.',
    seoTitle: 'PDF to JPG Converter – Extract PDF Pages as Images | FreeToolKit',
    seoDescription: 'Convert PDF pages into high-resolution JPG images directly inside your browser without uploading sensitive documents.',
    popular: true,
    keywords: ['pdf to jpg', 'pdf to image', 'extract pdf pages', 'render pdf'],
    howToSteps: [
      'Choose a PDF file from your computer.',
      'Select render resolution (1x, 1.5x, or 2x) and JPEG quality.',
      'Preview every rendered page and download individual JPGs or all pages as a ZIP.',
    ],
    faqs: [
      {
        question: 'Can I convert multi-page PDFs?',
        answer: 'Yes. Every page is rendered in sequence and can be downloaded individually or bundled into a single ZIP file.',
      },
    ],
  },
  {
    id: 'jpg-to-pdf',
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF',
    shortTitle: 'JPG to PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Combine one or more JPG/PNG images into a multi-page PDF with custom page size, margins, and ordering.',
    seoTitle: 'JPG to PDF Converter – Combine Images into PDF | FreeToolKit',
    seoDescription: 'Convert and combine JPG or PNG images into a clean multi-page PDF document with A4, Letter, or fit-to-image sizing.',
    keywords: ['jpg to pdf', 'images to pdf', 'photo pdf', 'combine images'],
    howToSteps: [
      'Add one or more JPG or PNG images.',
      'Reorder images using the Up/Down controls and choose Fit Image, A4, or US Letter layout.',
      'Click "Create PDF" to generate and download your document.',
    ],
    faqs: [
      {
        question: 'Which page size option should I pick?',
        answer: 'Pick "Fit to Image" to preserve exact photo proportions without borders, or choose A4 / US Letter for printable documents.',
      },
    ],
  },
  {
    id: 'merge-pdf',
    slug: 'merge-pdf',
    name: 'Merge PDF',
    shortTitle: 'Merge PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Combine two or more PDF files into one ordered PDF document directly in your browser.',
    seoTitle: 'Merge PDF Files Online Free – Private Browser Combiner | FreeToolKit',
    seoDescription: 'Combine multiple PDF files in the exact order you want using 100% client-side browser processing.',
    popular: true,
    keywords: ['merge pdf', 'combine pdf', 'join pdf', 'pdf combiner'],
    howToSteps: [
      'Select two or more PDF files from your device.',
      'Reorder the file list using Move Up / Move Down until the sequence matches what you need.',
      'Click "Merge PDFs" to build and download the combined document.',
    ],
    faqs: [
      {
        question: 'Does merging PDFs degrade text clarity?',
        answer: 'No. Pages are copied structurally at full vector and font fidelity rather than rasterized.',
      },
    ],
  },
  {
    id: 'split-pdf',
    slug: 'split-pdf',
    name: 'Split PDF',
    shortTitle: 'Split PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Extract specific page ranges (like 1-3, 5) into a new PDF or split every page into separate files.',
    seoTitle: 'Split PDF Pages Online – Extract Ranges or All Pages | FreeToolKit',
    seoDescription: 'Extract specific pages from a PDF or split every page into separate PDF files packaged in a ZIP archive.',
    keywords: ['split pdf', 'extract pdf pages', 'pdf splitter', 'separate pdf'],
    howToSteps: [
      'Upload the PDF document you want to split.',
      'Choose "Extract Page Range" (for example, 1-3, 5) or "Split All Pages into ZIP".',
      'Click Split PDF to download your extracted document or ZIP archive.',
    ],
    faqs: [
      {
        question: 'How should I format page ranges?',
        answer: 'Use commas to separate single pages and hyphens for ranges, such as "1-3, 5, 8-10".',
      },
    ],
  },
];

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS_CATALOG.find((t) => t.slug === slug);
}
