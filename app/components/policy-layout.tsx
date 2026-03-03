import Link from "next/link";

interface PolicyLayoutProps {
  title: string;
  subtitle?: string;
  lastUpdated?: string;
  children: React.ReactNode;
}

export default function PolicyLayout({
  title,
  subtitle,
  lastUpdated,
  children,
}: PolicyLayoutProps) {
  return (
    <div className="policy-page">
      <header className="policy-header">
        <h1>{title}</h1>
        {subtitle && <p className="policy-subtitle">{subtitle}</p>}
        {lastUpdated && (
          <p className="policy-date">Last updated: {lastUpdated}</p>
        )}
      </header>

      <main className="policy-body">{children}</main>

      <footer className="policy-footer">
        <Link href="/">← Back to Home</Link>
      </footer>
    </div>
  );
}
