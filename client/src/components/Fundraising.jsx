import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

function Fundraising() {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(null);
  const [campaignsData, setCampaignsData] = useState([]);

  useEffect(() => {
    if (t.fundraising?.campaigns) {
      // Load saved data from localStorage if it exists
      const updatedCampaigns = t.fundraising.campaigns.map((campaign) => {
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
      setCampaignsData(updatedCampaigns);
    }
  }, [t.fundraising]);

  if (!t.fundraising || campaignsData.length === 0) return null;

  const calculateProgress = (collected, goal) => {
    return Math.min((collected / goal) * 100, 100);
  };

  const formatCurrency = (amount, currency) => {
    if (amount >= 1000) {
      return `${currency}${(amount / 1000).toFixed(0)}K`;
    }
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section id="fundraising" className="fundraising-uossm">
      <div className="container">
        <div className="fundraising-header">
          <h2 className="fundraising-title">{t.fundraising.title}</h2>
          <p className="fundraising-lede">{t.fundraising.lede}</p>
        </div>

        <div className="campaigns-grid-uossm">
          {campaignsData.map((campaign) => {
            const progress = calculateProgress(campaign.collected, campaign.goal);

            return (
              <div key={campaign.id} className="campaign-card-uossm">
                {/* Campaign Image Container */}
                <div
                  className="campaign-image-uossm"
                  style={{
                    backgroundImage: `url('${campaign.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {campaign.badge && (
                    <div className={`campaign-badge badge-${campaign.badge.toLowerCase()}`}>
                      {campaign.badge}
                    </div>
                  )}
                </div>

                {/* Campaign Content */}
                <div className="campaign-body-uossm">
                  {/* Title */}
                  <h3 className="campaign-title-uossm">{campaign.title}</h3>

                  {/* Location */}
                  <div className="campaign-location-uossm">
                    <span className="location-pin">📍</span>
                    <span>{campaign.location}</span>
                  </div>

                  {/* Description */}
                  <p className="campaign-description-uossm">{campaign.description}</p>

                  {/* Funding Amount Display */}
                  <div className="funding-display-uossm">
                    <span className="amount-collected-uossm">
                      {formatCurrency(campaign.collected, campaign.currency)}
                    </span>
                    <span className="amount-of-uossm">
                      of {formatCurrency(campaign.goal, campaign.currency)}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="progress-bar-uossm">
                    <div
                      className="progress-bar-fill-uossm"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {/* Donate Now Button */}
                  <a
                    href={campaign.donationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="donate-button-uossm"
                  >
                    {t.donate}
                  </a>

                  {/* Info and Share Buttons */}
                  <div className="action-buttons-uossm">
                    <button
                      className="info-button-uossm"
                      onClick={() =>
                        setExpanded(expanded === campaign.id ? null : campaign.id)
                      }
                      aria-expanded={expanded === campaign.id}
                    >
                      <span className="button-icon">ℹ</span>
                      Info
                    </button>
                    <button 
                      className="share-button-uossm"
                      onClick={() => {
                        const shareText = `${campaign.title} - ${campaign.description}\n\nSupport this campaign: ${campaign.donationLink}`;
                        if (navigator.share) {
                          navigator.share({
                            title: campaign.title,
                            text: shareText,
                            url: window.location.href
                          });
                        } else {
                          // Fallback: copy to clipboard
                          navigator.clipboard.writeText(shareText);
                          alert('Campaign details copied to clipboard!');
                        }
                      }}
                    >
                      <span className="button-icon">↗</span>
                      Share
                    </button>
                  </div>

                  {/* Expanded Details */}
                  {expanded === campaign.id && (
                    <div className="campaign-details-uossm">
                      <div className="details-content">
                        <h4>Overview</h4>
                        <p>{campaign.details}</p>

                        <h4>Impact</h4>
                        <p>{campaign.impact}</p>

                        {campaign.keyPoints && (
                          <>
                            <h4>Key Details</h4>
                            <ul>
                              {campaign.keyPoints.map((point, idx) => (
                                <li key={idx}>{point}</li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Fundraising;
