import type { IconName } from "@/lib/data";

type Props = {
  name: IconName | "paw-outline" | "star" | "menu" | "close" | "arrow" | "instagram" | "facebook" | "whatsapp" | "link" | "image" | "phone" | "pin" | "clock" | "plus" | "parking" | "card";
  className?: string;
};

// Simple line icons (24x24, stroke = currentColor). Decorative, so hidden from screen readers.
export default function Icon({ name, className = "size-5" }: Props) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "paw":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <ellipse cx="6" cy="10" rx="2" ry="2.5" />
          <ellipse cx="10" cy="6" rx="2" ry="2.5" />
          <ellipse cx="14.5" cy="6" rx="2" ry="2.5" />
          <ellipse cx="18.5" cy="10" rx="2" ry="2.5" />
          <path d="M12.2 11c-2.6 0-5.2 3.4-5.2 5.8 0 1.7 1.3 2.7 2.9 2.7 1 0 1.6-.5 2.3-.5s1.3.5 2.3.5c1.6 0 2.9-1 2.9-2.7 0-2.4-2.6-5.8-5.2-5.8Z" />
        </svg>
      );
    case "star":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9Z" />
        </svg>
      );
    case "paw-outline":
      // Same paw as above, drawn as an outline (used for inactive review buttons).
      return (
        <svg {...common} strokeWidth={1.25}>
          <ellipse cx="6" cy="10" rx="1.6" ry="2.1" />
          <ellipse cx="10" cy="6" rx="1.6" ry="2.1" />
          <ellipse cx="14.5" cy="6" rx="1.6" ry="2.1" />
          <ellipse cx="18.5" cy="10" rx="1.6" ry="2.1" />
          <path d="M12.2 11.4c-2.3 0-4.8 3.1-4.8 5.4 0 1.5 1.1 2.4 2.6 2.4.9 0 1.5-.5 2.2-.5s1.3.5 2.2.5c1.5 0 2.6-.9 2.6-2.4 0-2.3-2.5-5.4-4.8-5.4Z" />
        </svg>
      );
    case "bath":
      return (
        <svg {...common}>
          <circle cx="9" cy="15" r="5" />
          <circle cx="17" cy="7" r="3" />
          <path d="M12.5 11.5 15 9" />
        </svg>
      );
    case "scissors":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
        </svg>
      );
    case "bowl":
      return (
        <svg {...common}>
          <path d="M3 13h18a9 9 0 0 1-18 0Z" />
          <path d="M12 13V8M12 8c0-2 1.5-3.5 3.5-3.5M12 8c0-2-1.5-3.5-3.5-3.5" />
        </svg>
      );
    case "brush":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="6" rx="2" />
          <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
        </svg>
      );
    case "sparkle":
      return (
        <svg {...common}>
          <path d="M12 3c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8Z" />
        </svg>
      );
    case "heart":
      return (
        <svg {...common}>
          <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
        </svg>
      );
    case "drop":
      return (
        <svg {...common}>
          <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" />
          <path d="M10 15.5a2 2 0 0 0 2 2" />
        </svg>
      );
    case "bone":
      return (
        // Classic dog bone: a straight shaft with two round knobs at each end.
        // Outlined by default; add "fill-current" for a solid bone.
        <svg {...common} strokeWidth={1.75}>
          <path d="M7.4 10.5H16.6A2.5 2.5 0 1 1 20.19 12A2.5 2.5 0 1 1 16.6 13.5H7.4A2.5 2.5 0 1 1 3.81 12A2.5 2.5 0 1 1 7.4 10.5Z" />
        </svg>
      );
    case "flower":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 9.5c-2-3-1-6 0-6s2 3 0 6ZM14.5 12c3-2 6-1 6 0s-3 2-6 0ZM12 14.5c2 3 1 6 0 6s-2-3 0-6ZM9.5 12c-3 2-6 1-6 0s3-2 6 0Z" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M14.5 21v-7.5h2.5l.5-3h-3V8.8c0-.9.3-1.5 1.6-1.5H17.6V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H9v3h2.5V21" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M4 20l1.2-4.1A8 8 0 1 1 8.3 19L4 20Z" />
          <path d="M9 9.2c0 3 2.6 5.8 5.8 5.8l1-1.3-1.8-.9-.8.8c-1-.4-2.3-1.6-2.7-2.7l.8-.8-.9-1.8-1.4 1Z" />
        </svg>
      );
    case "link":
      return (
        <svg {...common}>
          <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
          <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
        </svg>
      );
    case "image":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "parking":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3" />
        </svg>
      );
    case "card":
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="2.5" />
          <path d="M3 10h18M7 14.5h4" />
        </svg>
      );
  }
}
