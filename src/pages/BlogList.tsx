import { useQuery } from "@tanstack/react-query";
import Contact from "@/components/Contact";
import PostList from "@/components/PostList";
import SiteHeader from "@/components/SiteHeader";
import { fetchPosts } from "@/lib/sanity";
import { usePageTitle } from "@/lib/usePageTitle";

const BlogList = () => {
  usePageTitle("Writing");
  const { data: posts, isPending, isError } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  return (
    <main className="site">
      <SiteHeader />
      <section className="page-head">
        <h1>Writing</h1>
        <p>
          How I build things, what I got wrong along the way, and what I'd do
          again.
        </p>
        {isPending && <p className="message">Loading posts…</p>}
        {isError && (
          <p className="message" role="alert">
            The posts didn't load. Check your connection and refresh the page.
          </p>
        )}
        {posts?.length === 0 && (
          <p className="message">Nothing published yet.</p>
        )}
        {posts && posts.length > 0 && <PostList posts={posts} />}
      </section>
      <Contact />
    </main>
  );
};

export default BlogList;
