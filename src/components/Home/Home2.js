import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { 
  FiTerminal, 
  FiCpu, 
  FiShield, 
  FiLayers, 
  FiCheckCircle, 
  FiCode, 
  FiBookOpen, 
  FiZap 
} from "react-icons/fi";

function Home2() {
  const learningGoals = [
    { text: "Deep Learning & Neural Networks", icon: <FiCpu className="text-info" /> },
    { text: "LLM Engineering & AI Agents", icon: <FiZap className="text-warning" /> },
    { text: "Scalable System Design & Security", icon: <FiShield className="text-success" /> }
  ];

  const focusAreas = [
    {
      icon: <FiCpu className="terminal-icon-green fs-3 mb-2" />,
      title: "AI & LLM Integration",
      desc: "Building AI-powered applications, prompt pipelines, and integrating modern machine learning models into practical web platforms.",
      tags: ["LLMs", "Deep Learning", "AI Agents", "Python"]
    },
    {
      icon: <FiShield className="terminal-icon-purple fs-3 mb-2" />,
      title: "Cybersecurity & Backend",
      desc: "Exploring system security, role-based access controls (RBAC), and engineering high-performance backend systems.",
      tags: ["System Design", "RBAC", "API Security", "PHP / Node.js"]
    },
    {
      icon: <FiLayers className="text-warning fs-3 mb-2" />,
      title: "SaaS & Open Source",
      desc: "Transforming real-world problems into full-stack SaaS tools and contributing to developer-centric open-source solutions.",
      tags: ["React", "Next.js", "Full-Stack", "Open-Source"]
    }
  ];

  return (
    <Container fluid className="home-about-section position-relative" id="about">
      <Container>
        {/* About Me Overview */}
        <Row className="align-items-center mb-5">
          <Col md={8} className="home-about-description">
            <div className="terminal-section-tag mb-3">
              <span className="terminal-prefix">~$</span>
              <span className="terminal-command">cat</span>
              <span className="terminal-path"> ~/about_me.md</span>
            </div>

            <h1 style={{ fontSize: "2.3em" }} className="fw-bold mb-4 text-white">
              DISCOVER <span className="purple">MY DEV ENGINE</span>
            </h1>

            <p className="home-about-body text-light mb-4" style={{ textAlign: "justify" }}>
              I am a <b className="purple">Software Engineer</b>, <b className="purple">AI Developer</b>, and <b className="purple">Cybersecurity Enthusiast</b> passionate about creating software that solves real-world problems.
              <br /><br />
              I believe the absolute best way to learn technology is by <b>building real-world projects</b> from the ground up.
            </p>

            {/* Dynamic Status / Interest Bullets */}
            <div className="d-flex flex-column gap-3 mb-4">
              <div className="terminal-bullet-item">
                <FiTerminal className="terminal-prefix fs-5" />
                <span>Working on <b>scalable backend systems & AI integrations</b>.</span>
              </div>
              <div className="terminal-bullet-item">
                <FiCode className="purple fs-5" />
                <span>Deep interest in <b>AI, Cybersecurity, SaaS, and Open-Source projects</b>.</span>
              </div>
              <div className="terminal-bullet-item">
                <FiBookOpen className="text-warning fs-5" />
                <span>Currently mastering <b>Deep Learning, LLM Engineering, and System Design</b>.</span>
              </div>
            </div>
          </Col>

          {/* GIF / Animated Developer Avatar Container */}
          <Col md={4} className="myAvtar text-center">
            <Tilt tiltMaxAngleX={12} tiltMaxAngleY={12} scale={1.02}>
              <div className="terminal-avatar-wrapper p-2">
                <div className="terminal-dots mb-2 text-start">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <img 
                  src="https://media.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif" 
                  className="img-fluid rounded-3" 
                  alt="Developer Animation" 
                  style={{ 
                    maxHeight: "270px",
                    mixBlendMode: "screen",
                    filter: "contrast(1.05) brightness(0.95)"
                  }}
                />
              </div>
            </Tilt>
          </Col>
        </Row>

        {/* Focus Areas Grid */}
        <Row className="mt-4 g-4">
          <Col xs={12}>
            <h3 className="text-light fw-bold mb-3 d-flex align-items-center gap-2">
              <FiZap className="terminal-prefix" /> Core Specializations
            </h3>
          </Col>

          {focusAreas.map((area, idx) => (
            <Col md={4} key={idx}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="h-100">
                <Card className="terminal-card h-100 p-3">
                  <Card.Body className="d-flex flex-column justify-content-between p-2">
                    <div>
                      {area.icon}
                      <Card.Title className="fw-bold mb-2 text-white">{area.title}</Card.Title>
                      <Card.Text className="small text-muted mb-3" style={{ textAlign: "left" }}>
                        {area.desc}
                      </Card.Text>
                    </div>
                    <div className="d-flex flex-wrap gap-1">
                      {area.tags.map((tag, i) => (
                        <Badge key={i} className="terminal-badge">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        {/* Current Learning Focus Banner */}
        <Row className="mt-5">
          <Col xs={12}>
            <div className="terminal-card p-4">
              <h5 className="fw-bold purple mb-3 d-flex align-items-center gap-2">
                <FiBookOpen /> Continuous Learning & R&D Stack
              </h5>
              <div className="d-flex flex-wrap gap-4">
                {learningGoals.map((goal, i) => (
                  <div key={i} className="d-flex align-items-center gap-2">
                    <FiCheckCircle className="terminal-prefix" />
                    <span className="small text-light">{goal.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;