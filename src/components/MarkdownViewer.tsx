"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownViewerProps {
  content: string;
}

export default function MarkdownViewer({ content }: MarkdownViewerProps) {
  return (
    <article className="prose mx-auto max-w-[900px] px-4 pb-16 pt-16 md:px-6 lg:px-8">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: ({ src, alt, ...props }) => {
            if (!src) return null;
            return <img src={src} alt={alt ?? ""} {...props} />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
