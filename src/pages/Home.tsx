import Experience from "@/modules/landing/Experience";
import Footer from "@/modules/landing/Footer";
import Help from "@/modules/landing/Help";
import Hero from "@/modules/landing/Hero";
import Navbar from "@/modules/landing/Navbar";
import Talk from "@/modules/landing/Talk";
import Works from "@/modules/landing/Works";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);

  return (
    <main className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <Navbar />
      <Hero />

      {/* Curved Horizon: Dark Hero Underlay (#141414) -> Off-White Works (#f5f5f5) */}
      <div className="mono-curve-wrapper bg-[#141414] -mt-[1px]">
        <div className="mono-curve-top bg-[#f5f5f5]" />
      </div>

      <Works />

      {/* Curved Horizon: Off-White Works (#f5f5f5) -> White Help/About (#ffffff) */}
      <div className="mono-curve-wrapper bg-white -mt-[1px]">
        <div className="mono-curve-bottom bg-[#f5f5f5]" />
      </div>

      <Help />

      {/* Curved Horizon: White Help (#ffffff) -> Black Experience (#000000) */}
      <div className="mono-curve-wrapper bg-white -mb-[1px]">
        <div className="mono-curve-top bg-black" />
      </div>

      <Experience />
      <Talk />
      <Footer />
    </main>
  );
};

export default Home;
