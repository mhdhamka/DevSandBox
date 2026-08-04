import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, ButtonGroup } from "react-bootstrap";
import Particle from "../common/Particle";
import pdf from "../../assets/resume/mdhamka_resume.pdf";
import { AiOutlineDownload, AiOutlineEye, AiOutlineZoomIn, AiOutlineZoomOut, AiOutlineReload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(window.innerWidth);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);

  // Dynamic window resize tracking
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Calculate default scale based on viewport width
  const getResponsiveScale = () => {
    if (width > 1200) return 1.5 * scale;
    if (width > 786) return 1.1 * scale;
    if (width > 500) return 0.75 * scale;
    return 0.5 * scale;
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div>
      <Container fluid className="resume-section">
        <Particle />

        {/* Section Header */}
        <Row className="justify-content-center mb-4">
          <Col md={8} className="text-center">
            <div className="resume-header-tag">
              <span className="terminal-prefix">~$</span>
              <span className="terminal-command">cat</span>
              <span className="terminal-path"> ~/documents/resume.pdf</span>
            </div>
            <p className="resume-subtext">Interactive viewer & download portal</p>
          </Col>
        </Row>

        {/* Interactive Control Toolbar */}
        <Row className="justify-content-center mb-4">
          <Col xs="auto" className="d-flex flex-wrap gap-2 justify-content-center align-items-center">
            {/* Download Button */}
            <Button
              variant="outline-success"
              href={pdf}
              target="_blank"
              download="Mohammad_Hamka_Resume.pdf"
              className="terminal-btn download-btn d-flex align-items-center gap-2"
            >
              <AiOutlineDownload className="btn-icon" />
              <span>Download CV</span>
            </Button>

            {/* View Fullscreen/Tab Button */}
            <Button
              variant="outline-light"
              href={pdf}
              target="_blank"
              className="terminal-btn d-flex align-items-center gap-2"
            >
              <AiOutlineEye className="btn-icon" />
              <span className="d-none d-sm-inline">Open Raw PDF</span>
            </Button>

            {/* Zoom Controls */}
            <ButtonGroup className="terminal-btn-group">
              <Button 
                variant="outline-secondary" 
                onClick={() => setScale((prev) => Math.max(prev - 0.2, 0.6))}
                title="Zoom Out"
              >
                <AiOutlineZoomOut />
              </Button>
              <Button 
                variant="outline-secondary" 
                onClick={() => setScale(1.0)}
                title="Reset Zoom"
              >
                <AiOutlineReload />
              </Button>
              <Button 
                variant="outline-secondary" 
                onClick={() => setScale((prev) => Math.min(prev + 0.2, 2.0))}
                title="Zoom In"
              >
                <AiOutlineZoomIn />
              </Button>
            </ButtonGroup>
          </Col>
        </Row>

        {/* PDF Render Window */}
        <Row className="resume-container justify-content-center">
          <Col xs="auto">
            <div className="pdf-wrapper-card">
              <div className="pdf-card-header d-flex align-items-center justify-content-between px-3 py-2">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="pdf-title">mdhamka_resume.pdf</span>
                {numPages && numPages > 1 ? (
                  <div className="page-controls text-white-50 small">
                    Page {pageNumber} of {numPages}
                  </div>
                ) : (
                  <div style={{ width: "40px" }}></div>
                )}
              </div>

              <div className="pdf-body d-flex justify-content-center p-3">
                <Document
                  file={pdf}
                  onLoadSuccess={onDocumentLoadSuccess}
                  loading={
                    <div className="pdf-loading text-center py-5">
                      <span className="terminal-prefix">⚡</span> Loading resume preview...
                    </div>
                  }
                  error={
                    <div className="pdf-error text-center py-5 text-danger">
                      Failed to load PDF preview. Use the download button above!
                    </div>
                  }
                >
                  <Page 
                    pageNumber={pageNumber} 
                    scale={getResponsiveScale()}
                    renderAnnotationLayer={false}
                    renderTextLayer={false}
                  />
                </Document>
              </div>
            </div>
          </Col>
        </Row>

        {/* Pagination Controls (Only displayed if multipage PDF) */}
        {numPages && numPages > 1 && (
          <Row className="justify-content-center mt-3">
            <Col xs="auto" className="d-flex gap-2">
              <Button
                size="sm"
                variant="outline-light"
                disabled={pageNumber <= 1}
                onClick={() => setPageNumber((prev) => prev - 1)}
              >
                &larr; Prev Page
              </Button>
              <Button
                size="sm"
                variant="outline-light"
                disabled={pageNumber >= numPages}
                onClick={() => setPageNumber((prev) => prev + 1)}
              >
                Next Page &rarr;
              </Button>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
}

export default ResumeNew;