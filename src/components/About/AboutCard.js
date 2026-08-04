import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Nav from "react-bootstrap/Nav";
import { FaTerminal, FaUserAlt, FaTerminal as FaPrompt } from "react-icons/fa";
import { FiCheckSquare, FiCode } from "react-icons/fi";

function AboutCard() {
  const [activeTab, setActiveTab] = useState("bio");
  const [cliInput, setCliInput] = useState("");
  const [cliLogs, setCliLogs] = useState([
    { text: 'DevSandBox CLI [v2.4]. Type "help" or "whoami" to execute commands.', type: "info" }
  ]);

  const handleCommand = (e) => {
    if (e.key === "Enter" && cliInput.trim()) {
      const cmd = cliInput.trim().toLowerCase();
      let response = "";

      switch (cmd) {
        case "help":
          response = "Available commands: whoami, skills, location, focus, clear";
          break;
        case "whoami":
          response = "Mohd Hamka — Full-Stack Developer & Software Engineer";
          break;
        case "skills":
          response = "Frontend: React, Next.js, Bootstrap | Backend: Node.js, Express, PHP | DB: MySQL, PostgreSQL, MongoDB";
          break;
        case "location":
          response = "Kuching, Sarawak, Malaysia 🇲🇾";
          break;
        case "focus":
          response = "Full-stack Web Applications, Scalable System Architecture & Cybersecurity";
          break;
        case "clear":
          setCliLogs([]);
          setCliInput("");
          return;
        default:
          response = `Command not recognized: "${cmd}". Type "help" for options.`;
      }

      setCliLogs((prev) => [
        ...prev,
        { text: `> ${cliInput}`, type: "cmd" },
        { text: response, type: "res" },
      ]);
      setCliInput("");
    }
  };

  return (
    <Card className="terminal-card quote-card-view overflow-hidden">
      <Card.Header className="terminal-card-header p-2">
        <Nav variant="pills" activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="gap-2">
          <Nav.Item>
            <Nav.Link eventKey="bio" className="terminal-tab-pill">
              <FaUserAlt className="me-1" /> Developer Profile
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="terminal" className="terminal-tab-pill">
              <FaTerminal className="me-1" /> Interactive CLI
            </Nav.Link>
          </Nav.Item>
        </Nav>
      </Card.Header>

      <Card.Body className="p-4">
        {activeTab === "bio" ? (
          <blockquote className="blockquote mb-0">
            <p style={{ textAlign: "justify" }} className="lh-base">
              Hello! I am <span className="purple fw-bold">Mohd Hamka</span>, a{" "}
              <span className="text-info fw-semibold">Software Developer</span> based in{" "}
              <span className="badge-status-glow">Kuching, Sarawak</span>.
              <br /><br />
              I specialize in building{" "}
              <span className="purple fw-semibold">
                scalable full-stack applications & robust backend systems
              </span>
              . My primary technical focus spans{" "}
              <span className="text-info fw-semibold">
                software engineering, cybersecurity, and system architecture
              </span>.
              <br /><br />
              Key engineering pursuits & daily focus:
            </p>

            <ul className="list-unstyled d-flex flex-column gap-2 mt-3 ps-2">
              <li className="d-flex align-items-center gap-2">
                <FiCheckSquare className="terminal-prefix" />
                <span>Solving real-world problems with modern software solutions</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiCheckSquare className="terminal-prefix" />
                <span>Experimenting with modular system design & cloud pipelines</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiCheckSquare className="terminal-prefix" />
                <span>Exploring cybersecurity practices & modern AI engineering tools</span>
              </li>
            </ul>

            <div className="terminal-quote-box mt-4 p-3 rounded">
              <p className="mb-0 small text-muted italic font-monospace">
                "Building technology that solves real problems and creates scalable impact."
              </p>
              <footer className="blockquote-footer mt-1 mb-0 text-end text-light font-monospace">
                mhdhamka
              </footer>
            </div>
          </blockquote>
        ) : (
          /* Interactive Terminal Executable Tab */
          <div className="terminal-cli-window p-3 rounded font-monospace small">
            <div className="terminal-cli-logs">
              {cliLogs.map((log, i) => (
                <div 
                  key={i} 
                  className={
                    log.type === "cmd" 
                      ? "terminal-log-cmd" 
                      : log.type === "info" 
                      ? "terminal-log-info" 
                      : "terminal-log-res"
                  }
                >
                  {log.text}
                </div>
              ))}
            </div>

            <div className="d-flex align-items-center mt-3 pt-2 border-top border-secondary-subtle">
              <span className="terminal-prefix me-2 fw-bold">&gt;</span>
              <input
                type="text"
                value={cliInput}
                onChange={(e) => setCliInput(e.target.value)}
                onKeyDown={handleCommand}
                placeholder="Type command ('help', 'skills', 'whoami')..."
                className="terminal-cli-input w-100"
              />
            </div>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default AboutCard;