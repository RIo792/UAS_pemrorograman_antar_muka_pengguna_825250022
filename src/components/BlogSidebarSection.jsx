import React from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogPostData.js";
function BlogSidebar() {
  const [search, setSearch] = React.useState("");
  const matches = blogPosts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <aside className="tripzap-blog-sidebar">
      <div className="tripzap-blog-widget">
        <h3>Search</h3>
        <form
          className="tripzap-blog-search"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            aria-label="Search blog posts"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search..."
          />
          <button type="submit">Search</button>
        </form>
      </div>
      <div className="tripzap-blog-widget">
        <h3>Recent Posts</h3>
        <ul className="tripzap-blog-recent">
          {matches.slice(0, 5).map((post) => (
            <li key={post.id}>
              <Link to={`/blog/${post.id}`}>{post.title}</Link>
            </li>
          ))}
          {matches.length === 0 && <li>No posts found.</li>}
        </ul>
      </div>
    </aside>
  );
}
export default function BlogSection01() {
  return (
    <section className="tripzap-blog-page">
      <div className="tripzap-blog-layout">
        <div className="tripzap-blog-list">
          {blogPosts.map((post) => (
            <article className="tripzap-blog-entry" key={post.id}>
              <Link
                className="tripzap-blog-entry__image"
                to={`/blog/${post.id}`}
              >
                <img src={post.image} alt={post.title} loading="lazy" />
              </Link>
              <div className="tripzap-blog-entry__body">
                <div className="tripzap-blog-meta">
                  <span>{post.author}</span>
                  <span>{post.category}</span>
                </div>
                <h2>
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
                <Link className="tripzap-blog-readmore" to={`/blog/${post.id}`}>
                  Read More <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <BlogSidebar />
      </div>
    </section>
  );
}
