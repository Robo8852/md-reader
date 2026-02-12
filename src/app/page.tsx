"use client";

import { useCallback, useEffect, useState } from "react";
import Toolbar from "@/components/Toolbar";
import MarkdownViewer from "@/components/MarkdownViewer";
import DropZone from "@/components/DropZone";

const DEFAULT_FILE = "advanced-claude-code-patterns.md";

export default function Home() {
  const [content, setContent] = useState("");
  const [filename, setFilename] = useState(DEFAULT_FILE);

  useEffect(() => {
    fetch("/default.md")
      .then((r) => r.text())
      .then((text) => setContent(text))
      .catch(() =>
        setContent(
          "# Welcome to MD Reader\n\nDrop a `.md` file here or click **Open .md file** to get started."
        )
      );
  }, []);

  const handleFileLoad = useCallback((text: string, name: string) => {
    setContent(text);
    setFilename(name);
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Toolbar filename={filename} onFileLoad={handleFileLoad} />
      <MarkdownViewer content={content} />
      <DropZone onFileDrop={handleFileLoad} />
    </>
  );
}
