import React, { useState } from "react";
import { Container, Row, Col, Nav } from "react-bootstrap";
import { motion } from "framer-motion";
import Particle from "../common/Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import Toolstack from "./Toolstack";
import EngineStats from "./EngineStats";
import "../../styles/about.css";

function About() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <>
      <Particle />
      <Container fluid className="about-section text-light position-relative">
        <Container>
          {/* SECTION 1: HERO & DEV ENGINE STATS */}
          <Row style={{ justifyContent: "center", padding: "10px" }}>
            {/* Left: Bio & Terminal Intro */}
            <Col
              md={7}
              style={{
                justifyContent: "center",
                paddingTop: "30px",
                paddingBottom: "50px",
              }}
            >
              <div className="terminal-section-tag mb-2">
                <span className="terminal-prefix">~$</span>
                <span className="terminal-command">whoami</span>
              </div>

              <motion.h1 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="project-heading mb-4"
              >
                About <strong className="purple">Developer Profile 👨‍💻</strong>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Aboutcard />
              </motion.div>
            </Col>

            {/* Right: DevEngine Live Stats */}
            <Col
              md={5}
              style={{ paddingTop: "50px", paddingBottom: "50px" }}
              className="about-img"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <EngineStats />
              </motion.div>
            </Col>
          </Row>

          {/* SECTION 2: SKILLSET & TECH STACK */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-4"
          >
            <div className="terminal-section-tag mb-2">
              <span className="terminal-prefix">~$</span>
              <span className="terminal-command">cat</span>
              <span className="terminal-path"> ~/skills_matrix.json</span>
            </div>

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
              <h1 className="project-heading m-0">
                Professional <strong className="purple">Skillset ⚡</strong>
              </h1>

              {/* Dynamic Stack Filter Pills */}
              <Nav 
                variant="pills" 
                activeKey={activeTab} 
                onSelect={(selectedKey) => setActiveTab(selectedKey)}
                className="mt-3 mt-md-0 terminal-nav-pills p-1 rounded-pill"
              >
                <Nav.Item>
                  <Nav.Link eventKey="all" className="terminal-pill-link">All</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="frontend" className="terminal-pill-link">Frontend</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="backend" className="terminal-pill-link">Backend</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="ai" className="terminal-pill-link">AI & Data</Nav.Link>
                </Nav.Item>
              </Nav>
            </div>

            <Techstack category={activeTab} />
          </motion.div>

          {/* SECTION 3: TOOLS & ENVIRONMENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-5"
          >
            <div className="terminal-section-tag mb-2">
              <span className="terminal-prefix">~$</span>
              <span className="terminal-command">ls</span>
              <span className="terminal-path"> -la /usr/bin/tools</span>
            </div>

            <h1 className="project-heading mb-4">
              Development <strong className="purple">Tools & OS 🛠️</strong>
            </h1>
            <Toolstack />
          </motion.div>

          {/* SECTION 4: GITHUB ACTIVITY */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-5"
          >
            <Github />
          </motion.div>

        </Container>
      </Container>
    </>
  );
}

export default About;