import React from "react";
import { Container, Row, Col } from "react-bootstrap";

// Images
import t1 from "../assets/images/team1.jpg";
import t2 from "../assets/images/team2.jpg";
import t3 from "../assets/images/team3.jpg";
import t4 from "../assets/images/team4.jpg";
import t5 from "../assets/images/team5.jpg";
import t6 from "../assets/images/team6.jpg";
import t7 from "../assets/images/team7.jpg";

const TeamSection = () => {
  const team = [
    { img: t1, name: "Bessie Cooper", role: "Marketing Manager" },
    { img: t2, name: "Jacob Jones", role: "Lead Consultant" },
    { img: t3, name: "Denny Robertson", role: "Account Executive" },
    { img: t4, name: "Marvin McKinney", role: "Personal assistant" },
    { img: t5, name: "Jane Cooper", role: "Customer support" },
    { img: t6, name: "Cameron Roy", role: "Graphic Designer" },
    { img: t7, name: "Jenny Wilson", role: "Group Manager" },
  ];

  return (
    <section className="team-section py-5">
      <Container>
        <h2 className="text-center mb-2 team-title">
          Meet Our <span className="highlight">Team Members</span>
        </h2>
        <p className="text-center team-subtitle mb-5">
          Our expert team delivers tailored solutions with unmatched expertise and dedication
        </p>

        <Row className="justify-content-center text-center">
          {team.map((member, idx) => (
            <Col key={idx} md={4} lg={3} className="mb-5">
              <img src={member.img} alt="" className="team-img mb-3" />
              <h6 className="team-name">{member.name}</h6>
              <p className="team-role">{member.role}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default TeamSection;
