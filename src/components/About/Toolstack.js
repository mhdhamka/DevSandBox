import React from "react";
import { Col, Row, OverlayTrigger, Tooltip } from "react-bootstrap";

import VSCode from "../../assets/tech-icons/vscode.svg";
import Git from "../../assets/tech-icons/git.svg";
import GitHub from "../../assets/tech-icons/github.svg";
import Docker from "../../assets/tech-icons/docker.svg";
import Postman from "../../assets/tech-icons/postman.svg";
import Eclipse from "../../assets/tech-icons/eclipse.svg";
import Figma from "../../assets/tech-icons/figma.svg";
import Linux from "../../assets/tech-icons/linux.svg";
import Splunk from "../../assets/tech-icons/splunk.svg";

function Toolstack() {
  const tools = [
    { name: "VS Code", icon: VSCode, desc: "Primary IDE" },
    { name: "Git", icon: Git, desc: "Version Control" },
    { name: "GitHub", icon: GitHub, desc: "Code Hosting & CI/CD" },
    { name: "Docker", icon: Docker, desc: "Containerization" },
    { name: "Postman", icon: Postman, desc: "API Testing" },
    { name: "Eclipse", icon: Eclipse, desc: "Java Development" },
    { name: "Figma", icon: Figma, desc: "UI/UX Design" },
    { name: "Linux", icon: Linux, desc: "OS & Server Admin" },
    { name: "Splunk", icon: Splunk, desc: "SIEM & Log Analytics" },
  ];

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "30px" }} className="g-3">
      {tools.map((tool, index) => (
        <Col xs={4} sm={3} md={2} className="tech-icons" key={index}>
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip id={`tool-tooltip-${index}`}>{`${tool.name} • ${tool.desc}`}</Tooltip>}
          >
            <div className="terminal-tech-card text-center p-3">
              <img src={tool.icon} alt={tool.name} className="img-fluid tech-icon-img mb-2" />
              <div className="tech-icons-text font-monospace small">{tool.name}</div>
            </div>
          </OverlayTrigger>
        </Col>
      ))}
    </Row>
  );
}

export default Toolstack;