import React from "react";
import type { CmsBlock, CmsInline } from "@/lib/cms-client";

/**
 * Renders a Central CMS article body from plain-data blocks with React elements, in the site's
 * article-body styles. CMS HTML is never put into the page as HTML.
 */

const LINK_REL = "nofollow noopener noreferrer";
const LEAD = "editorial-dropcap text-base sm:text-lg leading-relaxed text-brand-midnight font-normal";
const PARAGRAPH = "text-base sm:text-[17px] leading-relaxed text-brand-darkText";

function Inlines({ inlines }: { inlines: CmsInline[] }) {
  return (
    <>
      {inlines.map((inline, idx) => {
        let node: React.ReactNode = inline.text;
        if (inline.italic) node = <em>{node}</em>;
        if (inline.bold) node = <strong className="font-semibold text-brand-midnight">{node}</strong>;
        if (inline.href) {
          node = (
            <a
              href={inline.href}
              target="_blank"
              rel={LINK_REL}
              className="font-semibold text-brand-electric hover:underline"
            >
              {node}
            </a>
          );
        }
        return <React.Fragment key={idx}>{node}</React.Fragment>;
      })}
    </>
  );
}

export default function CmsArticleBody({ blocks }: { blocks: CmsBlock[] }) {
  const leadIndex = blocks.findIndex((block) => block.type === "p");

  return (
    <div className="editorial-body font-sans text-brand-darkText space-y-5 pt-2">
      {blocks.map((block, idx) => {
        if ("items" in block) {
          const ListTag = block.type === "ol" ? "ol" : "ul";
          return (
            <ListTag
              key={idx}
              className={`${block.type === "ol" ? "list-decimal" : "list-disc"} space-y-2 pl-6 ${PARAGRAPH} marker:text-brand-electric`}
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx}>
                  <Inlines inlines={item} />
                </li>
              ))}
            </ListTag>
          );
        }
        if (block.type === "h2") {
          return (
            <h2 key={idx} className="pt-2 font-editorial text-xl sm:text-2xl font-bold text-brand-midnight leading-snug">
              <Inlines inlines={block.inlines} />
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3 key={idx} className="pt-1 font-editorial text-lg sm:text-xl font-bold text-brand-midnight leading-snug">
              <Inlines inlines={block.inlines} />
            </h3>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={idx}
              className="rounded-r-lg border-l-4 border-brand-electric bg-brand-softBlue/40 px-4 py-3 text-base sm:text-[17px] italic leading-relaxed text-brand-midnight"
            >
              <Inlines inlines={block.inlines} />
            </blockquote>
          );
        }
        return (
          <p key={idx} className={idx === leadIndex ? LEAD : PARAGRAPH}>
            <Inlines inlines={block.inlines} />
          </p>
        );
      })}
    </div>
  );
}
