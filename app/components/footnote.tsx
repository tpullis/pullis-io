import Link from "next/link";

interface FootnoteProps {
  text: string;
  linkText: string;
  href: string;
}

export default function Footnote({ text, linkText, href }: FootnoteProps) {
  return (
    <p className="footnote">
      {text} <Link href={href}>{linkText}</Link>
    </p>
  );
}
