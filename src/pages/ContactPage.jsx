import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ContactSection01 from '../components/ContactFormSection.jsx';
import ContactSection02 from '../components/NewsletterSection.jsx';
import OriginalPageRuntime from '../components/OriginalPageRuntime.jsx';
export default function ContactPage() {
    return (<>
      <OriginalPageRuntime pageKey="contact"/>
      <Breadcrumb title="Contact"/>
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1227" data-elementor-id="1227" data-elementor-type="wp-page">
      <ContactSection01 />
      <ContactSection02 />
        </div>
        </div>
      </div>
    </>);
}
