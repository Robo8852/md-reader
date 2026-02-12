"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { applyBionic } from "@/lib/bionic";
import type { ReactNode } from "react";

interface MarkdownViewerProps {
  content: string;
}

/** Wraps children with bionic reading. Used by every non-code component. */
function bionic(children: ReactNode): ReactNode {
  return applyBionic(children);
}

export default function MarkdownViewer({ content }: MarkdownViewerProps) {
  return (
    <article className="prose mx-auto max-w-[900px] px-4 pb-16 pt-16 md:px-6 lg:px-8">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Bionic reading applied to all text-bearing elements
          p: ({ children }) => <p>{bionic(children)}</p>,
          li: ({ children }) => <li>{bionic(children)}</li>,
          h1: ({ children }) => <h1>{bionic(children)}</h1>,
          h2: ({ children }) => <h2>{bionic(children)}</h2>,
          h3: ({ children }) => <h3>{bionic(children)}</h3>,
          h4: ({ children }) => <h4>{bionic(children)}</h4>,
          h5: ({ children }) => <h5>{bionic(children)}</h5>,
          h6: ({ children }) => <h6>{bionic(children)}</h6>,
          blockquote: ({ children }) => <blockquote>{bionic(children)}</blockquote>,
          td: ({ children }) => <td>{bionic(children)}</td>,
          th: ({ children }) => <th>{bionic(children)}</th>,
          // Skip empty images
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
