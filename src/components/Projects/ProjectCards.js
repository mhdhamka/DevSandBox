import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { FiCode } from "react-icons/fi";

function ProjectCards(props) {
  return (
    <Card className="project-card-view h-100 d-flex flex-column justify-content-between position-relative" style={{ zIndex: 5 }}>
      <div>
        <Card.Img variant="top" src={props.imgPath} alt="card-img" />
        <Card.Body className="d-flex flex-column">
          {props.type && (
            <div className="mb-2">
              <Badge bg="info" className="text-dark fw-bold">
                {props.type}
              </Badge>
            </div>
          )}

          <Card.Title className="fw-bold">{props.title}</Card.Title>

          <Card.Text style={{ textAlign: "justify" }} className="small text-light mb-3">
            {props.description}
          </Card.Text>

          {/* Tech Tags */}
          {props.tags && props.tags.length > 0 && (
            <div className="d-flex flex-wrap gap-1 mb-2">
              {props.tags.map((tag, idx) => (
                <Badge key={idx} bg="secondary" className="fw-normal">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Hashtags */}
          {props.hashtags && props.hashtags.length > 0 && (
            <div className="d-flex flex-wrap gap-1 mb-3">
              {props.hashtags.map((hashtag, idx) => (
                <span key={idx} className="text-info extra-small" style={{ fontSize: "0.75rem" }}>
                  {hashtag}
                </span>
              ))}
            </div>
          )}
        </Card.Body>
      </div>

      {/* Buttons Footer */}
      <Card.Footer className="bg-transparent border-0 pt-0 pb-3 d-flex flex-wrap gap-2 justify-content-center">
        <Button 
          variant="primary" 
          href={props.ghLink} 
          target="_blank"
          className="d-flex align-items-center gap-1 btn-sm"
        >
          <BsGithub />
          {props.isBlog ? "Blog" : "GitHub"}
        </Button>

        {!props.isBlog && props.demoLink && (
          <Button
            variant="primary"
            href={props.demoLink}
            target="_blank"
            className="d-flex align-items-center gap-1 btn-sm"
          >
            <CgWebsite />
            Demo
          </Button>
        )}

        {/* View Code Snippet Trigger */}
        {props.onViewSnippet && (
          <Button
            variant="outline-info"
            size="sm"
            className="d-flex align-items-center gap-1"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              props.onViewSnippet();
            }}
          >
            <FiCode /> Snippet
          </Button>
        )}
      </Card.Footer>
    </Card>
  );
}

export default ProjectCards;