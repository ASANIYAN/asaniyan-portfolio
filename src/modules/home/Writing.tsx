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

// The homepage is for everyone, so these say it more simply than the post does.
const plainSummaries: Record<string, string> = {
  "designing-ligature-frontend-decisions-tradeoffs-lessons":
    "I mocked up the same word game five ways, then changed my mind about how the board should help you.",
  "every-client-request-is-just-a-claim":
    "The obvious fix for my sign-in page would have let strangers into other people's accounts.",
  "building-meridian-real-time-collaboration":
    "What I learned by building my own small version of Google Docs.",
};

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
  const latest = posts.slice(0, 3).map((post) => ({
    ...post,
    excerpt: plainSummaries[post.slug] ?? post.excerpt,
  }));

  return (
    <section className="section" id="writing">
      <h2>Writing</h2>
      <PostList posts={latest} />
      {posts.length > 3 && (
        <Link className="cv-link" to="/blog">
          Read all {posts.length} posts
        </Link>
      )}
    </section>
  );
};

export default Writing;
