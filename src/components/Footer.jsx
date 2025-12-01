import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import blog11 from "../assets/images/blog11.jpg";
import blog12 from "../assets/images/blog12.jpg";
import blog13 from "../assets/images/blog13.jpg";
import blog14 from "../assets/images/blog14.jpg";
import blog15 from "../assets/images/blog15.jpg";
import blog16 from "../assets/images/blog16.jpg";

const Footer = () => {
  return (
    <footer style={{ background: "#1E1E1E", color: "#ccc" }}>
      <Container className="pt-5 pb-4">

        <Row className="mb-4">
          {/* LEFT CONTENT */}
          <Col md={5} className="mb-4">
            <div className="d-flex align-items-center mb-3">
              <img
                src="/logo192.png"
                alt="BizBox"
                style={{ width: "34px", height: "34px" }}
              />
              <h4 className="text-white ms-2 mb-0 fw-bold">BizBox</h4>
            </div>

            <p className="text-white" style={{ maxWidth: "400px" }}>
              Our team of experts delivers customized strategies and actionable
              solutions to help your business overcome challenges, optimize
              operations, and achieve long-term growth.
            </p>

            <div className="d-flex gap-3 mt-3">
              <FaFacebookF className="footer-icon" />
              <FaLinkedinIn className="footer-icon" />
              <FaWhatsapp className="footer-icon" />
              <FaYoutube className="footer-icon" />
            </div>
          </Col>

          {/* Company Links */}
          <Col md={2} className="mb-4">
            <h6 className="text-white fw-bold mb-3">Company</h6>
            <ul className="list-unstyled footer-links">
              <li>Our Team</li>
              <li>About Us</li>
              <li>Mission & Vision</li>
              <li>Blogs</li>
              <li>Plan & Pricing</li>
            </ul>
          </Col>

          {/* Services Links */}
          <Col md={2} className="mb-4">
            <h6 className="text-white fw-bold mb-3">Services</h6>
            <ul className="list-unstyled footer-links">
              <li>Our Team</li>
              <li>Advertising</li>
              <li>Mission & Vision</li>
              <li>Careers</li>
              <li>Press & Media</li>
            </ul>
          </Col>

          {/* Blog Thumbnails */}
          <Col md={3}>
            <h6 className="text-white fw-bold mb-3">Blogs</h6>
            <div className="d-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
              <img src={blog11} className="blog-img" alt="blog" />
              <img src={blog12} className="blog-img" alt="blog" />
              <img src={blog13} className="blog-img" alt="blog" />
              <img src={blog14} className="blog-img" alt="blog" />
              <img src={blog15} className="blog-img" alt="blog" />
              <img src={blog16} className="blog-img" alt="blog" />
            </div>
          </Col>
        </Row>

        <hr className="border-secondary" />

        {/* Bottom Bar */}
        <Row className="pt-2 pb-1 text-white">
          <Col md={6}>
            Copyright©2024. All Right served
          </Col>

          <Col
            md={6}
            className="d-flex justify-content-md-end gap-4 mt-2 mt-md-0"
          >
            <span>Terms of services</span>
            <span>Privacy Policy</span>
            <span>Cookies</span>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
