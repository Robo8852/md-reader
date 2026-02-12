import React, { type ReactNode } from "react";

/**
 * Splits a word into a bolded first half and a normal second half.
 * Words of 1 character are returned as-is.
 */
function bionicWord(word: string, key: string): ReactNode {
  if (word.length <= 1) return word;
  const boldLen = Math.ceil(word.length * 0.5);
  return (
    <span key={key}>
      <b className="bionic-bold">{word.slice(0, boldLen)}</b>
      {word.slice(boldLen)}
    </span>
  );
}

/**
 * Transforms a plain text string into bionic-reading JSX.
 * Preserves whitespace between words.
 */
function bionicText(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(\s+)/).map((segment, i) => {
    if (/^\s+$/.test(segment)) return segment;
    return bionicWord(segment, `${keyPrefix}-${i}`);
  });
}

/**
 * Recursively walks React children and applies bionic reading to text nodes.
 * Skips <code> and <pre> elements entirely.
 */
export function applyBionic(children: ReactNode, keyPrefix = "b"): ReactNode {
  return React.Children.map(children, (child, i) => {
    if (typeof child === "string") {
      return <>{bionicText(child, `${keyPrefix}-${i}`)}</>;
    }

    if (React.isValidElement<{ children?: ReactNode }>(child)) {
      const tag = child.type;
      // Skip code elements — never bionic-process code
      if (tag === "code" || tag === "pre") return child;
      // Recursively process children of other elements
      return React.cloneElement(child, {}, applyBionic(child.props.children, `${keyPrefix}-${i}`));
    }

    return child;
  });
}
