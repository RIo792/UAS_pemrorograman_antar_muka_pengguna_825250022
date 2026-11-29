import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import PopularDestinationsSection01 from '../components/PopularDestinationsSection.jsx';
import OriginalPageRuntime from '../components/OriginalPageRuntime.jsx';
export default function PopularDestinationsPage() {
    return (<>
      <OriginalPageRuntime pageKey="popular-destinations"/>
      <Breadcrumb title="Popular Destinations"/>
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1275" data-elementor-id="1275" data-elementor-type="wp-page">
      <PopularDestinationsSection01 />
        </div>
        </div>
      </div>
    </>);
}
