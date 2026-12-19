import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import {
  PortableText,
  type PortableTextComponents,
} from "@portabletext/react";
import CodeBlock from "@/components/CodeBlock";
import Contact from "@/components/Contact";
import SiteHeader from "@/components/SiteHeader";
import {
  postBySlugQuery,
  sanityClient,
  urlFor,
  type CodeBlock as SanityCodeBlock,
  type PostDetail,
} from "@/lib/sanity";
import { usePageTitle } from "@/lib/usePageTitle";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => (
      <img src={urlFor(value).width(1520).url()} alt={value.alt ?? ""} />
    ),
    code: ({ value }: { value: SanityCodeBlock }) => (
      <CodeBlock code={value.code} language={value.language} />
    ),
  },
  marks: {
    link: ({ children, value }) => <a href={value?.href}>{children}</a>,
  },
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();

  const {
    data: post,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["post", slug],
    queryFn: () =>
      sanityClient.fetch<PostDetail | null>(postBySlugQuery, { slug }),
    enabled: Boolean(slug),
  });
  usePageTitle(post?.title ?? "Writing");

  return (
    <main className="site">
      <SiteHeader />
      <article className="article">
        <Link to="/blog">All posts</Link>
        {isPending && <p className="message">Loading post…</p>}
        {isError && (
          <p className="message" role="alert">
            This post didn't load. Check your connection and refresh the page.
          </p>
        )}
        {post === null && (
          <p className="message">
            This post doesn't exist or hasn't been published yet.
          </p>
        )}
        {post && (
          <>
            <h1>{post.title}</h1>
            <p className="meta">
              <time dateTime={post.publishedAt}>
                {formatDate(post.publishedAt)}
              </time>
            </p>
            {post.coverImage && (
              <img
                className="cover"
                src={urlFor(post.coverImage).width(1520).url()}
                alt=""
              />
            )}
            <div className="prose">
              <PortableText
                value={post.body}
                components={portableTextComponents}
              />
            </div>
          </>
        )}
      </article>
      <Contact />
    </main>
  );
};

export default BlogPost;
