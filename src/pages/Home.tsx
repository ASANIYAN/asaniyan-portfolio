import { useEffect } from "react";
import Contact from "@/components/Contact";
import { startSmoothScroll } from "@/lib/motion";
import { usePageTitle } from "@/lib/usePageTitle";
import Experience from "@/modules/home/Experience";
import Merge from "@/modules/home/Merge";
import Opening from "@/modules/home/Opening";
import Work from "@/modules/home/Work";
import Writing from "@/modules/home/Writing";

const Home = () => {
  usePageTitle();
  useEffect(() => startSmoothScroll(), []);

  return (
    <main className="site">
      <Opening />
      <Merge />
      <Work />
      <Experience />
      <Writing />
      <Contact />
    </main>
  );
};

export default Home;
