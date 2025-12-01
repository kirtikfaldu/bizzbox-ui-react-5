import React from "react";
import { Container, Row, Col } from "react-bootstrap";

// Partner Logos
import zapier from "../assets/images/partners/zapier.png";
import gusto from "../assets/images/partners/gusto.png";
import gitlab from "../assets/images/partners/gitlab.png";
import shopify from "../assets/images/partners/shopify.png";
import asana from "../assets/images/partners/asana.png";
import hotjar from "../assets/images/partners/hotjar.png";


const PartnersSection = () => {
  const logos = [
    zapier,
    gusto,
    gitlab,
    shopify,
    asana,
    hotjar,
  ];

  return (
    <section className="py-5 bg-white partners-section">
      <Container className="text-center">
        
        {/* Title Badge */}
        <div className="partners-badge mb-2">Our Partners</div>

        {/* Subtitle */}
        <p className="text-muted partner-subtitle">
          Trusted by <span className="highlight">200+</span> Leading Companies Worldwide
        </p>

        {/* Logos Row */}
        <Row className="justify-content-center mt-4">
          {logos.map((logo, index) => (
         <Col xs={6} sm={4} md={3} lg={2}>

              <img src={logo} alt="partner" className="partner-logo" />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default PartnersSection;
