import React, { useState } from "react";
import { Card, Nav, Badge, Button } from "react-bootstrap";
import { FiCpu, FiActivity, FiLayers, FiTerminal, FiCheckCircle } from "react-icons/fi";

function EngineStats() {
  const [viewMode, setViewMode] = useState("specs"); // 'specs' or 'blueprint'

  return (
    <Card className="terminal-card shadow-lg rounded-4 overflow-hidden">
      <Card.Header className="terminal-card-header d-flex justify-content-between align-items-center px-3 py-2">
        <div className="d-flex align-items-center gap-2">
          <FiCpu className="terminal-prefix" />
          <small className="fw-bold font-monospace text-light">DevSandBox Engine</small>
        </div>
        <Badge className="terminal-badge-type d-flex align-items-center gap-1">
          <span className="spinner-grow spinner-grow-sm" style={{ width: "6px", height: "6px" }} />
          v2.4 Online
        </Badge>
      </Card.Header>

      <Card.Body className="p-4">
        {/* View Switcher Pills */}
        <Nav
          variant="pills"
          activeKey={viewMode}
          onSelect={(k) => setViewMode(k)}
          className="mb-4 justify-content-center terminal-nav-pills p-1 rounded-pill"
        >
          <Nav.Item>
            <Nav.Link
              eventKey="specs"
              className="terminal-pill-link d-flex align-items-center gap-1 cursor-pointer"
            >
              <FiActivity /> Live Specs
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link
              eventKey="blueprint"
              className="terminal-pill-link d-flex align-items-center gap-1 cursor-pointer"
            >
              <FiLayers /> Architecture
            </Nav.Link>
          </Nav.Item>
        </Nav>

        {/* View 1: Real-time Engine Specs */}
        {viewMode === "specs" ? (
          <div className="d-flex flex-column gap-3 font-monospace">
            <div className="terminal-stat-row p-2.5 rounded d-flex justify-content-between align-items-center">
              <span className="text-muted small">System Uptime</span>
              <strong className="badge-status-glow">99.98%</strong>
            </div>
            <div className="terminal-stat-row p-2.5 rounded d-flex justify-content-between align-items-center">
              <span className="text-muted small">API Response Latency</span>
              <strong className="text-info">~24 ms</strong>
            </div>
            <div className="terminal-stat-row p-2.5 rounded d-flex justify-content-between align-items-center">
              <span className="text-muted small">Core Domain Focus</span>
              <strong className="purple">Full-Stack & Security</strong>
            </div>
          </div>
        ) : (
          /* View 2: System Architecture Diagram */
          <div className="terminal-arch-block p-3 rounded font-monospace small">
            <div className="text-info mb-1 fw-bold">React / Next.js Frontend</div>
            <div className="text-muted small">↓ REST & WebSockets Data Stream</div>
            <div className="purple my-1 fw-bold">Node.js / Express / Python Engine</div>
            <div className="text-muted small">↓ Query Execution Layer</div>
            <div className="badge-status-glow mt-1 fw-bold">MySQL / PostgreSQL / Redis</div>
          </div>
        )}
      </Card.Body>

      <Card.Footer className="terminal-modal-footer p-3 text-center">
        <Button
          className="terminal-btn-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2 font-monospace small"
          onClick={() => alert("Launching DevSandBox Interactive Playground...")}
        >
          <FiTerminal /> Launch DevSandBox Playground
        </Button>
      </Card.Footer>
    </Card>
  );
}

export default EngineStats;