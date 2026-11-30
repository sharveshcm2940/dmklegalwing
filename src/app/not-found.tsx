import Link from "next/link";

// Unmatched addresses render outside the site layout, so this page carries its own
// compact masthead in the house style.
export default function NotFound() {
  return (
    <main className="nf">
      <div className="nf__flag" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="nf__inner">
        <Link href="/" className="nf__brand">
          <img src="/images/logo.png" alt="" width={56} height={52} />
          <span>
            <strong>DMK Legal Wing</strong>
            <em lang="ta">திமுக சட்டத்துறை</em>
          </span>
        </Link>
        <p className="nf__code" aria-hidden="true">
          404
        </p>
        <h1>The page you were looking for is not here.</h1>
        <p lang="ta" className="nf__ta">
          நீங்கள் தேடிய பக்கம் இங்கு இல்லை.
        </p>
        <nav aria-label="Continue to" className="nf__links">
          <Link href="/">Home · முகப்பு</Link>
          <Link href="/news">News & Updates</Link>
          <Link href="/district-organisers">District Organisers</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </main>
  );
}
