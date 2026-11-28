import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-sp flex min-h-[70vh] flex-col items-center justify-center pt-[var(--sp-header-h)] text-center">
      <p className="eyebrow text-champagne">404</p>
      <h1 className="display-lg mt-6">This page could not be found.</h1>
      <Link href="/" className="btn btn-primary mt-10">SANTPOL</Link>
    </div>
  );
}
