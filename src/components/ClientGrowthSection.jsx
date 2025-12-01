import React from "react";
import { Container, Row, Col } from "react-bootstrap";
// Images
import user1 from "../assets/images/user1.jpg";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.jpg";

const ClientGrowthSection = () => {
  return (
    <section className="client-growth-section py-5">
      <Container>
        <Row className="align-items-center">

          {/* LEFT SIDE */}
          <Col lg={6} className="position-relative mb-5 mb-lg-0">
            <div className="circle-bg"></div>

            {/* Card 1 */}
            <div className="client-card client-card-1">
              <img src={user1} alt="" className="client-img" />
              <div>
                <h6>Kathryn Murphy</h6>
                <p>Founder of Acme Corporation</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="client-card client-card-2">
              <img src={user2} alt="" className="client-img" />
              <div>
                <h6>Robert Fox</h6>
                <p>CEO of Echo Corporation</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="client-card client-card-3">
              <img src={user3} alt="" className="client-img" />
              <div>
                <h6>Jacob Jones</h6>
                <p>Founder of Delta Corporation</p>
              </div>
            </div>
          </Col>

          {/* RIGHT SIDE */}
          <Col lg={6}>
            <h2 className="main-title">
              Win <span className="highlight">more clients</span> in the long term
              business
            </h2>

            <p className="sub-text">
              Leverage our strategies to build lasting client relationships and ensure
              sustained business growth.
            </p>

            <ul className="points-list">
              <li>Build Trust and Loyalty with Proven Strategies</li>
              <li>Enhance Client Retention with Tailored Solutions</li>
              <li>Strengthen Relationships for Sustainable Growth</li>
              <li>Cultivate Long-Term Partnerships with Expert Guidance</li>
            </ul>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default ClientGrowthSection;
