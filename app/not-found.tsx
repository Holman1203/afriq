import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Page not found"
        title={
          <>
            This page has <span className="serif-it">moved on.</span>
          </>
        }
        lede="The page you're looking for doesn't exist. Try one of these instead."
      />
      <section>
        <div className="wrap section-pad">
          <div className="pill-row">
            <Link href="/" className="btn-dark">
              Back to home
            </Link>
            <Link href="/programmes" className="btn-soft">
              Programmes
            </Link>
            <Link href="/contact" className="btn-soft">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
