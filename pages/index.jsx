import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>pages/ routing</h1>
      <nav>
        <Link href="/about">
          <a>about</a>
        </Link>
        <Link href="/posts/42">
          <a>post 42</a>
        </Link>
        <Link href="/docs">
          <a>docs (catch-all)</a>
        </Link>
        <Link href="/docs/api/v1">
          <a>docs/api/v1</a>
        </Link>
      </nav>
    </div>
  );
}