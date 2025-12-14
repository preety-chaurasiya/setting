import React from "react";
import { useNavigate } from "react-router-dom";
import "./Setting_components.css";

const SettingsPage = ({ user, quickActions, sections, onLogout }) => {
  return (
    <div className="settings">

      {/* USER INFO */}
      <div className="user-box">
        <div className="user-avatar">{user.avatar}</div>
        <div>
          <h3>{user.name}</h3>
          <p>{user.phone}</p>
        </div>
      </div>

      {/* SECTIONS */}
      {sections.map((section, index) => (
        <Section key={index} title={section.title}>
          {section.items.map((row, i) => (
            <Row
              key={i}
              row={row}
              user={user}   // 👈 pass user
            />
          ))}
        </Section>
      ))}

      <button className="logout" onClick={onLogout}>
        Log Out
      </button>
    </div>
  );
};

/* ---------- ROW ---------- */
const Row = ({ row, user }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (row.path) {
      navigate(row.path, { state: { user } }); // 👈 send user
    }
  };

  return (
    <div
      className="row"
      onClick={handleClick}
      style={{ cursor: row.path ? "pointer" : "default" }}
    >
      <div className="row-left">
        <row.icon size={18} />
        <div>
          <p>{row.title}</p>
          {row.subtitle && <small>{row.subtitle}</small>}
        </div>
      </div>
      <span>›</span>
    </div>
  );
};

const Section = ({ title, children }) => (
  <>
    <h4 className="section-title">{title}</h4>
    <div className="card">{children}</div>
  </>
);

export default SettingsPage;
