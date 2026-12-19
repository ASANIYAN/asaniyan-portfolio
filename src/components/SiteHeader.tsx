import { Link, useLocation } from "react-router-dom";

const SiteHeader = () => {
  const { pathname } = useLocation();
  return (
    <header className="site-nav">
      <Link className="name" to="/">
        Ayomide Asaniyan
      </Link>
      <nav aria-label="Main">
        <Link to="/#work">Work</Link>
        <Link to={pathname === "/" ? "/#writing" : "/blog"}>Writing</Link>
        <Link to={{ hash: "contact" }}>Contact</Link>
      </nav>
    </header>
  );
};

export default SiteHeader;
