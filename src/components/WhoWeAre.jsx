import React from "react";
import { Container, Row, Col, ProgressBar } from "react-bootstrap";

const WhoWeAre = () => {
  return (
    <section className="who-section py-5">
      <Container>
        <Row className="align-items-center">

          {/* LEFT TEXT */}
          <Col lg={6} className="mb-4 mb-lg-0">
            <h2 className="who-title">
              Consulting Digital Agency <br />
              <span className="highlight">specializing</span> in This Field
            </h2>

            <p className="who-desc">
              Our team brings a diverse set of skills to the table, honed through
              years of experience and a deep understanding of the industry.
            </p>
          </Col>

          {/* RIGHT SKILL BARS */}
          <Col lg={6}>
            {/* 1 */}
            <div className="skill-item">
              <span className="skill-label">Business development</span>
              <span className="skill-badge">75%</span>
              <ProgressBar now={75} className="skill-bar" />
            </div>

            {/* 2 */}
            <div className="skill-item mt-4">
              <span className="skill-label">Financial Consulting</span>
              <span className="skill-badge">80%</span>
              <ProgressBar now={80} className="skill-bar" />
            </div>

            {/* 3 */}
            <div className="skill-item mt-4">
              <span className="skill-label">Marketing & Branding</span>
              <span className="skill-badge">90%</span>
              <ProgressBar now={90} className="skill-bar" />
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default WhoWeAre;
