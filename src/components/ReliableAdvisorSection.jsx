import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const ReliableAdvisorSection = () => {
  const stats = [
    {
      number: "50+",
      label: "Experience",
      title: "Our Experience Proves It All",
      desc: "Our track record of success speaks volumes about our expertise and dedication.",
    },
    {
      number: "325+",
      label: "Projects",
      title: "We Have Carried Out Various Kinds of Projects",
      desc: "We've successfully completed a diverse range of projects, showcasing our versatility and expertise.",
    },
    {
      number: "98%",
      label: "Satisfied Clients",
      title: "We Give The Best For Our Clients",
      desc: "Count on us for trusted, expert financial advice tailored to your unique needs.",
    },
  ];

  return (
    <section className="advisor-section py-5">
      <Container>
        <Row className="align-items-center">
          {/* LEFT TEXT */}
          <Col lg={5}>
            <h2 className="advisor-title">
              The <span className="highlight">Most Reliable</span> Financial
              Advisor Around
            </h2>
            <p className="advisor-desc">
              Count on us for trusted, expert financial advice tailored to your
              unique needs.
            </p>
          </Col>

          {/* RIGHT SIDE STATS */}
          <Col lg={7}>
            {stats.map((item, index) => (
              <Row className="align-items-center mb-4" key={index}>
                {/* Number Box */}
                <Col sm={4} className="mb-3 mb-sm-0">
                  <div className="number-box text-center">
                    <h3 className="num">{item.number}</h3>
                    <p className="num-label">{item.label}</p>
                  </div>
                </Col>

                {/* Text */}
                <Col sm={8}>
                  <h5 className="stat-title">{item.title}</h5>
                  <p className="stat-desc">{item.desc}</p>
                </Col>
              </Row>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ReliableAdvisorSection;
