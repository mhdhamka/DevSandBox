import React, { useState } from "react";
import { Card, Button, ButtonGroup } from "react-bootstrap";
import { FiCode, FiPlay, FiCopy, FiCheck } from "react-icons/fi";

function CodePreviewCard({ title, description, codeSnippet, liveDemoComponent }) {
  // Default to "demo" so the live profile widget is visible right away
  const [activeTab, setActiveTab] = useState("demo"); 
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="bg-dark text-white border-secondary shadow-lg rounded-4 overflow-hidden">
      {/* Header Bar */}
      <Card.Header className="bg-dark border-bottom border-secondary d-flex align-items-center justify-content-between p-3">
        <div>
          <h4 className="mb-0 fw-bold">{title}</h4>
        </div>

        {/* Tab Switcher */}
        <ButtonGroup className="bg-secondary p-1 rounded-pill">
          <Button
            size="sm"
            variant={activeTab === "demo" ? "primary" : "secondary"}
            className="rounded-pill px-3 border-0 d-flex align-items-center gap-1"
            onClick={() => setActiveTab("demo")}
          >
            <FiPlay size={14} /> Live Demo
          </Button>
          <Button
            size="sm"
            variant={activeTab === "code" ? "primary" : "secondary"}
            className="rounded-pill px-3 border-0 d-flex align-items-center gap-1"
            onClick={() => setActiveTab("code")}
          >
            <FiCode size={14} /> Code
          </Button>
        </ButtonGroup>
      </Card.Header>

      {/* Card Body */}
      <Card.Body className="p-4">
        <p className="text-light opacity-75 mb-3">{description}</p>

        {activeTab === "demo" ? (
          <div className="live-demo-wrapper">
            {liveDemoComponent}
          </div>
        ) : (
          <div className="position-relative code-snippet-container">
            <Button
              size="sm"
              variant="outline-light"
              className="position-absolute top-0 end-0 m-3 d-flex align-items-center gap-1 opacity-75"
              onClick={handleCopy}
            >
              {copied ? <><FiCheck className="text-success" /> Copied!</> : <><FiCopy /> Copy Snippet</>}
            </Button>
            <pre className="m-0 pt-2">
              <code>{codeSnippet}</code>
            </pre>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default CodePreviewCard;