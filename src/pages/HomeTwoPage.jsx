import React from 'react';
import HomeTwoSection01 from '../components/HomeTwoHeroSection.jsx';
import HomeTwoSection02 from '../components/HomeTwoAboutSection.jsx';
import HomeTwoSection03 from '../components/ActivityBookingSection.jsx';
import HomeTwoSection04 from '../components/HomeTwoDestinationsSection.jsx';
import HomeTwoSection05 from '../components/HomeTwoTestimonialsSection.jsx';
import HomeTwoSection06 from '../components/WhyChooseUsSection.jsx';
import HomeTwoSection07 from '../components/HomeTwoFeaturedYachtsSection.jsx';
import HomeTwoSection08 from '../components/YachtGallerySection.jsx';
import HomeTwoSection09 from '../components/HomeTwoTeamSection.jsx';
import HomeTwoSection10 from '../components/PricingPlansSection.jsx';
import HomeTwoSection11 from '../components/LatestBlogSection.jsx';
import OriginalPageRuntime from '../components/OriginalPageRuntime.jsx';
export default function HomeTwoPage() {
    return (<>
      <OriginalPageRuntime pageKey="home-two"/>
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-713" data-elementor-id="713" data-elementor-type="wp-page">
      <HomeTwoSection01 />
      <HomeTwoSection02 />
      <HomeTwoSection03 />
      <HomeTwoSection04 />
      <HomeTwoSection05 />
      <HomeTwoSection06 />
      <HomeTwoSection07 />
      <HomeTwoSection08 />
      <HomeTwoSection09 />
      <HomeTwoSection10 />
      <HomeTwoSection11 />
        </div>
        </div>
      </div>
    </>);
}
