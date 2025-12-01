import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// 🔥 Correct Image Import
import user1 from "../assets/images/user1.jpg";

const TestimonialSection = () => {
  return (
    <section className="testimonial-section py-5">
      <Container>
        {/* Heading */}
        <div className="text-center mb-4">
          <h2 className="testimonial-title">
            What Our <span className="highlight">Client Says</span>
          </h2>
          <p className="testimonial-subtext">
            Our clients' success is our greatest achievement. Here's what they have to say
            about their experience with us.
          </p>
        </div>

        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="testimonial-card mx-auto">

              {/* Profile image */}
              <div className="text-center">
                <img
                  src={user1}
                  alt="client"
                  className="testimonial-img"
                />
              </div>

              {/* Quote & Text */}
              <p className="testimonial-text mt-3">
                <span className="quote-start">❝</span>
                The consulting team exceeded our expectations with their in-depth analysis
                and practical solutions. They took the time to understand our unique
                challenges, which made all the difference. Thanks to their guidance, we
                have a clearer path to achieving our goals.
                <span className="quote-end">❞</span>
              </p>

              {/* Stars */}
              <div className="testimonial-stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>

              {/* Name */}
              <h5 className="client-name">Georgette Strobel</h5>
              <p className="client-role">
                Chief Strategist at Elevate Branding Group
              </p>

              {/* Arrows */}
              <div className="d-flex justify-content-center mt-4 gap-3">
                <button className="arrow-btn dark">
                  <FaChevronLeft />
                </button>
                <button className="arrow-btn blue">
                  <FaChevronRight />
                </button>
              </div>

            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default TestimonialSection;
