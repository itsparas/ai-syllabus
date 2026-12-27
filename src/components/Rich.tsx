import { Fragment } from "react";

/** Renders content text, turning `backtick spans` into inline code.
 *  Short code stays on one line; long commands may wrap on small screens. */
export function Rich({ text }: { text: string }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className={part.length <= 24 ? "nowrap" : undefined}>
            {part}
          </code>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
