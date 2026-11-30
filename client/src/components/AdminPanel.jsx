import { useNavigate } from "react-router-dom";

function AdminPanel() {
  const navigate = useNavigate();

  return (
    <>
      {/* Admin Button - Links to protected edit page */}
      <button
        className="admin-toggle-btn"
        onClick={() => navigate("/edit-fundraising")}
        aria-label="Go to admin panel"
        title="Admin Access - Go to Edit Page"
      >
        🔐
      </button>
    </>
  );
}

export default AdminPanel;
