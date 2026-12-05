export type Article = {
  title: string;
  category: string;
  description: string;
  published: string;
  readTime: string;
  introduction: string;
  sections: {
    heading: string;
    body: string | string[];
    sourceLinks?: { label: string; url: string }[];
    internalLinks?: { label: string; href: string }[];
    table?: { caption: string; headers: string[]; rows: string[][] };
    checklist?: { heading: string; items: string[] };
    image?: { src: string; alt: string; caption: string };
  }[];
  faqs: { question: string; answer: string }[];
  sources: { name: string; url: string }[];
  related: { title: string; slug: string }[];
};
