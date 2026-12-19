import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import { usePageTitle } from "@/lib/usePageTitle";

const NotFound = () => {
  usePageTitle("Page not found");
  return (
    <main className="site">
      <SiteHeader />
      <section className="lost">
        <h1>This page isn't in either copy.</h1>
        <p>The link may be old, or the address may have a typo.</p>
        <Link className="button" to="/">
          Go to the homepage
        </Link>
      </section>
    </main>
  );
};

export default NotFound;
