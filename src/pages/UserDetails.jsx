import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserById } from "../services/api";

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({});

  useEffect(() => {
    getUserById(id).then((res) => {
      setUser(res.data);
    });
  }, [id]);

  return (
    <section className="page-panel detail-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ? Back
      </button>

      <div className="detail-card">
        <div>
          <h2 className="user-detail-title">{user.name}</h2>
          <div className="user-detail-meta">
            <span>
              <strong>Email:</strong> {user.email}
            </span>
            <span>
              <strong>Phone:</strong> {user.phone}
            </span>
            <span>
              <strong>Website:</strong> {user.website}
            </span>
            <span>
              <strong>Company:</strong> {user.company?.name}
            </span>
            <span>
              <strong>City:</strong> {user.address?.city}
            </span>
          </div>
        </div>

        <div className="content-card">
          <h3>Profile summary</h3>
          <p className="detail-description">
            {user.name} is a user with the email address {user.email}. Browse their
            contact info, website, and company details in a clean, colorful layout.
          </p>
        </div>
      </div>
    </section>
  );
}

export default UserDetails;
