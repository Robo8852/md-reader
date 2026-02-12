"use client";

import { useRef } from "react";

interface ToolbarProps {
  filename: string;
  onFileLoad: (content: string, name: string) => void;
}

export default function Toolbar({ filename, onFileLoad }: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result;
      if (typeof text === "string") {
        onFileLoad(text, file.name);
      }
    };
    reader.readAsText(file);

    // Reset so the same file can be re-selected
    e.target.value = "";
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-2"
      style={{
        background: "var(--toolbar-bg)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <button
        onClick={() => fileInputRef.current?.click()}
        className="shrink-0 cursor-pointer rounded px-3 py-1.5 text-sm text-white transition-colors"
        style={{ background: "var(--button-bg)" }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "var(--button-hover)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "var(--button-bg)")
        }
      >
        Open .md file
      </button>
      <span
        className="truncate text-sm"
        style={{ color: "#808080" }}
      >
        {filename}
      </span>
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.markdown,.txt"
        onChange={handleFileChange}
        className="hidden"
      />
    </header>
  );
}
