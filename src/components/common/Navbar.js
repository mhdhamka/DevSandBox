import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { Link, useLocation } from "react-router-dom";
import { CgGitFork } from "react-icons/cg";
import {
  AiFillStar,
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
} from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";

import logo from "../../assets/images/logo.png";
import ThemeCustomizer from "../sandbox/ThemeCustomizer";
import TerminalModal from "../sandbox/TerminalModal";
import "../../styles/style.css";

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: <AiOutlineHome /> },
    { path: "/about", label: "whoami", icon: <AiOutlineUser />, isTerminalStyle: true },
    { path: "/project", label: "Sandbox", icon: <AiOutlineFundProjectionScreen /> },
    { path: "/resume", label: "Resume", icon: <CgFileDocument /> },
  ];

  useEffect(() => {
    function scrollHandler() {
      if (window.scrollY >= 20) {
        updateNavbar(true);
      } else {
        updateNavbar(false);
      }
    }
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <>
      <Navbar
        expanded={expand}
        fixed="top"
        expand="md"
        className={navColour ? "sticky" : "navbar"}
      >
        <Container fluid className="px-md-5">
          {/* Brand Logo & Terminal Tag */}
          <Navbar.Brand 
            as={Link} 
            to="/" 
            className="d-flex align-items-center gap-2"
            onClick={() => updateExpanded(false)}
          >
            <img src={logo} className="img-fluid logo" alt="brand" />
            <span className="brand-terminal-tag d-none d-sm-inline">
              <span className="terminal-prefix">~$</span>
              <span className="brand-text">mdhamka</span>
            </span>
          </Navbar.Brand>

          {/* Theme Accent Color Picker */}
          <div className="d-flex align-items-center me-auto ms-2 ms-sm-3">
            <ThemeCustomizer />
          </div>

          {/* Mobile Hamburger Toggle */}
          <Navbar.Toggle
            aria-controls="responsive-navbar-nav"
            onClick={() => {
              updateExpanded(expand ? false : "expanded");
            }}
          >
            <span></span>
            <span></span>
            <span></span>
          </Navbar.Toggle>

          {/* Nav Links */}
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="ms-auto align-items-center">
              {navItems.map((item, idx) => {
                const isActive = location.pathname === item.path;
                return (
                  <Nav.Item key={idx}>
                    <Nav.Link 
                      as={Link} 
                      to={item.path} 
                      className={isActive ? "active" : ""}
                      onClick={() => updateExpanded(false)}
                    >
                      <span className="nav-icon">{item.icon}</span>
                      {item.isTerminalStyle ? (
                        <span className="terminal-nav-text">
                          <span className="terminal-prefix">~/</span>
                          {item.label}
                        </span>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </Nav.Link>
                  </Nav.Item>
                );
              })}

              {/* GitHub Star/Fork CTA */}
              <Nav.Item className="fork-btn ms-md-3 mt-2 mt-md-0">
                <Button
                  href="https://github.com/mhdhamka/DevSandBox"
                  target="_blank"
                  className="fork-btn-inner d-flex align-items-center gap-2"
                >
                  <CgGitFork style={{ fontSize: "1.1em" }} />
                  <AiFillStar style={{ fontSize: "1.1em" }} />
                </Button>
              </Nav.Item>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Global Terminal Modal Trigger & Overlay */}
      <TerminalModal />
    </>
  );
}

export default NavBar;