
import { Container, Navbar } from "react-bootstrap";
import { FaAddressBook, FaUsers } from "react-icons/fa";
import { MdContacts } from "react-icons/md";

import UserList from "./components/UserList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar className="custom-navbar" expand="lg">
        <Container>
          <Navbar.Brand className="brand">
            <span className="brand-icon">
              <FaAddressBook />
            </span>
            ContactBook
          </Navbar.Brand>

          <div className="navbar-info">
            <FaUsers />
            <span>Personal Directory</span>
          </div>
        </Container>
      </Navbar>

      <main>
        <Container className="main-container">
          <div className="welcome-section">
            <div className="welcome-icon">
              <MdContacts />
            </div>

            <h1>My Contacts</h1>

            <p>
              Keep all your important connections organized
              in one place.
            </p>
          </div>

          <UserList />
        </Container>
      </main>

      <footer className="custom-footer">
        <Container>
          <p>
            © 2026 ContactBook. Built with React & Axios.
          </p>
        </Container>
      </footer>
    </div>
  );
}

export default App;
