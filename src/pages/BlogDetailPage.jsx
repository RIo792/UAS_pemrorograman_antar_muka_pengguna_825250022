import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { blogPosts } from '../data/blogPostData.js';
import OriginalPageRuntime from '../components/OriginalPageRuntime.jsx';
function BlogSidebar({ currentPost, comments }) {
    const [search, setSearch] = React.useState('');
    const matches = blogPosts
        .filter((item) => item.id !== currentPost.id)
        .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
        .slice(0, 5);
    
    const calendarCells = [
        ...Array.from({ length: 6 }, () => null),
        ...Array.from({ length: 30 }, (_, index) => index + 1),
        ...Array.from({ length: 6 }, () => null),
    ];
    return (<aside className="tripzap-blog-sidebar tripzap-blog-detail-sidebar" aria-label="Blog sidebar">
      <section className="tripzap-blog-widget tripzap-blog-search-widget">
        <form className="tripzap-blog-search" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="tripzap-blog-detail-search">Search</label>
          <div className="tripzap-blog-search__row">
            <input id="tripzap-blog-detail-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search..."/>
            <button type="submit">Search</button>
          </div>
        </form>
      </section>

      <section className="tripzap-blog-widget">
        <h3>Recent Posts</h3>
        <ul className="tripzap-blog-recent">
          {matches.map((item) => (<li key={item.id}><Link to={`/blog/${item.id}`}>{item.title}</Link></li>))}
          {matches.length === 0 && <li>No posts found.</li>}
        </ul>
      </section>

      <section className="tripzap-blog-widget">
        <h3>Recent Comments</h3>
        {comments.length === 0 ? (<p className="tripzap-blog-widget-muted">No comments to show.</p>) : (<ul className="tripzap-blog-recent">
            {comments.slice(-3).reverse().map((item, index) => (<li key={`${item.name}-${index}`}><strong>{item.name}</strong>: {item.comment}</li>))}
          </ul>)}
      </section>

      <section className="tripzap-blog-widget tripzap-blog-calendar-widget">
        <h3>Calendar</h3>
        <div className="tripzap-blog-calendar" aria-label="November 2026 calendar">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (<span className="tripzap-blog-calendar__day-name" key={`${day}-${index}`}>{day}</span>))}
          {calendarCells.map((day, index) => (<span className={day === 25 ? 'is-today' : ''} key={`calendar-${index}`}>{day || ''}</span>))}
        </div>
        <p className="tripzap-blog-calendar__month">November 2026</p>
        <p className="tripzap-blog-calendar__previous">« Aug</p>
      </section>
    </aside>);
}
export default function BlogDetailPage() {
    const { slug } = useParams();
    const post = blogPosts.find((item) => item.id === slug);
    const [comments, setComments] = React.useState([]);
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [website, setWebsite] = React.useState('');
    const [comment, setComment] = React.useState('');
    const [saveDetails, setSaveDetails] = React.useState(false);
    if (!post)
        return <Navigate to="/our-blog" replace/>;
    function submitComment(event) {
        event.preventDefault();
        if (!name.trim() || !email.trim() || !comment.trim())
            return;
        setComments((current) => [...current, {
                name: name.trim(),
                email: email.trim(),
                website: website.trim(),
                comment: comment.trim(),
            }]);
        setName('');
        setEmail('');
        setWebsite('');
        setComment('');
        setSaveDetails(false);
    }
    return (<>
      <OriginalPageRuntime pageKey="blog"/>
      <main className="tripzap-blog-detail">
      <div className="tripzap-blog-detail__layout">
        <div className="tripzap-blog-detail__main">
          <Link className="tripzap-blog-article__back" to="/our-blog">← Back to Blogs &amp; News</Link>
          <article className="tripzap-blog-article">
            <img className="tripzap-blog-article__image" src={post.image} alt={post.title}/>
            <div className="tripzap-blog-article__content">
              <div className="tripzap-blog-article__meta">
                <span className="tripzap-blog-meta-icon" aria-hidden="true">▣</span>
                <span>{post.date || 'November 2026'}</span>
                <span className="tripzap-blog-meta-icon" aria-hidden="true">▰</span>
                <a href="#tripzap-blog-comments">{comments.length} Comments</a>
              </div>
              <p className="tripzap-blog-article__category">{post.category || 'Uncategorized'}</p>
              <h1>{post.title}</h1>
              <p className="tripzap-blog-article__lead">{post.excerpt}</p>
              <div className="tripzap-blog-article__body">
                {post.content
            ? post.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)
            : <>
                      <p>Discover the places, experiences, and inspiration behind this story. Whether you are planning your next trip or simply exploring ideas for life on the water, our blog brings together travel inspiration for yacht and boat lovers.</p>
                      <p>Keep exploring the TripZap blog for more stories and ideas for your next journey.</p>
                    </>}
              </div>
              <div className="tripzap-blog-article__categories">
                <strong>Categories:</strong><span>{post.category || 'Uncategorized'}</span>
              </div>
            </div>
          </article>

          <section className="tripzap-blog-comments" id="tripzap-blog-comments" aria-labelledby="tripzap-blog-reply-title">
            <h2 id="tripzap-blog-reply-title">Leave a Reply</h2>
            <p className="tripzap-blog-comments__note">Your email address will not be published. Required fields are marked *</p>
            <form onSubmit={submitComment}>
              <label htmlFor="tripzap-blog-comment">Comment *</label>
              <textarea id="tripzap-blog-comment" value={comment} onChange={(event) => setComment(event.target.value)} required rows={5}/>
              <div className="tripzap-blog-comments__fields">
                <label htmlFor="tripzap-blog-name">Name *
                  <input id="tripzap-blog-name" type="text" value={name} onChange={(event) => setName(event.target.value)} required/>
                </label>
                <label htmlFor="tripzap-blog-email">Email *
                  <input id="tripzap-blog-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required/>
                </label>
                <label htmlFor="tripzap-blog-website">Website
                  <input id="tripzap-blog-website" type="url" value={website} onChange={(event) => setWebsite(event.target.value)}/>
                </label>
              </div>
              <label className="tripzap-blog-comments__save">
                <input type="checkbox" checked={saveDetails} onChange={(event) => setSaveDetails(event.target.checked)}/>
                Save my name, email, and website in this browser for the next time I comment.
              </label>
              <button type="submit">Post Comment</button>
            </form>
            {comments.length > 0 && (<div className="tripzap-blog-comments__posted">
                <h3>Comments ({comments.length})</h3>
                {comments.map((item, index) => (<div className="tripzap-blog-comment" key={`${item.name}-${index}`}>
                    <strong>{item.name}</strong><p>{item.comment}</p>
                  </div>))}
              </div>)}
          </section>
        </div>

        <BlogSidebar currentPost={post} comments={comments}/>
      </div>
      </main>
    </>);
}
