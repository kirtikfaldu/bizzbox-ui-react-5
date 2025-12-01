import React from "react";
import { Container, Row, Col, Breadcrumb } from "react-bootstrap";

import aboutImg1 from "../assets/images/about-img1.jpg";
import aboutImg2 from "../assets/images/about-img2.jpg";

const AboutUsHero = () => {
  return (
    <section className="section-padding py-5" style={{ background: "#FFF7E8" }}>
      <Container>
        {/* Top Heading Row */}
        <Row className="mb-5">
          <Col lg={6}>
            <h1 className="fw-bold">About Us</h1>

            <Breadcrumb className="mt-2">
              <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
              <Breadcrumb.Item active>About</Breadcrumb.Item>
            </Breadcrumb>
          </Col>

          <Col lg={6}>
            <p className="text-muted fs-5">
              Explore our journey and the values that define us. We’re dedicated
              to <span className="text-primary fw-semibold">empowering businesses</span>{" "}
              through strategic insight, innovation, and a commitment to
              excellence. Discover how our passion drives success for our
              clients.
            </p>
          </Col>
        </Row>

        {/* Images Row */}
        <Row className="g-4">
          <Col lg={6}>
            <div className="hero-img-box">
              <img
                src={aboutImg1}
                alt="About team 1"
                className="img-fluid rounded-4 w-100"
              />

              <h4 className="fw-bold mt-3">How We Achieve Excellence ?</h4>
            </div>
          </Col>

          <Col lg={6}>
            <div className="hero-img-box">
              <img
                src={aboutImg2}
                alt="About team 2"
                className="img-fluid rounded-4 w-100"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutUsHero;
