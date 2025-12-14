import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Profile_components.css";

const Profile = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const userData = location.state?.user;

  const [formData, setFormData] = useState({
    name: userData?.name || "",
    phone: userData?.phone || "",
    email: userData?.email || "",
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Profile updated successfully");
  };

  const handleDelete = () => {
    setShowDeleteModal(false);
    alert("Account deleted successfully");
    // 👉 API call / logout logic here
  };

  return (
    <div className="profile-container">

      {/* HEADER */}
      <div className="profile-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          Back
        </button>
        <h2>Profile</h2>
      </div>

      {/* FORM */}
      <form className="profile-form" onSubmit={handleSubmit}>

        <label>Name <span>*</span></label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Mobile Number <span>*</span></label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your number"
        />

        <label>Email Address <span>*</span></label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        <small className="helper-text">
          We promise not to spam you
        </small>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>

      {/* DELETE ACCOUNT */}
      <div className="delete-section">
        <button
          className="delete-btn"
          onClick={() => setShowDeleteModal(true)} >
          Delete Account
        </button>
           <p>
            Deleting your account will remove all your orders,
            wallet amount and any active referral
        </p>
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>Sad to see you go 😢</h3>
            <p>
              Are you sure you want to delete your account?
              This action cannot be undone.
            </p>

            <div className="modal-actions">
              <button
                className="cancel-btn"
                onClick={() => setShowDeleteModal(false)}
              >
                No, Thank You
              </button>

              <button
                className="continue-btn"
                onClick={handleDelete}
              >
                Continue
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;
