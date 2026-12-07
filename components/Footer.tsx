import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <NewsletterForm />
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} MacroStudio.dev</span>
          <span>Designed &amp; built in-house — naturally.</span>
          <Link href="/blog">Notes</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
