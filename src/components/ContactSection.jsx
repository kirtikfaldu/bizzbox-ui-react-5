import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaUser, FaBuilding, FaMobileAlt, FaRegEnvelope } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <div className="p-4 p-lg-5 bg-white rounded-4 shadow-sm">
          <Row>
            {/* Left Side */}
            <Col lg={6} className="mb-4 mb-lg-0">
              <h2 className="fw-bold">
                Get in <span className="text-primary">Touch with Us</span>
              </h2>
              <p className="text-muted mt-2">
                We are here for you! How can we help you?
              </p>

              <div className="mt-4">
                {/* Email */}
                <div className="d-flex align-items-center mb-4">
                  <div className="icon-box me-3">
                    <FaEnvelope size={22} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Email</h6>
                    <p className="mb-0 text-muted">Logoispum@example.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="d-flex align-items-center mb-4">
                  <div className="icon-box me-3">
                    <FaPhone size={22} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Phone</h6>
                    <p className="mb-0 text-muted">+91 9055555781</p>
                  </div>
                </div>

                {/* Address */}
                <div className="d-flex align-items-center">
                  <div className="icon-box me-3">
                    <FaMapMarkerAlt size={22} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Address</h6>
                    <p className="mb-0 text-muted">
                      2118 Thornridge Cir. Syracuse, Connecticut 35624
                    </p>
                  </div>
                </div>
              </div>
            </Col>

            {/* Right Side Form */}
            <Col lg={6}>
              <div className="bg-dark text-white p-4 p-lg-5 rounded-4">
                <Row className="g-3">

                  <Col md={6}>
                    <div className="input-group rounded-pill bg-white p-2">
                      <span className="input-group-text bg-white border-0">
                        <FaUser />
                      </span>
                      <Form.Control
                        type="text"
                        placeholder="Your name"
                        className="border-0"
                      />
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className="input-group rounded-pill bg-white p-2">
                      <span className="input-group-text bg-white border-0">
                        <FaBuilding />
                      </span>
                      <Form.Control
                        type="text"
                        placeholder="Your Company"
                        className="border-0"
                      />
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className="input-group rounded-pill bg-white p-2">
                      <span className="input-group-text bg-white border-0">
                        <FaRegEnvelope />
                      </span>
                      <Form.Control
                        type="email"
                        placeholder="Your email"
                        className="border-0"
                      />
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className="input-group rounded-pill bg-white p-2">
                      <span className="input-group-text bg-white border-0">
                        <FaMobileAlt />
                      </span>
                      <Form.Control
                        type="text"
                        placeholder="Your mobile number"
                        className="border-0"
                      />
                    </div>
                  </Col>

                  {/* Message Box */}
                  <Col md={12}>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      placeholder="Enter message..."
                      className="rounded-3"
                    />
                  </Col>

                  {/* Button */}
                  <Col md={12} className="text-center mt-3">
                    <Button className="w-100 rounded-pill px-4 py-2" variant="info">
                      Send
                    </Button>
                  </Col>

                </Row>
              </div>
            </Col>

          </Row>
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;
