import { site } from "@/lib/site";

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={className}
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="4.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

const icons = {
  Instagram: InstagramIcon,
} as const;

export function SocialLinks({
  className = "",
  showHandle = true,
}: {
  className?: string;
  showHandle?: boolean;
}) {
  return (
    <ul className={`space-y-2.5 ${className}`.trim()}>
      {site.socials.map((item) => {
        const Icon = icons[item.label as keyof typeof icons];
        return (
          <li key={item.href}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-foreground/90 transition-colors hover:text-accent"
            >
              {Icon ? <Icon className="h-4 w-4 shrink-0 text-accent" /> : null}
              <span className="text-sm">
                {item.label}
                {showHandle ? (
                  <span className="text-muted"> · {item.handle}</span>
                ) : null}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
