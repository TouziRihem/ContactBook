
import { Card } from "react-bootstrap";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBuilding,
} from "react-icons/fa";

function UserCard({ user }) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Card className="contact-card h-100">
      <Card.Body>

        {/* Contact header */}
        <div className="contact-header">
          <div className="contact-avatar">
            {initials}
          </div>

          <div className="contact-name">
            <h5>{user.name}</h5>
            <span>Contact #{user.id}</span>
          </div>
        </div>

        <hr />

        {/* Contact information */}
        <div className="contact-info">

          <div className="info-item">
            <div className="info-icon email-icon">
              <FaEnvelope />
            </div>

            <div>
              <small>Email Address</small>
              <p>{user.email}</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon phone-icon">
              <FaPhone />
            </div>

            <div>
              <small>Phone Number</small>
              <p>{user.phone}</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon location-icon">
              <FaMapMarkerAlt />
            </div>

            <div>
              <small>City</small>
              <p>{user.address.city}</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon company-icon">
              <FaBuilding />
            </div>

            <div>
              <small>Company</small>
              <p>{user.company.name}</p>
            </div>
          </div>

        </div>
      </Card.Body>
    </Card>
  );
}

export default UserCard;
