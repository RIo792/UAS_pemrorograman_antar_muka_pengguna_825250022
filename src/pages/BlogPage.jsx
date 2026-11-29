import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import BlogGridSection from '../components/BlogGridSection.jsx';
import BlogSection02 from '../components/BlogPostsSection.jsx';
import OriginalPageRuntime from '../components/OriginalPageRuntime.jsx';
export default function BlogPage() {
    return (<>
      <OriginalPageRuntime pageKey="blog"/>
      <Breadcrumb title="Our Blog"/>
      <BlogGridSection />
      <BlogSection02 />
    </>);
}
