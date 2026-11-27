
import { useState, useEffect } from "react";
import axios from "axios";

import {
  Container,
  Row,
  Col,
  Form,
  InputGroup,
  Spinner,
  Alert,
  Badge,
} from "react-bootstrap";

import {
  FaSearch,
  FaUsers,
  FaExclamationCircle,
  FaAddressBook,
} from "react-icons/fa";

import UserCard from "./UserCard";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );

        setUsers(response.data);
      } catch (err) {
        setError("Unable to retrieve contacts. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading-container">
        <Spinner animation="border" variant="primary" />
        <h5>Chargement des contacts…</h5>
        <p>Please wait while we retrieve your contacts.</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="error-alert">
        <FaExclamationCircle className="me-2" />
        {error}
      </Alert>
    );
  }

  return (
    <Container fluid className="user-list-container">

      {/* Statistics */}
      <Row className="mb-4">
        <Col md={4}>
          <div className="stat-card">
            <div className="stat-icon">
              <FaUsers />
            </div>

            <div>
              <h3>{users.length}</h3>
              <p>Total Contacts</p>
            </div>
          </div>
        </Col>

        <Col md={4}>
          <div className="stat-card">
            <div className="stat-icon purple">
              <FaAddressBook />
            </div>

            <div>
              <h3>{filteredUsers.length}</h3>
              <p>Displayed Contacts</p>
            </div>
          </div>
        </Col>
      </Row>

      {/* Search section */}
      <div className="contacts-header">
        <div>
          <h2>Contact Directory</h2>
          <p>Browse and find your contacts easily.</p>
        </div>

        <Badge bg="primary" className="contact-badge">
          {users.length} Contacts
        </Badge>
      </div>

      <InputGroup className="search-group mb-4">
        <InputGroup.Text>
          <FaSearch />
        </InputGroup.Text>

        <Form.Control
          type="text"
          placeholder="Search contacts by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </InputGroup>

      {/* Contact cards */}
      <Row>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <Col
              key={user.id}
              xs={12}
              md={6}
              lg={6}
              xl={4}
              className="mb-4"
            >
              <UserCard user={user} />
            </Col>
          ))
        ) : (
          <Col xs={12}>
            <div className="empty-state">
              <FaUsers />
              <h4>No contacts found</h4>
              <p>Try searching with another name.</p>
            </div>
          </Col>
        )}
      </Row>

    </Container>
  );
}

export default UserList;
