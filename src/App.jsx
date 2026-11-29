import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import OffcanvasSidebar from './components/OffcanvasSidebar.jsx';
import SiteCursor from './components/SiteCursor.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import HomeTwoPage from './pages/HomeTwoPage.jsx';
import YachtsPage from './pages/YachtsPage.jsx';
import PopularDestinationsPage from './pages/PopularDestinationsPage.jsx';
import DestinationDetailsPage from './pages/DestinationDetailsPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import BlogDetailPage from './pages/BlogDetailPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
export default function App() {
    const location = useLocation();
    return (<div className="wrapper" key={location.pathname}>
      <Header />
      <OffcanvasSidebar />
      <SiteCursor />
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/home-two" element={<HomeTwoPage />}/>
        <Route path="/our-yachts" element={<YachtsPage />}/>
        <Route path="/popular-destinations" element={<PopularDestinationsPage />}/>
        <Route path="/destinations-details" element={<DestinationDetailsPage />}/>
        <Route path="/our-blog" element={<BlogPage />}/>
        <Route path="/blog/:slug" element={<BlogDetailPage />}/>
        <Route path="/contact" element={<ContactPage />}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
      <Footer />
      <ScrollToTop />
      <ChatWidget />
    </div>);
}
