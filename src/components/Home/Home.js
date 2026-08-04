import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FiTerminal, 
  FiCode, 
  FiArrowRight, 
  FiGithub, 
  FiLinkedin, 
  FiTwitter 
} from "react-icons/fi";
import homeLogo from "../../assets/images/home-main.svg";
import Particle from "../common/Particle";
import Home2 from "./Home2";
import Type from "./Type";
import "../../styles/style.css";
import "../../styles/home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <section>
      <Container fluid className="home-section position-relative overflow-hidden" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            {/* Left Hero Section */}
            <Col md={7} className="home-header">
              
              {/* Dev Terminal Badge */}
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-3 d-inline-flex align-items-center gap-2 terminal-status-badge"
              >
                <span className="spinner-grow spinner-grow-sm text-success" role="status" style={{ width: "8px", height: "8px" }} />
                <span className="terminal-prefix">~$</span>
                <span className="terminal-path">DevSandBox</span>
                <span className="badge-status-glow">ACTIVE</span>
              </motion.div>

              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I am <strong className="main-name"> Mohd Hamka</strong>
              </h1>

              {/* Terminal Typewriter Box */}
              <div className="typewriter-container my-4">
                <div className="terminal-dots mb-2">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                  <span className="terminal-file-title ms-2">whoami.sh</span>
                </div>
                <Type />
              </div>

              {/* CTA Buttons Wrapper */}
              <div 
                className="d-flex flex-wrap gap-3 mt-4 cta-btn-container"
                style={{ zIndex: 9999, position: "relative", pointerEvents: "auto" }}
              >
                {/* Explore Projects Button */}
                <Button 
                  onClick={() => navigate("/project")}
                  className="terminal-btn-primary d-flex align-items-center gap-2 px-4 py-2"
                >
                  <FiTerminal className="btn-icon" /> Explore Sandbox <FiArrowRight />
                </Button>

                {/* Inspect Code Button */}
                <a 
                  href="https://github.com/mhdhamka" 
                  target="_blank" 
                  rel="noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <Button 
                    className="terminal-btn-secondary d-flex align-items-center gap-2 px-4 py-2"
                  >
                    <FiCode className="btn-icon" /> Inspect GitHub
                  </Button>
                </a>
              </div>
            </Col>

            {/* Right Graphic/Illustration Window */}
            <Col md={5} style={{ paddingBottom: 20 }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="position-relative text-center"
              >
                <div className="hero-graphic-card">
                  <div className="terminal-card-header d-flex align-items-center justify-content-between px-3 py-2">
                    <div className="terminal-dots">
                      <span className="dot red"></span>
                      <span className="dot yellow"></span>
                      <span className="dot green"></span>
                    </div>
                    <span className="terminal-file-title">sandbox_runtime.env</span>
                  </div>
                  <img
                    src={homeLogo}
                    alt="DevSandBox Hero Visual"
                    className="img-fluid p-3"
                    style={{ 
                      maxHeight: "420px", 
                      mixBlendMode: "screen", 
                      filter: "brightness(0.95) contrast(1.1) drop-shadow(0 0 25px rgba(0, 255, 102, 0.15))" 
                    }}
                  />
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </Container>

      {/* Modernized About Section */}
      <Home2 />

      {/* Social Connection Section */}
      <Container>
        <Row style={{ paddingTop: "50px", paddingBottom: "80px" }}>
          <Col md={12} className="home-about-social text-center">
            <div className="terminal-section-tag mb-3">
              <span className="terminal-prefix">~$</span>
              <span className="terminal-command">netstat</span>
              <span className="terminal-path"> --connect</span>
            </div>
            <h1 className="fw-bold text-white">CONNECT WITH ME</h1>
            <p className="terminal-subtext">
              Open for collaboration, software architecture discussions, or code reviews.
            </p>
            <ul className="home-about-social-links d-flex justify-content-center gap-3 p-0 mt-4">
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/mdhamka/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-box"
                  aria-label="LinkedIn Profile"
                >
                  <FiLinkedin />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://github.com/mhdhamka"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-box"
                  aria-label="GitHub Profile"
                >
                  <FiGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://x.com/mdhamka_"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-box"
                  aria-label="Twitter Profile"
                >
                  <FiTwitter />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;