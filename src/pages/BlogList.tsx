import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Navbar from "@/modules/landing/Navbar";
import Footer from "@/modules/landing/Footer";
import {
  postsQuery,
  sanityClient,
  urlFor,
  type PostSummary,
} from "@/lib/sanity";
import { ArrowUpRight } from "lucide-react";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const BlogList = () => {
  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: () => sanityClient.fetch<PostSummary[]>(postsQuery),
  });

  return (
    <main className="min-h-screen bg-white text-black flex flex-col justify-between">
      <div>
        <Navbar />

        <section className="w-full max-w-[1400px] mx-auto pt-14 md:pt-24 pb-24 px-4 md:px-[30px]">
          {/* Mōno™ Blog Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-10 mb-14">
            <div>
              <p className="mono-meta text-black/60 mb-3">(Blog / Musings)</p>
              <h1 className="mono-hero-title text-[56px] sm:text-[84px] md:text-[120px] text-black">
                Musings.
              </h1>
            </div>
            <p className="text-[16px] md:text-[18px] font-medium tracking-[-0.4px] text-black/65 max-w-[380px]">
              Notes on frontend architecture, distributed backend state, and
              software craftsmanship.
            </p>
          </div>

          {isLoading && (
            <div className="py-20 text-center">
              <p className="mono-meta text-black/50">(Loading articles...)</p>
            </div>
          )}

          {!isLoading && (!posts || posts.length === 0) && (
            <div className="rounded-[12px] bg-[#f5f5f5] p-12 text-center">
              <p className="mono-meta text-black/50 mb-2">(00)</p>
              <p className="text-[18px] font-semibold tracking-[-0.5px] text-black">
                Nothing published yet — check back soon.
              </p>
            </div>
          )}

          {/* Mōno™ Blog Grid */}
          {posts && posts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {posts.map((post, index) => (
                <Link
                  key={post._id}
                  to={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between rounded-[12px] bg-gradient-to-b from-white to-[#f5f5f5] p-5 sm:p-6 border border-black/[0.06] transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
                >
                  <div>
                    {/* Cover Image Container with Glass Top-Right Badge */}
                    <div className="relative aspect-[1.45] w-full overflow-hidden rounded-[8px] bg-[#141414]">
                      {post.coverImage ? (
                        <img
                          src={urlFor(post.coverImage)
                            .width(800)
                            .height(550)
                            .url()}
                          alt={post.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-[#1c1c1f] to-[#0f0f12] text-white/30 mono-meta">
                          ({String(index + 1).padStart(2, "0")})
                        </div>
                      )}

                      {/* Mōno™ Glass Arrow Badge */}
                      <div className="absolute top-3 right-3 flex h-[40px] w-[50px] items-center justify-center rounded-full bg-black/25 backdrop-blur-[20px] text-white transition-transform duration-300 group-hover:scale-105 group-hover:bg-black">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Text Wrapper */}
                    <div className="mt-6 space-y-2.5 px-1">
                      <p className="text-[14px] font-semibold tracking-[-0.4px] text-black/50">
                        {formatDate(post.publishedAt)}
                      </p>
                      <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.8px] leading-[1.25] text-black max-w-[90%] group-hover:text-black/75 transition-colors">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="text-[15px] text-black/65 leading-[1.5] line-clamp-2 pt-1">
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                  </div>

                  {post.tags && post.tags.length > 0 && (
                    <ul className="mt-6 pt-4 border-t border-black/10 flex flex-wrap gap-2 px-1">
                      {post.tags.map((tag) => (
                        <li
                          key={tag}
                          className="mono-meta text-xs text-black/55"
                        >
                          ({tag})
                        </li>
                      ))}
                    </ul>
                  )}
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>

      <div>
        <div className="mono-curve-wrapper bg-white -mb-[1px]">
          <div className="mono-curve-top bg-black" />
        </div>
        <Footer />
      </div>
    </main>
  );
};

export default BlogList;
