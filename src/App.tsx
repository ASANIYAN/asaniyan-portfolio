import "./App.css";
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

const BlogList = lazy(() => import("./pages/BlogList"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Studio = lazy(() => import("./pages/Studio"));

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/blog"
        element={
          <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
            <BlogList />
          </Suspense>
        }
      />
      <Route
        path="/blog/:slug"
        element={
          <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <BlogPost />
          </Suspense>
        }
      />
      <Route
        path="/studio/*"
        element={
          <Suspense fallback={null}>
            <Studio />
          </Suspense>
        }
      />
    </Routes>
  );
}

export default App;
