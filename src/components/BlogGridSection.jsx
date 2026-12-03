import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogPostData.js";
function BlogCard({ post }) {
  return (
    <article className="tripzap-blog-grid-card single_blog_adn">
      <div className="tripzap-blog-grid-card__visual luxury-blog-thumb_adn">
        <Link
          className="tripzap-blog-grid-card__image"
          to={`/blog/${post.id}`}
          aria-label={post.title}
        >
          <img src={post.image} alt={post.title} loading="lazy" />
        </Link>
        <span className="tripzap-blog-grid-card__author">
          {post.author || "tripzap"}
        </span>
      </div>

      <div className="tripzap-blog-grid-card__content em-blog-content-area_adn">
        <div className="tripzap-blog-grid-card__category luxury-blog-meta-top">
          <span>{post.category || "Uncategorized"}</span>
        </div>
        <div className="tripzap-blog-grid-card__title blog-page-title_adn">
          <h2>
            <Link to={`/blog/${post.id}`}>{post.title}</Link>
          </h2>
          <p>
            {post.excerpt ||
              "Discover more stories and experiences from the world of yachting."}
          </p>
        </div>
        <div className="tripzap-blog-grid-card__readmore luxury-blog-readmore">
          <Link to={`/blog/${post.id}`} className="learn_btn">
            Read More <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
export default function BlogGridSection() {
  const posts = blogPosts.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef(null);
  // Three cards remain inside the viewport; the fourth replaces the first on slide.
  useEffect(() => {
    if (paused || posts.length <= 3) return undefined;
    const getMaxIndex = () => {
      if (window.matchMedia("(max-width: 480px)").matches)
        return Math.max(0, posts.length - 1);
      if (window.matchMedia("(max-width: 767px)").matches)
        return Math.max(0, posts.length - 2);
      return Math.max(0, posts.length - 3);
    };
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current >= getMaxIndex() ? 0 : current + 1));
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, posts.length]);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[activeIndex];
    if (!card) return;
    track.style.transform = `translate3d(-${card.offsetLeft - track.offsetLeft}px, 0, 0)`;
  }, [activeIndex]);
  if (!posts.length) return null;
  return (
    <section className="tripzap-blog-grid-section" aria-label="Blog articles">
      <div
        className="tripzap-blog-carousel blog_style_three"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setPaused(false);
        }}
      >
        <div className="tripzap-blog-carousel__track" ref={trackRef}>
          {posts.map((post) => (
            <BlogCard post={post} key={post.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
