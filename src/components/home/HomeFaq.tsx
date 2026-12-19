"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/components/page/FaqBlock";

export function HomeFaq({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="hl-faq-list">
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `home-faq-panel-${index}`;
        const buttonId = `home-faq-btn-${index}`;
        return (
          <div key={item.q} className={`hl-faq-item${expanded ? " is-open" : ""}`}>
            <button
              type="button"
              id={buttonId}
              className="hl-faq-q"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpen(expanded ? -1 : index)}
            >
              <span>{item.q}</span>
              <ChevronDown className="hl-faq-ico h-4 w-4" aria-hidden="true" />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="hl-faq-a"
              hidden={!expanded}
            >
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
