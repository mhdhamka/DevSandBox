import React, { useState, useMemo } from "react";
import { Container, Row, Col, Form, InputGroup, Button, Badge, Modal, Nav } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiSearch, 
  FiX, 
  FiLayers, 
  FiTerminal, 
  FiExternalLink, 
  FiCpu, 
  FiCheckCircle, 
  FiCode,
  FiZap,
  FiFolder
} from "react-icons/fi";
import ProjectCard from "./ProjectCards";
import Particle from "../common/Particle";
import ApiPlayground from "../sandbox/ApiPlayground";
import "../../styles/projects.css";

// Assets
import pcsImg from "../../assets/projects/pcs.png";
import uagmsImg from "../../assets/projects/uagms.png";
import treeImg from "../../assets/projects/tree.png";
import arngrenImg from "../../assets/projects/arngren.png";
import smartImg from "../../assets/projects/smart.png";
import restImg from "../../assets/projects/rest.png";
import tkfImg from "../../assets/projects/tkf.png";

function Projects() {
  const projectsData = [
    {
      id: "pcs",
      imgPath: pcsImg,
      title: "Price Checker System",
      type: "FULL-STACK WEB APP",
      description:
        "A modern price comparison & analytics platform enabling students to compare grocery prices across stores, featuring a community forum, interactive Chart.js dashboards, automated PDF/Excel export center, audit logging, and dark mode support.",
      tags: ["PHP", "MySQL", "JavaScript / AJAX", "Bootstrap 5", "Chart.js"],
      hashtags: ["#PriceComparison", "#AnalyticsPlatform", "#FullStack", "#CommunityForum"],
      ghLink: "https://github.com/mhdhamka/Price-Checker-System",
      codeSnippet: `// Grocery Price Aggregation Query (PHP + MySQL)
$query = "SELECT s.store_name, p.product_name, MIN(p.price) AS lowest_price
          FROM products p
          JOIN stores s ON p.store_id = s.id
          GROUP BY p.product_name
          ORDER BY lowest_price ASC";
$result = mysqli_query($conn, $query);`,
      explanation: "Aggregates multi-store inventory data to pull the absolute lowest unit cost per product using MySQL optimized grouping.",
      architecture: ["Browser (Bootstrap 5 + Chart.js)", "AJAX Endpoint", "PHP Backend Engine", "MySQL Relational DB"],
      interactiveDemoNote: "Live price comparison simulator available in API Playground above."
    },
    {
      id: "uagms",
      imgPath: uagmsImg,
      title: "Ultimate Athletic Gym Management System",
      type: "WEB APPLICATION",
      description:
        "A comprehensive web-based gym management system developed using PHP and MySQL that allows administrators to manage members, trainers, memberships, attendance, and payments.",
      tags: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      hashtags: ["#WebDevelopment", "#DatabaseSystem", "#ManagementSystem", "#CRUD"],
      ghLink: "https://github.com/mhdhamka/Ultimate-Athletic-Gym-Management-System",
      codeSnippet: `// Member Attendance Verification Logic (PHP)
function checkMembershipStatus($pdo, $member_id) {
    $stmt = $pdo->prepare("SELECT status, expiry_date FROM members WHERE id = ?");
    $stmt->execute([$member_id]);
    return $stmt->fetch(PDO::FETCH_ASSOC);
}`,
      explanation: "Uses PDO prepared statements to securely evaluate active subscription windows and prevent SQL injection attacks.",
      architecture: ["Client Admin Portal", "PDO Security Layer", "PHP Controller", "MySQL Transaction Table"],
      interactiveDemoNote: "Simulate admin member approval pipeline."
    },
    {
      id: "tree",
      imgPath: treeImg,
      title: "PacificTree: Enterprise GIS & Forestry Operations Platform",
      type: "FULL-STACK WEB & GIS",
      description:
        "A full-stack enterprise web application for commercial forestry management, featuring real-time spatial mapping with Leaflet.js, tree inventory tracking, role-based client portals, interactive analytics, and automated document generation.",
      tags: ["PHP (OOP)", "MySQL", "JavaScript", "Leaflet.js", "Chart.js"],
      hashtags: ["#GISMapping", "#ForestryManagement", "#FullStack", "#RBAC"],
      ghLink: "https://github.com/mhdhamka/Tree-Pacific-Database-System",
      codeSnippet: `// Leaflet.js Interactive Spatial Map Renderer
const forestMap = L.map('mapContainer').setView([1.5535, 110.3593], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(forestMap);
L.marker([1.5535, 110.3593]).addTo(forestMap)
  .bindPopup('<b>Zone A</b><br>Teak Timber Reserve');`,
      explanation: "Initializes spatial coordinate markers dynamically over OpenStreetMap tiles for real-time forestry plot monitoring.",
      architecture: ["Leaflet.js Map Canvas", "REST API Data Feeds", "PHP OOP Backend", "Spatial GIS Database"],
      interactiveDemoNote: "Leaflet.js map layer overlay previewer active."
    },
    {
      id: "arngren",
      imgPath: arngrenImg,
      title: "Arngren e-Commerce System",
      type: "WEB APPLICATION",
      description:
        "A modern e-commerce platform featuring product management, shopping cart, order processing, user authentication, inventory management, and an admin dashboard.",
      tags: ["PHP", "MySQL", "JavaScript"],
      hashtags: ["#ECommerce", "#WebDevelopment", "#OnlineStore", "#CRUD"],
      ghLink: "https://github.com/mhdhamka/Arngren-e-Commerce-System",
      codeSnippet: `// Dynamic Shopping Cart Total Calculation
$total = array_reduce($_SESSION['cart'], function($sum, $item) {
    return $sum + ($item['price'] * $item['quantity']);
}, 0);`,
      explanation: "Implements high-order functions (array_reduce) for fast in-memory array calculations during session checkout.",
      architecture: ["React / PHP Frontend UI", "Session Manager", "Cart Reducer Engine", "MySQL Order Master Table"],
      interactiveDemoNote: "Interactive checkout pipeline preview."
    },
    {
      id: "smart",
      imgPath: smartImg,
      title: "SmartHealth System",
      type: "C++ OOP CONSOLE APP",
      description:
        "An enhanced C++ Object-Oriented healthcare management platform featuring multi-role access (Patient, Doctor, Admin), medical record tracking, appointment booking, payment processing, and modular C++ architecture with file-based data storage.",
      tags: ["C++", "OOP Architecture", "Header Separation", "File I/O"],
      hashtags: ["#CPlusPlus", "#ObjectOriented", "#HealthcareManagement", "#ModularDesign"],
      ghLink: "https://github.com/mhdhamka/Smart-Health-Consulting-System",
      codeSnippet: `// Abstract User Class for Multi-Role Access (C++)
class User {
protected:
    string username;
    string role;
public:
    virtual bool authenticate(string user, string pass) = 0;
};`,
      explanation: "Demonstrates runtime polymorphism through abstract C++ base classes for secure multi-role access.",
      architecture: ["C++ CLI Interface", "Polymorphic Core Engine", "Header Files (.h)", "Flat File Persistent Storage"],
      interactiveDemoNote: "Console execution workflow walkthrough."
    },
    {
      id: "rest",
      imgPath: restImg,
      title: "Rakyat Electronic Sales Tracker",
      type: "CONSOLE APPLICATION",
      description:
        "A C++ sales management system developed using data structures and algorithms to manage products, customer orders, receipts, and sales records efficiently.",
      tags: ["C++", "Linked List", "Sorting", "Searching"],
      hashtags: ["#DataStructures", "#Algorithms", "#ConsoleApplication"],
      ghLink: "https://github.com/mhdhamka/Rakyat-Electronic-System",
      codeSnippet: `// Dynamic Linked List Node for Sales Records
struct OrderNode {
    int transactionId;
    double totalAmount;
    OrderNode* next;
};`,
      explanation: "Custom pointer-based linked list data structure ensuring O(1) dynamic allocation of transactions without memory overflow.",
      architecture: ["CLI Terminal Interface", "Linked List Controller", "Algorithms Engine (Sort/Search)", "Binary/File Logger"],
      interactiveDemoNote: "Linked List traversal visualization."
    },
    {
      id: "tkf",
      imgPath: tkfImg,
      title: "TKF Restaurant Payment System",
      type: "CONSOLE POS APPLICATION",
      description:
        "An enhanced modular C console-based Point-of-Sale (POS) system simulating food ordering, shopping cart management, member discounts, admin menu management, and persistent transaction logging.",
      tags: ["C", "GCC / MSYS2", "Structs", "Modular C", "File Handling"],
      hashtags: ["#CProgramming", "#ModularArchitecture", "#POSConsole"],
      ghLink: "https://github.com/mhdhamka/TKF-Restaurant-Payment-System",
      codeSnippet: `// Modular Struct Definition for POS Items (C)
typedef struct {
    int itemCode;
    char name[30];
    float price;
} MenuItem;`,
      explanation: "Modular structure design in low-level C providing rapid memory access for real-time POS transaction processing.",
      architecture: ["Modular C Terminal App", "POS Struct Handlers", "GCC Compiler Pipeline", "Persistent Log Files"],
      interactiveDemoNote: "Terminal POS ordering sequence."
    },
  ];

  // State
  const [selectedTag, setSelectedTag] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [activeSnippetProject, setActiveSnippetProject] = useState(null);
  const [modalTab, setModalTab] = useState("code"); // 'code', 'explanation', 'arch'

  const availableTags = useMemo(() => {
    return ["All", "PHP", "C++", "C", "MySQL", "JavaScript", "Leaflet.js"];
  }, []);

  // Filter Logic
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const term = (searchQuery || aiPrompt).toLowerCase();

      const matchesTag =
        selectedTag === "All" ||
        project.tags.some((tag) => tag.toLowerCase().includes(selectedTag.toLowerCase()));

      const matchesSearch =
        !term ||
        project.title.toLowerCase().includes(term) ||
        project.description.toLowerCase().includes(term) ||
        project.tags.some((t) => t.toLowerCase().includes(term)) ||
        project.hashtags.some((h) => h.toLowerCase().includes(term));

      return matchesTag && matchesSearch;
    });
  }, [selectedTag, searchQuery, aiPrompt, projectsData]);

  // Quick Preset AI Search Queries
  const handleAiQuickSearch = (query) => {
    setAiPrompt(query);
    setSearchQuery(query);
  };

  return (
    <Container fluid className="project-section position-relative">
      <Particle />
      <Container>
        
        {/* INTERACTIVE LAB SECTION */}
        <div className="terminal-section-tag mb-3">
          <span className="terminal-prefix">~$</span>
          <span className="terminal-command">init</span>
          <span className="terminal-path"> --interactive-lab</span>
        </div>
        
        <h1 className="project-heading">
          Interactive <strong className="purple">DevSandBox ⚙️</strong>
        </h1>
        <p className="terminal-subtext mb-4">
          Test live API fetches in real-time before exploring featured project repositories below.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
          <Col md={10} className="mb-4">
            <ApiPlayground defaultUsername="mhdhamka" />
          </Col>
        </Row>

        {/* FEATURED PROJECTS SECTION */}
        <div className="terminal-section-tag mb-3">
          <span className="terminal-prefix">~$</span>
          <span className="terminal-command">ls</span>
          <span className="terminal-path"> -la ~/repositories</span>
        </div>

        <h1 className="project-heading">
          Featured <strong className="purple">Projects 🚀</strong>
        </h1>
        <p className="terminal-subtext mb-4">
          Explore technical solutions built with software engineering principles, clean architecture, and modular code.
        </p>

        {/* AI SMART PROMPT SEARCH BAR CONTAINER */}
        <div className="terminal-search-card p-3 p-md-4 mb-4 position-relative">
          <div className="terminal-dots mb-3">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
            <span className="terminal-file-title ms-2">copilot_search_query.sh</span>
          </div>

          <Row className="align-items-center g-3">
            <Col lg={12}>
              <div className="d-flex align-items-center gap-2 mb-2 terminal-copilot-label small font-monospace">
                <FiCpu className="terminal-prefix" /> AI Copilot Smart Filter
              </div>
              <InputGroup className="terminal-input-group">
                <InputGroup.Text className="terminal-input-icon">
                  <FiSearch />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Ask Copilot (e.g., 'Find projects with spatial mapping' or 'C++ algorithms')..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="terminal-input-field shadow-none"
                />
                {searchQuery && (
                  <Button
                    variant="link"
                    className="terminal-clear-btn"
                    onClick={() => {
                      setSearchQuery("");
                      setAiPrompt("");
                    }}
                  >
                    <FiX />
                  </Button>
                )}
              </InputGroup>

              {/* Quick AI Presets */}
              <div className="d-flex flex-wrap gap-2 mt-3 align-items-center">
                <span className="text-muted small">AI Presets:</span>
                {[
                  "Full-stack web app",
                  "GIS mapping",
                  "C++ OOP algorithms",
                  "MySQL relational schema"
                ].map((preset) => (
                  <Badge
                    key={preset}
                    className="terminal-preset-badge cursor-pointer font-monospace py-1 px-2"
                    onClick={() => handleAiQuickSearch(preset)}
                  >
                    ✨ {preset}
                  </Badge>
                ))}
              </div>
            </Col>

            {/* TAG FILTERS */}
            <Col lg={12} className="pt-3 border-top border-secondary-subtle">
              <div className="d-flex flex-wrap align-items-center gap-2">
                <span className="text-light small me-2 d-flex align-items-center gap-1">
                  <FiLayers className="terminal-prefix" /> Stack Filter:
                </span>
                {availableTags.map((tag) => (
                  <Button
                    key={tag}
                    size="sm"
                    className={`terminal-filter-pill ${selectedTag === tag ? "active" : ""}`}
                    onClick={() => setSelectedTag(tag)}
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </Col>
          </Row>

          <div className="d-flex align-items-center justify-content-between mt-3 pt-2 border-top border-secondary-subtle text-muted small">
            <span>
              Showing <strong className="badge-status-glow">{filteredProjects.length}</strong> of {projectsData.length} Repositories
            </span>
            {(selectedTag !== "All" || searchQuery !== "") && (
              <Button
                variant="link"
                className="purple p-0 text-decoration-none small d-flex align-items-center gap-1"
                onClick={() => {
                  setSelectedTag("All");
                  setSearchQuery("");
                  setAiPrompt("");
                }}
              >
                <FiX /> Reset Search
              </Button>
            )}
          </div>
        </div>

        {/* PROJECT CARDS GRID */}
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <AnimatePresence>
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <Col
                  md={4}
                  key={project.id || project.title}
                  className="project-card mb-4"
                  as={motion.div}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard
                    imgPath={project.imgPath}
                    type={project.type}
                    title={project.title}
                    description={project.description}
                    tags={project.tags}
                    hashtags={project.hashtags}
                    ghLink={project.ghLink}
                    demoLink={project.demoLink}
                    onViewSnippet={() => {
                      setModalTab("code");
                      setActiveSnippetProject(project);
                    }}
                  />
                </Col>
              ))
            ) : (
              <Col xs={12} className="text-center py-5">
                <div className="terminal-card p-4 d-inline-block text-center">
                  <FiFolder className="purple fs-1 mb-2" />
                  <p className="text-muted mb-3">No repositories match your query filter.</p>
                  <Button
                    className="terminal-btn-primary px-3 py-1"
                    onClick={() => {
                      setSelectedTag("All");
                      setSearchQuery("");
                      setAiPrompt("");
                    }}
                  >
                    Reset Filter Queries
                  </Button>
                </div>
              </Col>
            )}
          </AnimatePresence>
        </Row>

        {/* ENHANCED TERMINAL MODAL */}
        <Modal
          show={!!activeSnippetProject}
          onHide={() => setActiveSnippetProject(null)}
          centered
          size="lg"
          contentClassName="terminal-modal-content"
          style={{ zIndex: 1055 }}
        >
          {activeSnippetProject && (
            <>
              <Modal.Header closeButton closeVariant="white" className="terminal-modal-header">
                <div>
                  <Modal.Title className="fs-5 d-flex align-items-center gap-2 text-white">
                    <FiTerminal className="terminal-prefix" /> {activeSnippetProject.title}
                  </Modal.Title>
                  <div className="mt-2 d-flex flex-wrap gap-1 align-items-center">
                    <Badge className="terminal-badge-type me-2">
                      {activeSnippetProject.type}
                    </Badge>
                    {activeSnippetProject.tags.map((t) => (
                      <Badge key={t} className="terminal-badge">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Modal.Header>

              {/* Interactive Modal Tabs */}
              <div className="px-3 pt-2 terminal-modal-tabs">
                <Nav variant="tabs" activeKey={modalTab} onSelect={(k) => setModalTab(k)}>
                  <Nav.Item>
                    <Nav.Link eventKey="code" className="terminal-tab-link">
                      <FiCode /> Source Snippet
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="explanation" className="terminal-tab-link">
                      <FiCpu /> AI Analysis
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="arch" className="terminal-tab-link">
                      <FiLayers /> Architecture
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </div>

              <Modal.Body className="p-4 text-light">
                {modalTab === "code" && (
                  <div>
                    <p className="small text-muted mb-2 d-flex align-items-center gap-1">
                      <FiZap className="terminal-prefix" /> {activeSnippetProject.interactiveDemoNote}
                    </p>
                    <div className="terminal-code-block p-3 overflow-auto">
                      <pre className="m-0 font-monospace"><code>{activeSnippetProject.codeSnippet}</code></pre>
                    </div>
                  </div>
                )}

                {modalTab === "explanation" && (
                  <div className="terminal-analysis-block p-3">
                    <h6 className="purple d-flex align-items-center gap-2 mb-2">
                      <FiCpu /> Code Logic Analysis
                    </h6>
                    <p className="text-light small mb-0" style={{ lineHeight: "1.6" }}>
                      {activeSnippetProject.explanation}
                    </p>
                  </div>
                )}

                {modalTab === "arch" && (
                  <div className="terminal-arch-block p-3">
                    <h6 className="badge-status-glow mb-3">System Architecture Pipeline</h6>
                    <div className="d-flex flex-column gap-2 font-monospace small">
                      {activeSnippetProject.architecture.map((step, idx) => (
                        <div key={idx} className="d-flex align-items-center gap-2 text-light">
                          <FiCheckCircle className="terminal-prefix" />
                          <span className="text-muted">Step {idx + 1}:</span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Modal.Body>

              <Modal.Footer className="terminal-modal-footer">
                <Button
                  className="terminal-btn-secondary d-flex align-items-center gap-1 py-1 px-3"
                  href={activeSnippetProject.ghLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiExternalLink /> GitHub Repo
                </Button>
                <Button 
                  className="terminal-btn-primary py-1 px-3"
                  onClick={() => setActiveSnippetProject(null)}
                >
                  Close Pane
                </Button>
              </Modal.Footer>
            </>
          )}
        </Modal>

      </Container>
    </Container>
  );
}

export default Projects;