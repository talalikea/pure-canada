import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "../styles/EditFundraising.css";

// Password for accessing the edit panel
const ADMIN_PASSWORD = "pureca2026";

function EditFundraising() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [campaigns, setCampaigns] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  // Load campaigns from content
  useEffect(() => {
    if (t.fundraising?.campaigns) {
      // Load campaigns with any saved data from localStorage
      const campaignsWithSaved = t.fundraising.campaigns.map((campaign) => {
        const saved = localStorage.getItem(`campaign_${campaign.id}`);
        if (saved) {
          try {
            const data = JSON.parse(saved);
            return { ...campaign, ...data };
          } catch {
            return campaign;
          }
        }
        return campaign;
      });
      setCampaigns(campaignsWithSaved);
    }
  }, [t]);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (passwordInput === ADMIN_PASSWORD) {
        setIsAuthenticated(true);
        setPasswordError("");
        setPasswordInput("");
        setLoading(false);
      } else {
        setPasswordError("Incorrect password. Please try again.");
        setPasswordInput("");
        setLoading(false);
      }
    }, 300);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/");
  };

  const handleEditClick = (campaign) => {
    setEditingId(campaign.id);
    setEditForm({
      collected: campaign.collected,
      goal: campaign.goal,
      studentsSupported: campaign.studentsSupported,
      studentGoal: campaign.studentGoal,
      badge: campaign.badge,
      description: campaign.description,
      details: campaign.details,
      impact: campaign.impact,
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: ["collected", "goal", "studentsSupported", "studentGoal"].includes(name)
        ? Number(value) || 0
        : value,
    }));
  };

  const handleSave = async (campaignId) => {
    setLoading(true);
    try {
      // Save to localStorage
      const updateKey = `campaign_${campaignId}`;
      localStorage.setItem(updateKey, JSON.stringify(editForm));

      // Update local state
      setCampaigns((prev) =>
        prev.map((c) =>
          c.id === campaignId
            ? {
                ...c,
                collected: editForm.collected,
                goal: editForm.goal,
                studentsSupported: editForm.studentsSupported,
                studentGoal: editForm.studentGoal,
                badge: editForm.badge,
                description: editForm.description,
                details: editForm.details,
                impact: editForm.impact,
              }
            : c
        )
      );

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      setEditingId(null);
    } catch (error) {
      console.error("Error saving campaign:", error);
      setPasswordError("Error saving changes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  if (!isAuthenticated) {
    return (
      <div className="edit-fundraising-container">
        <div className="edit-login-wrapper">
          <div className="edit-login-card">
            <div className="edit-login-header">
              <div className="edit-lock-icon">🔐</div>
              <h1>Admin Access</h1>
              <p>Fundraising Management</p>
            </div>

            <form onSubmit={handlePasswordSubmit} className="edit-login-form">
              <div className="edit-form-group">
                <label htmlFor="admin-password">
                  Enter Administrator Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  autoFocus
                  disabled={loading}
                  className={passwordError ? "error" : ""}
                />
                {passwordError && (
                  <div className="edit-error-message">
                    <span className="error-icon">⚠️</span>
                    {passwordError}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="edit-login-button"
                disabled={loading || !passwordInput}
              >
                {loading ? "Authenticating..." : "Login"}
              </button>
            </form>

            <div className="edit-login-footer">
              <button
                className="edit-back-button"
                onClick={() => navigate("/")}
                type="button"
              >
                ← Back to Home
              </button>
            </div>

            <div className="edit-security-info">
              <p>
                <strong>Security Notice:</strong> This is a password-protected
                admin panel. Only authorized personnel should have access to
                this password.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-fundraising-container">
      <div className="edit-fundraising-wrapper">
        {/* Header */}
        <div className="edit-fundraising-header">
          <div className="edit-header-content">
            <h1>Fundraising Campaign Manager</h1>
            <p>Manage and update campaign goals and progress</p>
          </div>
          <div className="edit-header-actions">
            <button
              className="edit-logout-button"
              onClick={handleLogout}
              title="Logout and return to homepage"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Success Message */}
        {saved && (
          <div className="edit-success-banner">
            <span className="success-icon">✓</span>
            Changes saved successfully!
          </div>
        )}

        {/* Campaigns List */}
        <div className="edit-campaigns-list">
          {campaigns.length === 0 ? (
            <div className="edit-empty-state">
              <p>No campaigns found. Please check your data.</p>
            </div>
          ) : (
            campaigns.map((campaign) => (
              <div key={campaign.id} className="edit-campaign-card">
                {editingId === campaign.id ? (
                  // Edit Mode
                  <div className="edit-form-container">
                    <h2>{campaign.title}</h2>

                    <div className="edit-form-section">
                      <h3>Funding Progress</h3>
                      <div className="edit-form-row">
                        <div className="edit-form-group">
                          <label htmlFor={`collected-${campaign.id}`}>
                            Amount Collected (CA$)
                          </label>
                          <input
                            id={`collected-${campaign.id}`}
                            type="number"
                            name="collected"
                            value={editForm.collected}
                            onChange={handleInputChange}
                            min="0"
                            step="1"
                            disabled={loading}
                          />
                        </div>

                        <div className="edit-form-group">
                          <label htmlFor={`goal-${campaign.id}`}>
                            Goal Amount (CA$)
                          </label>
                          <input
                            id={`goal-${campaign.id}`}
                            type="number"
                            name="goal"
                            value={editForm.goal}
                            onChange={handleInputChange}
                            min="0"
                            step="1"
                            disabled={loading}
                          />
                        </div>
                      </div>

                      {editForm.goal > 0 && (
                        <div className="edit-progress-preview">
                          <div className="edit-progress-info">
                            Progress:{" "}
                            <strong>
                              {Math.round(
                                (editForm.collected / editForm.goal) * 100
                              )}
                              %
                            </strong>
                            ({editForm.collected} / {editForm.goal})
                          </div>
                          <div className="edit-progress-bar">
                            <div
                              className="edit-progress-fill"
                              style={{
                                width: `${Math.min(
                                  (editForm.collected / editForm.goal) * 100,
                                  100
                                )}%`,
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="edit-form-section">
                      <h3>Students Impact</h3>
                      <div className="edit-form-row">
                        <div className="edit-form-group">
                          <label htmlFor={`supported-${campaign.id}`}>
                            Students Currently Supported
                          </label>
                          <input
                            id={`supported-${campaign.id}`}
                            type="number"
                            name="studentsSupported"
                            value={editForm.studentsSupported}
                            onChange={handleInputChange}
                            min="0"
                            disabled={loading}
                          />
                        </div>

                        <div className="edit-form-group">
                          <label htmlFor={`goal-students-${campaign.id}`}>
                            Student Goal
                          </label>
                          <input
                            id={`goal-students-${campaign.id}`}
                            type="number"
                            name="studentGoal"
                            value={editForm.studentGoal}
                            onChange={handleInputChange}
                            min="0"
                            disabled={loading}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="edit-form-section">
                      <h3>Campaign Details</h3>
                      <div className="edit-form-group">
                        <label htmlFor={`badge-${campaign.id}`}>
                          Status Badge
                        </label>
                        <select
                          id={`badge-${campaign.id}`}
                          name="badge"
                          value={editForm.badge}
                          onChange={handleInputChange}
                          disabled={loading}
                        >
                          <option value="ACTIVE">ACTIVE</option>
                          <option value="NEW">NEW</option>
                          <option value="RESTORE">RESTORE</option>
                        </select>
                      </div>

                      <div className="edit-form-group">
                        <label htmlFor={`description-${campaign.id}`}>
                          Short Description
                        </label>
                        <textarea
                          id={`description-${campaign.id}`}
                          name="description"
                          value={editForm.description}
                          onChange={handleInputChange}
                          rows="3"
                          disabled={loading}
                        />
                      </div>

                      <div className="edit-form-group">
                        <label htmlFor={`details-${campaign.id}`}>
                          Overview Details
                        </label>
                        <textarea
                          id={`details-${campaign.id}`}
                          name="details"
                          value={editForm.details}
                          onChange={handleInputChange}
                          rows="4"
                          disabled={loading}
                        />
                      </div>

                      <div className="edit-form-group">
                        <label htmlFor={`impact-${campaign.id}`}>
                          Impact Statement
                        </label>
                        <textarea
                          id={`impact-${campaign.id}`}
                          name="impact"
                          value={editForm.impact}
                          onChange={handleInputChange}
                          rows="4"
                          disabled={loading}
                        />
                      </div>
                    </div>

                    <div className="edit-form-actions">
                      <button
                        className="edit-save-button"
                        onClick={() => handleSave(campaign.id)}
                        disabled={loading}
                      >
                        {loading ? "Saving..." : "Save Changes"}
                      </button>
                      <button
                        className="edit-cancel-button"
                        onClick={handleCancel}
                        disabled={loading}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="edit-campaign-view">
                    <div className="edit-campaign-header">
                      <h2>{campaign.title}</h2>
                      <div className="edit-campaign-badge">{campaign.badge}</div>
                    </div>

                    <div className="edit-campaign-info-grid">
                      <div className="edit-info-item">
                        <span className="edit-info-label">Collected</span>
                        <span className="edit-info-value">
                          CA${campaign.collected.toLocaleString()}
                        </span>
                      </div>

                      <div className="edit-info-item">
                        <span className="edit-info-label">Goal</span>
                        <span className="edit-info-value">
                          CA${campaign.goal.toLocaleString()}
                        </span>
                      </div>

                      <div className="edit-info-item">
                        <span className="edit-info-label">Progress</span>
                        <span className="edit-info-value">
                          {Math.round(
                            (campaign.collected / campaign.goal) * 100
                          )}
                          %
                        </span>
                      </div>

                      <div className="edit-info-item">
                        <span className="edit-info-label">Students</span>
                        <span className="edit-info-value">
                          {campaign.studentsSupported}/
                          {campaign.studentGoal}
                        </span>
                      </div>
                    </div>

                    <div className="edit-progress-bar">
                      <div
                        className="edit-progress-fill"
                        style={{
                          width: `${Math.min(
                            (campaign.collected / campaign.goal) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>

                    <p className="edit-campaign-description">
                      {campaign.description}
                    </p>

                    <button
                      className="edit-campaign-button"
                      onClick={() => handleEditClick(campaign)}
                      disabled={loading}
                    >
                      Edit Campaign
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer Info */}
        <div className="edit-footer-info">
          <p>
            💾 All changes are automatically saved to browser storage. For
            production, configure backend API for persistent storage.
          </p>
        </div>
      </div>
    </div>
  );
}

export default EditFundraising;
