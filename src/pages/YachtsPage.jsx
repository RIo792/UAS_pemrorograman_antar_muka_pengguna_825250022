import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import YachtsSection01 from '../components/YachtListingSection.jsx';
import OriginalPageRuntime from '../components/OriginalPageRuntime.jsx';
export default function YachtsPage() {
    return (<>
      <OriginalPageRuntime pageKey="yachts"/>
      <Breadcrumb title="Our Yachts"/>
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1198" data-elementor-id="1198" data-elementor-type="wp-page">
      <YachtsSection01 />
        </div>
        </div>
      </div>
    </>);
}
