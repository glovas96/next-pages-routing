import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <div className="shell">
      <header className="top">
        <a href="/">routing lab</a>
      </header>
      <main>
        <Component {...pageProps} />
      </main>
    </div>
  );
}