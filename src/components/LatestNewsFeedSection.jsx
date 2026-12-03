import React from "react";
const FEATURED_POST = {
  category: "Boat Trip",
  title: "Top Gorgeous Yachts In The History Of The Boat Sailing",
  image: "/tripzap-assets/source/home-one/blog-thumb1-1.png",
};
const NEWS_POSTS = [
  {
    id: "explorer-yacht-itinerary",
    category: "Uncategorized",
    title: "Explorer yacht unveils exciting itinerary…",
    image: "/tripzap-assets/source/home-one/Blog_2.jpg",
  },
  {
    id: "shore-yacht",
    category: "Uncategorized",
    title: "Enjoy the view of the shore from a yacht…",
    image: "/tripzap-assets/source/home-one/Blog_1.jpg",
  },
  {
    id: "bahamas-charter-tax",
    category: "Uncategorized",
    title: "Bahamas announce new yacht charter tax…",
    image: "/tripzap-assets/source/home-one/Blog_4.jpg",
  },
  {
    id: "superyacht-charter-fleet",
    category: "Uncategorized",
    title: "Superyacht set to join the charter fleet…",
    image: "/tripzap-assets/source/home-one/Blog_3.jpg",
  },
];
function FeaturedNewsCard() {
  return (
    <article className="tripzap-news-featured">
      <a
        className="tripzap-news-featured__image"
        href="/blog/gorgeous-yachts-history"
        aria-label={FEATURED_POST.title}
      >
        <img
          src={FEATURED_POST.image}
          alt={FEATURED_POST.title}
          loading="lazy"
        />
      </a>
      <div className="tripzap-news-featured__overlay">
        <span className="tripzap-news-featured__category">
          {FEATURED_POST.category}
        </span>
        <h3>
          <a href="/blog/gorgeous-yachts-history">{FEATURED_POST.title}</a>
        </h3>
      </div>
    </article>
  );
}
function NewsCard({ post }) {
  return (
    <article className="tripzap-news-card">
      <a
        className="tripzap-news-card__image"
        href={`/blog/${post.id}`}
        aria-label={post.title}
      >
        <img src={post.image} alt={post.title} loading="lazy" />
      </a>
      <div className="tripzap-news-card__content">
        <span className="tripzap-news-card__category">{post.category}</span>
        <h3>
          <a href={`/blog/${post.id}`}>{post.title}</a>
        </h3>
      </div>
    </article>
  );
}
export default function LatestNewsFeedSection() {
  return (
    <section className="tripzap-latest-news">
      <div className="tripzap-latest-news__heading">
        <span className="tripzap-latest-news__eyebrow">Blogs &amp; News</span>
        <h2>Our Latest News Feed</h2>
      </div>

      <div className="tripzap-latest-news__layout">
        <FeaturedNewsCard />
        <div className="tripzap-latest-news__grid">
          {NEWS_POSTS.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
