"use client";

import { useState } from "react";
import Icon from "./Icon";
import { site } from "@/lib/data";

// Share buttons for a blog post: WhatsApp, Instagram profile, and copy link.
export default function ShareLinks({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);

  const url = () => `${window.location.origin}/blogs/${slug}`;
  const circle =
    "inline-flex size-10 items-center justify-center rounded-full border-2 border-ink transition hover:bg-ink hover:text-white";

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-semibold">Share</span>
      <button
        type="button"
        className={circle}
        aria-label="Share on WhatsApp"
        onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url()}`)}`, "_blank", "noopener")}
      >
        <Icon name="whatsapp" className="size-4" />
      </button>
      <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={circle} aria-label="Instagram">
        <Icon name="instagram" className="size-4" />
      </a>
      <button
        type="button"
        className={circle}
        aria-label={copied ? "Link copied" : "Copy link"}
        onClick={async () => {
          await navigator.clipboard.writeText(url());
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
      >
        <Icon name={copied ? "sparkle" : "link"} className="size-4" />
      </button>
    </div>
  );
}
