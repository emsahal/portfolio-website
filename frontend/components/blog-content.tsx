import type { ContentBlock } from "@/lib/types";

export function BlogContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-blog">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return <p key={i}>{block.text}</p>;
          case "heading":
            return block.level === 3 ? (
              <h3 key={i}>{block.text}</h3>
            ) : (
              <h2 key={i}>{block.text}</h2>
            );
          case "list":
            return block.ordered ? (
              <ol key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ol>
            ) : (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );
          case "code":
            return (
              <pre key={i}>
                <code>{block.code}</code>
              </pre>
            );
          case "quote":
            return <blockquote key={i}>{block.text}</blockquote>;
          default:
            return null;
        }
      })}
    </div>
  );
}