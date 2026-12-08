import type { ReactNode } from "react";
import { Code2 } from "lucide-react";

type LogoRenderer = () => ReactNode;

const iconProps = {
  viewBox: "0 0 24 24",
  className: "h-4 w-4 shrink-0",
  "aria-hidden": true,
} as const;

const LOGOS: Record<string, LogoRenderer> = {
  JavaScript: () => (
    <svg {...iconProps} fill="none">
      <rect x="2" y="2" width="20" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M11 10v6a2 2 0 0 1-2 2H8m6.5-5.5c0-1 .8-1.5 1.8-1.5 1 0 1.7.5 1.7 1.3m0 4.2c0 .9-.8 1.5-1.9 1.5-1.1 0-1.9-.5-2-1.4m.1-2.8c0 1.4 3.8 1 3.8 2.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  TypeScript: () => (
    <svg {...iconProps} fill="none">
      <rect x="2" y="2" width="20" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M7 11h5m-2.5 0v7M14.5 12.5c0-.9.8-1.5 1.9-1.5s1.8.6 1.8 1.3m-3.7.2c0 1.6 3.9 1.2 3.9 3.1 0 1-.8 1.6-2 1.6-1.1 0-2-.5-2.1-1.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  C: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 9.4A4.2 4.2 0 1 0 15.2 14.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  Java: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M6 12h9v4a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4v-4Zm9 1h2a2 2 0 0 1 0 4h-2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 9c0-1.5 1.5-1.5 1.5-3S9 4.5 9 3m3.5 6c0-1.5 1.5-1.5 1.5-3s-1.5-1.5-1.5-3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  Python: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12 3c-3 0-3.5 1.3-3.5 2.8V8h4v1H6.5C4.5 9 3.5 10.4 3.5 12.5S4.5 16 6.5 16H8v-2.2c0-1.7 1.2-2.8 3-2.8h3c1.3 0 2.5-1 2.5-2.4V5.8C16.5 4.2 15 3 12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 21c3 0 3.5-1.3 3.5-2.8V16h-4v-1h6c2 0 3-1.4 3-3.5S19.5 8 17.5 8H16v2.2c0 1.7-1.2 2.8-3 2.8h-3c-1.3 0-2.5 1-2.5 2.4v2.8C7.5 19.8 9 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="5.5" r="0.8" fill="currentColor" />
      <circle cx="13.8" cy="18.5" r="0.8" fill="currentColor" />
    </svg>
  ),
  PHP: () => (
    <svg {...iconProps} fill="none">
      <ellipse cx="12" cy="12" rx="10" ry="6.2" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M6.5 14v-4h1.6a1.1 1.1 0 0 1 0 2.2H6.5m4.2 1.8V9.5m0 2h1.6a1.1 1.1 0 0 1 1.1 1.1V14m2.4 0v-4h1.6a1.1 1.1 0 0 1 0 2.2h-1.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  SQL: () => (
    <svg {...iconProps} fill="none">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  ),
  "React.js": () => (
    <svg {...iconProps} fill="none">
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(60 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(120 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  ),
  "React Native": () => (
    <svg {...iconProps} fill="none">
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.4" stroke="currentColor" strokeWidth="1.5" />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="3.4"
        transform="rotate(60 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="3.4"
        transform="rotate(120 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  ),
  "Next.js": () => (
    <svg {...iconProps} fill="none">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8.5 16V8.5l8 10.5M15.5 8.5v4.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  HTML5: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 7.5h-7l.4 4h6.2l-.6 4.5-2.5.8-2.5-.8-.2-1.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  CSS3: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8 7.5h8l-.5 4H9.5m5.8 0-.5 4.3-2.8.9-2.7-.9-.2-1.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "Tailwind CSS": () => (
    <svg {...iconProps} fill="none">
      <path
        d="M7.5 10c1-2.5 2.5-3.5 4.5-3.5 3 0 3.4 2.2 4.9 2.6 1 .3 1.9-.1 2.6-1.1-1 2.5-2.5 3.5-4.5 3.5-3 0-3.4-2.2-4.9-2.6-1-.3-1.9.1-2.6 1.1ZM4.5 16c1-2.5 2.5-3.5 4.5-3.5 3 0 3.4 2.2 4.9 2.6 1 .3 1.9-.1 2.6-1.1-1 2.5-2.5 3.5-4.5 3.5-3 0-3.4-2.2-4.9-2.6-1-.3-1.9.1-2.6 1.1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "Node.js": () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.5v-5l5 5v-5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "Express.js": () => (
    <svg {...iconProps} fill="none">
      <path
        d="M4 12h7.5M4 12c0-2.5 1.8-4 4-4s3.5 1.5 3.5 4M4 12c0 2.5 1.8 4 4 4 1.3 0 2.4-.5 3.1-1.3M14 8.5l6 7m0-7-6 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "Django REST": () => (
    <svg {...iconProps} fill="none">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M10.5 7.5v8.5m0-3.5H8.3a2 2 0 0 0 0 4h2.2M14.5 10v5.5a2 2 0 0 1-1.5 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14.5" cy="7.5" r="0.9" fill="currentColor" />
    </svg>
  ),
  NestJS: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M6.5 4.5 9.5 7h5l3-2.5L19 9.5c1 3.5-.5 8.5-7 11-6.5-2.5-8-7.5-7-11l1.5-5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="12" r="0.9" fill="currentColor" />
      <circle cx="14.5" cy="12" r="0.9" fill="currentColor" />
      <path d="M10.5 15h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  "REST APIs": () => (
    <svg {...iconProps} fill="none">
      <path
        d="M7 8 3 12l4 4m10-8 4 4-4 4M13.5 6l-3 12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  MySQL: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M5 17c1.5-5 4-9 8-9 3 0 4.5 2 5 4.5.3 1.5 1.8 2 2.5 2-1.5 1-3 1-4.5.5-.8 1.5-2.2 2-4 2H5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="11" r="0.8" fill="currentColor" />
    </svg>
  ),
  PostgreSQL: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12 5c-4 0-6.5 2.5-6.5 6 0 2.5 1.2 4.5 3.2 5.3.3 1.7 1.3 3.2 3.3 3.2s3-1.5 3.3-3.2c2-.8 3.2-2.8 3.2-5.3 0-3.5-2.5-6-6.5-6Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 13v5.5m-2-7.5h.01M14 11h.01"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  ),
  "Prisma ORM": () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12.2 3 4.5 16.2 9.5 21l10-3.2L12.2 3Zm0 0L9.5 21"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Git: () => (
    <svg {...iconProps} fill="none">
      <circle cx="7" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="7" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17" cy="10.5" r="2" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M7 8.5v7M7 13.5c0-2 3-3 8-3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  ),
  GitHub: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "VS Code": () => (
    <svg {...iconProps} fill="none">
      <path
        d="M17.5 3.5 9 11.5l-4-3-2 1.2v4.6l2 1.2 4-3 8.5 8 3.5-1.5V5l-3.5-1.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M17.5 4v16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  Postman: () => (
    <svg {...iconProps} fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M15.5 8.5 10 14l-2-2m7.5-3.5-1 5.5-4.5-4.5 5.5-1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "CI/CD": () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12 4a8 8 0 0 1 7.5 5.3M20 4.5v4.8h-4.8M12 20a8 8 0 0 1-7.5-5.3M4 19.5v-4.8h4.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  ),
  Docker: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M3 13.5h15.5c1.5 0 2.5-.8 2.8-2.2-.8-.6-2-.5-2.6 0-.2-1.1-1-1.9-1.9-2.3-.7.8-.9 2-.3 3H3v1.5Zm0 0c.3 3.2 3 5.5 7 5.5 4.8 0 8.5-2.5 9.5-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 10.5h2v2.5h-2zm3.5 0h2v2.5h-2zm3.5 0h2v2.5h-2zm-3.5-3h2v2.5h-2z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  ),
  Vercel: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12 4 21 19.5H3L12 4Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Figma: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M9.5 3h2.5v6H9.5a3 3 0 0 1 0-6Zm2.5 0h2.5a3 3 0 0 1 0 6H12V3Zm-2.5 6H12v6H9.5a3 3 0 0 1 0-6Zm0 6H12v3a3 3 0 1 1-3-3h.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="14.5" cy="12" r="2.7" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  XAMPP: () => (
    <svg {...iconProps} fill="none">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M8 8 16 16M16 8 8 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  OpenStreetMap: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12 21s6-5.4 6-10.5A6 6 0 1 0 6 10.5C6 15.6 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="10.5" r="2" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  ),
  "Google Maps": () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12 21s6-5.4 6-10.5A6 6 0 1 0 6 10.5C6 15.6 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="10.5" r="2" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  ),
  "Socket.IO": () => (
    <svg {...iconProps} fill="none">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M13.5 6.5 8.5 12h4l-2 5.5 5-5.5h-4l2-5.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  JWT: () => (
    <svg {...iconProps} fill="none">
      <path
        d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  ),
};

LOGOS["Tailwind"] = LOGOS["Tailwind CSS"]!;

/** Renders a compact monochrome brand/software icon for a skill or tool name. */
export function TechLogo({ name }: { name: string }) {
  const renderer = LOGOS[name];
  return renderer ? renderer() : <Code2 className="h-4 w-4 shrink-0" aria-hidden />;
}
