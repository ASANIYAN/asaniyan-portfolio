import { Link } from "react-router-dom";

export type PostListItem = {
  slug: string;
  title: string;
  excerpt?: string;
  publishedAt: string;
};

const formatMonth = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

const PostList = ({ posts }: { posts: PostListItem[] }) => (
  <ul className="posts">
    {posts.map(({ slug, title, excerpt, publishedAt }) => (
      <li key={slug}>
        <Link to={`/blog/${slug}`}>
          <strong>{title}</strong>
          <time dateTime={publishedAt}>{formatMonth(publishedAt)}</time>
          {excerpt && <span>{excerpt}</span>}
        </Link>
      </li>
    ))}
  </ul>
);

export default PostList;
