import React from 'react';
import HomeOneSection01 from '../components/HeroSection.jsx';
import HomeOneSection02 from '../components/BookingSearchSection.jsx';
import HomeOneSection03 from '../components/AboutSection.jsx';
import HomeOneSection04 from '../components/WelcomeBannerSection.jsx';
import HomeOneSection05 from '../components/FeaturedFleetSection.jsx';
import HomeOneSection06 from '../components/ServicesSection.jsx';
import HomeOneSection07 from '../components/DestinationsSection.jsx';
import HomeOneSection08 from '../components/VideoIntroSection.jsx';
import HomeOneSection09 from '../components/CompanyStatsSection.jsx';
import HomeOneSection10 from '../components/ServiceFeaturesSection.jsx';
import HomeOneSection11 from '../components/TestimonialsSection.jsx';
import HomeOneSection12 from '../components/TeamSection.jsx';
import HomeOneSection13 from '../components/GallerySection.jsx';
import HomeOneSection14 from '../components/CharterCallToActionSection.jsx';
import OriginalPageRuntime from '../components/OriginalPageRuntime.jsx';
export default function HomePage() {
    return (<>
      <OriginalPageRuntime pageKey="home-one"/>
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-20" data-elementor-id="20" data-elementor-type="wp-page">
      <HomeOneSection01 />
      <HomeOneSection02 />
      <HomeOneSection03 />
      <HomeOneSection04 />
      <HomeOneSection05 />
      <HomeOneSection06 />
      <HomeOneSection07 />
      <HomeOneSection08 />
      <HomeOneSection09 />
      <HomeOneSection10 />
      <HomeOneSection11 />
      <HomeOneSection12 />
      <HomeOneSection13 />
      <HomeOneSection14 />
        </div>
        </div>
      </div>
    </>);
}
