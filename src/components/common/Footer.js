import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaLinkedinIn, FaGithub, FaXTwitter } from "react-icons/fa6";

function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mdhamka/",
      icon: <FaLinkedinIn />,
    },
    {
      name: "GitHub",
      url: "https://github.com/mhdhamka",
      icon: <FaGithub />,
    },
    {
      name: "X",
      url: "https://x.com/mdhamka_",
      icon: <FaXTwitter />,
    },
  ];

  return (
    <footer className="footer-section">
      <Container fluid className="footer">
        <Row className="align-items-center py-3">
          {/* Brand / Developer Tag */}
          <Col md={4} className="footer-brand text-center text-md-start mb-2 mb-md-0">
            <span className="terminal-prefix">~$</span>
            <span className="brand-text">whoami</span>
            <span className="brand-sub"> | mdhamka</span>
          </Col>

          {/* Copyright */}
          <Col md={4} className="footer-copyright text-center mb-2 mb-md-0">
            <div className="d-inline-flex align-items-center gap-2 copyright-badge px-3 py-1 rounded-pill">
              <span className="terminal-prefix fs-6">~$</span>
              <span className="fw-semibold text-white">DevSandBox/mdhamka</span>
              <span className="copyright-year text-white-50">© {currentYear}</span>
            </div>
          </Col>

          {/* Social Icons */}
          <Col md={4} className="footer-social text-center text-md-end">
            <ul className="social-icons-list mb-0 p-0">
              {socialLinks.map((link, idx) => (
                <li key={idx} className="social-icon-item">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="social-icon-link"
                  >
                    {link.icon}
                  </a>
                </li>
              ))}
            </ul>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
