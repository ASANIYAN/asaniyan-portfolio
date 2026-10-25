import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import {
  PortableText,
  type PortableTextComponents,
} from "@portabletext/react";
import Navbar from "@/modules/landing/Navbar";
import Footer from "@/modules/landing/Footer";
import CodeBlock from "@/components/CodeBlock";
import {
  postBySlugQuery,
  sanityClient,
  urlFor,
  type CodeBlock as SanityCodeBlock,
  type PostDetail,
} from "@/lib/sanity";
import { ArrowLeft } from "lucide-react";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => (
      <img
        src={urlFor(value).width(1200).url()}
        alt={value.alt ?? ""}
        className="w-full my-8 rounded-[10px]"
      />
    ),
    code: ({ value }: { value: SanityCodeBlock }) => (
      <CodeBlock code={value.code} language={value.language} />
    ),
  },
  block: {
    h2: ({ children }) => (
      <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-1px] leading-[1.2] mt-12 mb-4 text-black">
        {children}
      </h2>
    ),
    blockquote: ({ children }) => (
      <blockquote className="rounded-[10px] bg-[#f5f5f5] border-l-4 border-black p-6 my-8 text-black/75 italic font-medium">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="my-5 text-[16px] md:text-[17px] leading-[1.7] text-black/85">
        {children}
      </p>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-black underline underline-offset-4 hover:text-black/70 transition-colors"
      >
        {children}
      </a>
    ),
  },
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading } = useQuery({
    queryKey: ["post", slug],
    queryFn: () =>
      sanityClient.fetch<PostDetail | null>(postBySlugQuery, { slug }),
    enabled: Boolean(slug),
  });

  return (
    <main className="min-h-screen bg-white text-black flex flex-col justify-between">
      <div>
        <Navbar />

        <section className="w-full max-w-[820px] mx-auto pt-12 md:pt-20 pb-24 px-4 md:px-[30px]">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f5] hover:bg-black hover:text-white px-4 py-2 text-xs font-semibold tracking-[-0.3px] text-black transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>(Back to musings)</span>
          </Link>

          {isLoading && (
            <p className="mono-meta text-black/50 mt-12">(Loading...)</p>
          )}

          {!isLoading && !post && (
            <div className="mt-12 rounded-[12px] bg-[#f5f5f5] p-10">
              <p className="text-[18px] font-semibold tracking-[-0.4px] text-black">
                This post doesn't exist or hasn't been published yet.
              </p>
            </div>
          )}

          {post && (
            <article className="mt-8">
              <p className="mono-meta text-black/50">
                ({formatDate(post.publishedAt)})
              </p>
              <h1 className="mono-section-xl text-[36px] sm:text-[48px] md:text-[60px] text-black mt-3 mb-8">
                {post.title}
              </h1>

              {post.coverImage && (
                <img
                  src={urlFor(post.coverImage).width(1200).url()}
                  alt=""
                  className="w-full mb-10 rounded-[12px]"
                />
              )}

              <div>
                <PortableText
                  value={post.body}
                  components={portableTextComponents}
                />
              </div>

              {post.tags && post.tags.length > 0 && (
                <ul className="flex flex-wrap gap-2 mt-14 pt-6 border-t border-black/10">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-[#f5f5f5] px-3.5 py-1.5 mono-meta text-xs text-black/70"
                    >
                      ({tag})
                    </li>
                  ))}
                </ul>
              )}
            </article>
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

export default BlogPost;
