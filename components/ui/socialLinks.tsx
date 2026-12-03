
import { contacts } from '@/data/site';

type SocialType = 'instagram' | 'telegram' | 'phone';

type Props = {
  variant?: 'buttons' | 'text';
  className?: string;
};

function SocialIcon({ type }: { type: SocialType }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      {type === 'instagram' && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="1"
            fill="currentColor"
            stroke="none"
          />
        </>
      )}

      {type === 'telegram' && (
        <>
          <path d="M22 2 9 15" />
          <path d="m22 2-7 20-6-7-7-6 20-7Z" />
        </>
      )}

      {type === 'phone' && (
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2
          19.8 19.8 0 0 1-8.6-3.1
          19.5 19.5 0 0 1-6-6
          19.8 19.8 0 0 1-3.1-8.7
          A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7
          l.5 3.2a2 2 0 0 1-.6 2.1L7.7 10.3
          a16 16 0 0 0 6 6l1.3-1.3
          a2 2 0 0 1 2.1-.6l3.2.5
          a2 2 0 0 1 1.7 2Z" />
      )}
    </svg>
  );
}

export default function SocialLinks({
  variant = 'buttons',
  className = '',
}: Props) {
  const links: {
    type: SocialType;
    href: string;
    label: string;
    fullLabel: string;
    external: boolean;
  }[] = [
    {
      type: 'telegram',
      href: contacts.telegram,
      label: 'Telegram',
      fullLabel: 'Telegram',
      external: true,
    },
    {
      type: 'instagram',
      href: contacts.instagram,
      label: 'Instagram',
      fullLabel: contacts.instagramUsername,
      external: true,
    },
    {
      type: 'phone',
      href: contacts.phone ? `tel:${contacts.phone}` : '',
      label: 'Позвонить',
      fullLabel: contacts.phoneDisplay,
      external: false,
    },
  ];

  const containerStyles = {
    buttons: 'flex flex-wrap items-center justify-center gap-3',
    text: 'flex flex-col items-start gap-1',
  }[variant];

  const linkStyles = {
    buttons: `
      inline-flex min-h-12 items-center justify-center gap-2
      rounded-full border border-olive/60 px-5 py-3
      text-sm font-medium text-forest
      hover:border-forest hover:bg-forest hover:text-cream
    `,
    text: `
      inline-flex min-h-11 items-center gap-3
      text-sm text-forest/85 hover:text-forest
      hover:underline underline-offset-4
    `,
  }[variant];

  return (
    <div className={`${containerStyles} ${className}`}>
      {links
        .filter((link) => Boolean(link.href))
        .map((link) => (
          <a
            key={link.type}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            aria-label={
              variant === 'text'
                ? `${link.label}: ${link.fullLabel}`
                : link.label
            }
            className={`
              ${linkStyles}
              transition-colors duration-300
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-forest
            `}
          >
            <SocialIcon type={link.type} />

            <span>
              {variant === 'text'
                ? link.fullLabel
                : link.label}
            </span>
          </a>
        ))}
    </div>
  );
}
