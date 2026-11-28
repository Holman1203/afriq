import Link from "next/link";

export default function EmptyState({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: { label: string; href: string };
}) {
  return (
    <section>
      <div className="wrap section-pad">
        <div className="empty">
          <span className="empty__icon" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h16v14H4zM4 9h16M8 13h5" />
            </svg>
          </span>
          <h2 className="empty__title">{title}</h2>
          <p>{text}</p>
          {action && (
            <Link href={action.href} className="btn-dark">
              {action.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
