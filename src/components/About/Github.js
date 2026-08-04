import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row, Col, Card } from "react-bootstrap";
import { FaStar, FaGitAlt, FaCodeBranch } from "react-icons/fa";

function Github() {
  return (
    <div className="terminal-github-container">
      <div className="terminal-section-tag mb-2">
        <span className="terminal-prefix">~$</span>
        <span className="terminal-command">git</span>
        <span className="terminal-path"> log --contributions --user=mhdhamka</span>
      </div>

      <h1 className="project-heading pb-4">
        Git Activity & <strong className="purple">Contributions 📊</strong>
      </h1>

      {/* Dynamic Summary Cards */}
      <Row className="justify-content-center mb-4 g-3">
        <Col xs={12} md={4}>
          <Card className="terminal-card text-center p-2">
            <Card.Body className="p-3">
              <FaGitAlt className="terminal-prefix fs-2 mb-2" />
              <h6 className="text-muted mb-1 small font-monospace">Total Contributions</h6>
              <strong className="fs-4 text-light font-monospace">360+ Commits</strong>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={4}>
          <Card className="terminal-card text-center p-2">
            <Card.Body className="p-3">
              <FaStar className="purple fs-2 mb-2" />
              <h6 className="text-muted mb-1 small font-monospace">Primary Focus</h6>
              <strong className="fs-4 text-light font-monospace">Full-Stack & Security</strong>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={4}>
          <Card className="terminal-card text-center p-2">
            <Card.Body className="p-3">
              <FaCodeBranch className="badge-status-glow fs-2 mb-2" />
              <h6 className="text-muted mb-1 small font-monospace">GitHub Profile</h6>
              <strong className="fs-4 text-light font-monospace">@mhdhamka</strong>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* GitHub Calendar Grid Container */}
      <div className="terminal-card p-4 d-flex justify-content-center overflow-auto">
        <GitHubCalendar
          username="mhdhamka"
          blockSize={15}
          blockMargin={5}
          color="#c95bf5"
          fontSize={14}
        />
      </div>
    </div>
  );
}

export default Github;