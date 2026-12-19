import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import PostList, { type PostListItem } from "@/components/PostList";

// Shown until the blog answers, or instead of it if it can't be reached.
const fallbackPosts: PostListItem[] = [
  {
    slug: "designing-ligature-frontend-decisions-tradeoffs-lessons",
    title: "Designing Ligature's Frontend: Decisions, Tradeoffs, and Lessons",
    excerpt:
      "From exploring five visual directions to reversing a key UX decision, this is the reasoning behind every major frontend decision.",
    publishedAt: "2026-07-20T08:07:16.924Z",
  },
  {
    slug: "every-client-request-is-just-a-claim",
    title: "Every Client Request Is Just a Claim",
    excerpt:
      "What building a real time multiplayer word game taught me about server authority, and a 409 that almost became a credential.",
    publishedAt: "2026-07-20T05:54:01.338Z",
  },
  {
    slug: "building-meridian-real-time-collaboration",
    title:
      "Building Meridian: Learning How Real-Time Collaboration Actually Works",
    excerpt:
      "What building a Google Docs-style collaborative editor from scratch taught me about CRDTs, Operational Transforms, and working directly with WebSockets instead of hiding behind abstractions.",
    publishedAt: "2026-07-03T09:00:00Z",
  },
];

const Writing = () => {
  const { data } = useQuery({
    queryKey: ["posts"],
    // Loaded on demand so the Sanity client stays out of the homepage bundle.
    queryFn: async () => {
      const { fetchPosts } = await import("@/lib/sanity");
      return fetchPosts();
    },
  });
  const posts = data?.length ? data : fallbackPosts;

  return (
    <section className="section" id="writing">
      <h2>I write down what I got wrong, too</h2>
      <PostList posts={posts.slice(0, 3)} />
      {posts.length > 3 && (
        <Link className="cv-link" to="/blog">
          Read all {posts.length} posts
        </Link>
      )}
    </section>
  );
};

export default Writing;
