import React from "react";
import { Col, Row, OverlayTrigger, Tooltip } from "react-bootstrap";

import HTML from "../../assets/tech-icons/html5.svg";
import CSS from "../../assets/tech-icons/css3.svg";
import JavaScript from "../../assets/tech-icons/javascript.svg";
import TypeScript from "../../assets/tech-icons/typescript.svg";
import Bootstrap from "../../assets/tech-icons/bootstrap.svg";
import Tailwind from "../../assets/tech-icons/tailwind.svg";
import ReactIcon from "../../assets/tech-icons/react.svg";
import Next from "../../assets/tech-icons/next.svg";
import Angular from "../../assets/tech-icons/angular.svg";
import Flutter from "../../assets/tech-icons/flutter.svg";
import Vue from "../../assets/tech-icons/vue.svg";
import Node from "../../assets/tech-icons/node.svg";
import Express from "../../assets/tech-icons/express.svg";
import PHP from "../../assets/tech-icons/php.svg";
import Laravel from "../../assets/tech-icons/laravel.svg";
import Python from "../../assets/tech-icons/python.svg";
import Pandas from "../../assets/tech-icons/pandas.svg";
import Jupyter from "../../assets/tech-icons/jupyter.svg";
import TensorFlow from "../../assets/tech-icons/tensorflow.svg";
import C from "../../assets/tech-icons/c.svg";
import Cplus from "../../assets/tech-icons/c++.svg";
import MySQL from "../../assets/tech-icons/mysql.svg";
import SQLite from "../../assets/tech-icons/sqlite.svg";
import PostgreSQL from "../../assets/tech-icons/postgresql.svg";
import Mongo from "../../assets/tech-icons/mongodb.svg";

function Techstack({ category = "all" }) {
  const technologies = [
    // Frontend
    { name: "HTML5", icon: HTML, cat: "frontend", level: "Advanced" },
    { name: "CSS3", icon: CSS, cat: "frontend", level: "Advanced" },
    { name: "JavaScript", icon: JavaScript, cat: "frontend", level: "Advanced" },
    { name: "TypeScript", icon: TypeScript, cat: "frontend", level: "Intermediate" },
    { name: "Bootstrap", icon: Bootstrap, cat: "frontend", level: "Advanced" },
    { name: "Tailwind CSS", icon: Tailwind, cat: "frontend", level: "Intermediate" },
    { name: "React", icon: ReactIcon, cat: "frontend", level: "Advanced" },
    { name: "Next.js", icon: Next, cat: "frontend", level: "Intermediate" },
    { name: "Angular", icon: Angular, cat: "frontend", level: "Intermediate" },
    { name: "Flutter", icon: Flutter, cat: "frontend", level: "Intermediate" },
    { name: "Vue.js", icon: Vue, cat: "frontend", level: "Intermediate" },

    // Backend
    { name: "Node.js", icon: Node, cat: "backend", level: "Advanced" },
    { name: "Express.js", icon: Express, cat: "backend", level: "Advanced" },
    { name: "PHP", icon: PHP, cat: "backend", level: "Intermediate" },
    { name: "Laravel", icon: Laravel, cat: "backend", level: "Intermediate" },

    // Programming Languages & AI
    { name: "Python", icon: Python, cat: "ai", level: "Advanced" },
    { name: "Pandas", icon: Pandas, cat: "ai", level: "Intermediate" },
    { name: "Jupyter", icon: Jupyter, cat: "ai", level: "Intermediate" },
    { name: "TensorFlow", icon: TensorFlow, cat: "ai", level: "Intermediate" },
    { name: "C", icon: C, cat: "backend", level: "Intermediate" },
    { name: "C++", icon: Cplus, cat: "backend", level: "Intermediate" },

    // Databases
    { name: "MySQL", icon: MySQL, cat: "backend", level: "Advanced" },
    { name: "SQLite", icon: SQLite, cat: "backend", level: "Intermediate" },
    { name: "PostgreSQL", icon: PostgreSQL, cat: "backend", level: "Intermediate" },
    { name: "MongoDB", icon: Mongo, cat: "backend", level: "Intermediate" },
  ];

  const filtered = category === "all" 
    ? technologies 
    : technologies.filter((t) => t.cat === category);

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "30px" }} className="g-3">
      {filtered.map((tech, index) => (
        <Col xs={4} sm={3} md={2} className="tech-icons" key={index}>
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip id={`tooltip-${index}`}>{`${tech.name} (${tech.level})`}</Tooltip>}
          >
            <div className="terminal-tech-card text-center p-3">
              <img src={tech.icon} alt={tech.name} className="img-fluid tech-icon-img mb-2" />
              <div className="tech-icons-text font-monospace small">{tech.name}</div>
            </div>
          </OverlayTrigger>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;