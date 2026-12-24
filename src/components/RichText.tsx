import type { Block, Inline, ListBlock } from "@/data/site";
import styles from "./DetailModal.module.css";

type Props = { blocks: Block[]; onNavigate: (entryId: string) => void };

function InlineText({ parts, onNavigate }: { parts: Inline[]; onNavigate: Props["onNavigate"] }) {
  return parts.map((part, i) => {
    if (typeof part === "string") return part;
    if (part.entryId) {
      const id = part.entryId;
      return (
        <button key={i} type="button" className={styles.inlineLink} onClick={() => onNavigate(id)}>
          {part.text}
        </button>
      );
    }
    if (part.href) {
      return (
        <a key={i} href={part.href} target="_blank" rel="noreferrer" className={styles.underline}>
          {part.text}
        </a>
      );
    }
    return part.text;
  });
}

function List({ block, onNavigate }: { block: ListBlock; onNavigate: Props["onNavigate"] }) {
  const Tag = block.ordered ? "ol" : "ul";
  return (
    <Tag className={styles.list}>
      {block.items.map((item, i) => (
        <li key={i}>
          <InlineText parts={item.content} onNavigate={onNavigate} />
          {item.sublist && <List block={item.sublist} onNavigate={onNavigate} />}
        </li>
      ))}
    </Tag>
  );
}

export function RichText({ blocks, onNavigate }: Props) {
  return blocks.map((block, i) => {
    switch (block.kind) {
      case "spacer":
        return <div key={i} className={styles.spacer} aria-hidden />;
      case "list":
        return <List key={i} block={block} onNavigate={onNavigate} />;
      case "p":
        return (
          <p key={i}>
            <InlineText parts={block.content} onNavigate={onNavigate} />
          </p>
        );
    }
  });
}
