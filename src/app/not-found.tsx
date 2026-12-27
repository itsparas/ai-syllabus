import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page" id="content">
      <header className="page-head">
        <h1>Page not found</h1>
        <p className="lead">That page does not exist, or the module has not been written yet.</p>
        <p style={{ marginTop: 24 }}>
          <Link href="/" className="button">
            Back to all modules
          </Link>
        </p>
      </header>
    </main>
  );
}
