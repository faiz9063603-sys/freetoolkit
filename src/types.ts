export type ToolCategoryId = 'text' | 'calculators' | 'images' | 'pdf';

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolItem {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  category: ToolCategoryId;
  categoryLabel: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  popular?: boolean;
  keywords: string[];
  howToSteps: string[];
  faqs: ToolFaqItem[];
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: 'Productivity' | 'Image & Web' | 'PDF & Docs' | 'Math & Finance';
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  image?: string;
  accentTheme: 'blue' | 'purple' | 'indigo' | 'slate';
  relatedToolSlugs: string[];
  sections: BlogSection[];
}
