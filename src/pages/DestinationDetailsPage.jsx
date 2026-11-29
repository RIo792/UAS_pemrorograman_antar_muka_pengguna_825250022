import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import DestinationDetailsSection01 from '../components/DestinationBookingSection.jsx';
import OriginalPageRuntime from '../components/OriginalPageRuntime.jsx';
export default function DestinationDetailsPage() {
    return (<>
      <OriginalPageRuntime pageKey="destination-details"/>
      <Breadcrumb title="Destinations Details"/>
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1283" data-elementor-id="1283" data-elementor-type="wp-page">
      <DestinationDetailsSection01 />
        </div>
        </div>
      </div>
    </>);
}
