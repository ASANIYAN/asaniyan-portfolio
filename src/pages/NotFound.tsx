import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import { usePageTitle } from "@/lib/usePageTitle";

const NotFound = () => {
  usePageTitle("Page not found");
  return (
    <main className="site">
      <SiteHeader />
      <section className="lost">
        <h1>Page not found</h1>
        <p>The link may be old or mistyped.</p>
        <Link className="button" to="/">
          Go to the homepage
        </Link>
      </section>
    </main>
  );
};

export default NotFound;
