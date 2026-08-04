import React, { useState, useEffect } from "react";
import { Form, Button, Card, Spinner, Image, Row, Col } from "react-bootstrap";
import { FiGithub, FiUsers, FiBookOpen, FiCode, FiSearch } from "react-icons/fi";

function ApiPlayground({ defaultUsername = "mhdhamka" }) {
  const [username, setUsername] = useState(defaultUsername);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetch = async (targetUser) => {
    const userToFetch = targetUser || username;
    if (!userToFetch) return;

    setLoading(true);
    setError("");
    try {
      const res = await fetch(`https://api.github.com/users/${userToFetch}`);
      if (!res.ok) throw new Error("GitHub profile not found");
      const data = await res.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
      setUserData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleFetch(defaultUsername);
  }, [defaultUsername]);

  return (
    <Card className="bg-dark text-white border-secondary shadow-lg rounded-4 overflow-hidden p-3 p-md-4">
      <div className="mb-3">
        <h3 className="fw-bold mb-1">GitHub Live Profile & API Tester</h3>
        <p className="text-light opacity-75 small mb-0">
          Interactive live fetcher testing GitHub's REST API endpoint in real-time.
        </p>
      </div>

      {/* Search Bar */}
      <Form
        onSubmit={(e) => {
          e.preventDefault();
          handleFetch();
        }}
        className="d-flex gap-2 mb-2"
      >
        <Form.Control
          type="text"
          placeholder="Enter any GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="bg-secondary text-white border-0 shadow-none px-3"
        />
        <Button 
          type="submit" 
          variant="primary" 
          disabled={loading}
          className="d-flex align-items-center gap-2 px-4"
        >
          {loading ? <Spinner size="sm" animation="border" /> : <><FiSearch /> Fetch</>}
        </Button>
      </Form>

      {error && <p className="text-danger small mb-0 mt-2">⚠️ {error}</p>}

      {/* Profile Output */}
      {userData && (
        <Card className="bg-secondary text-white border-0 p-3 mt-3 rounded-3 shadow-sm">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-3">
            <Image
              src={userData.avatar_url}
              roundedCircle
              width={75}
              height={75}
              alt={userData.login}
              className="border border-light border-2"
            />
            <div className="flex-grow-1">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                <div>
                  <h5 className="mb-0 fw-bold">{userData.name || userData.login}</h5>
                  <span className="text-info small">@{userData.login}</span>
                </div>
                <Button
                  variant="outline-light"
                  size="sm"
                  href={userData.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="d-flex align-items-center gap-1"
                >
                  <FiGithub /> Visit Profile
                </Button>
              </div>

              {userData.bio && (
                <p className="small text-light opacity-75 mt-2 mb-2 fst-italic">
                  "{userData.bio}"
                </p>
              )}

              {/* Metrics */}
              <Row className="g-2 mt-1">
                <Col xs={6} sm={4}>
                  <div className="bg-dark p-2 rounded text-center border border-dark">
                    <span className="d-block small text-muted">
                      <FiBookOpen className="me-1 text-primary" /> Repos
                    </span>
                    <strong className="fs-6">{userData.public_repos}</strong>
                  </div>
                </Col>
                <Col xs={6} sm={4}>
                  <div className="bg-dark p-2 rounded text-center border border-dark">
                    <span className="d-block small text-muted">
                      <FiUsers className="me-1 text-info" /> Followers
                    </span>
                    <strong className="fs-6">{userData.followers}</strong>
                  </div>
                </Col>
                <Col xs={12} sm={4}>
                  <div className="bg-dark p-2 rounded text-center border border-dark">
                    <span className="d-block small text-muted">
                      <FiCode className="me-1 text-success" /> Gists
                    </span>
                    <strong className="fs-6">{userData.public_gists}</strong>
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        </Card>
      )}
    </Card>
  );
}

export default ApiPlayground;