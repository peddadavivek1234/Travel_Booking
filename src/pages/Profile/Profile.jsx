import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaBell,
  FaCheck,
  FaChevronRight,
  FaEnvelope,
  FaGlobe,
  FaLock,
  FaMoon,
  FaSignOutAlt,
  FaSun,
  FaUser,
  FaUserCog,
  FaWallet,
} from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Profile.css";

const defaultProfile = {
  name: "TravelEase User",
  email: "",
  phone: "",
  location: "",
};

const defaultNotifications = {
  bookingUpdates: true,
  promotionalOffers: false,
  travelReminders: true,
  emailNotifications: true,
};

const Profile = () => {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(defaultProfile);
  const [notifications, setNotifications] = useState(defaultNotifications);
  const [theme, setTheme] = useState("light");
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [accountEmail, setAccountEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    const savedProfile = JSON.parse(
      localStorage.getItem("travelEaseProfile") || "null"
    );

    const savedNotifications = JSON.parse(
      localStorage.getItem("travelEaseNotifications") || "null"
    );

    const savedTheme = localStorage.getItem("travelEaseTheme") || "light";

    if (savedProfile) {
      setProfile(savedProfile);
      setAccountEmail(savedProfile.email || "");
    }

    if (savedNotifications) {
      setNotifications({
        ...defaultNotifications,
        ...savedNotifications,
      });
    }

    setTheme(savedTheme);
    document.documentElement.dataset.theme = savedTheme;
  }, []);

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfile((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleProfileSave = (event) => {
    event.preventDefault();

    if (!profile.name.trim()) {
      showMessage("Please enter your name.", "error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      showMessage("Please enter a valid email address.", "error");
      return;
    }

    if (profile.phone && !/^[0-9]{10}$/.test(profile.phone)) {
      showMessage("Phone number must contain 10 digits.", "error");
      return;
    }

    const updatedProfile = {
      ...profile,
      name: profile.name.trim(),
      email: profile.email.trim(),
    };

    localStorage.setItem(
      "travelEaseProfile",
      JSON.stringify(updatedProfile)
    );

    setProfile(updatedProfile);
    setAccountEmail(updatedProfile.email);
    setIsEditing(false);
    showMessage("Profile information saved successfully.");
  };

  const handleNotificationChange = (key) => {
    const updatedNotifications = {
      ...notifications,
      [key]: !notifications[key],
    };

    setNotifications(updatedNotifications);

    localStorage.setItem(
      "travelEaseNotifications",
      JSON.stringify(updatedNotifications)
    );

    showMessage("Notification preferences updated.");
  };

  const handleThemeChange = (selectedTheme) => {
    setTheme(selectedTheme);
    localStorage.setItem("travelEaseTheme", selectedTheme);
    document.documentElement.dataset.theme = selectedTheme;
    showMessage(`${selectedTheme === "dark" ? "Dark" : "Light"} theme enabled.`);
  };

  const handleAccountEmailSave = (event) => {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(accountEmail)) {
      showMessage("Please enter a valid account email.", "error");
      return;
    }

    const updatedProfile = {
      ...profile,
      email: accountEmail.trim(),
    };

    setProfile(updatedProfile);

    localStorage.setItem(
      "travelEaseProfile",
      JSON.stringify(updatedProfile)
    );

    showMessage("Account email updated successfully.");
  };

  const handlePasswordUpdate = (event) => {
    event.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      showMessage("Please complete all password fields.", "error");
      return;
    }

    if (newPassword.length < 8) {
      showMessage("New password must contain at least 8 characters.", "error");
      return;
    }

    if (newPassword !== confirmPassword) {
      showMessage("New password and confirmation do not match.", "error");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    showMessage(
      "Password form validated. Connect an authentication backend to change your real password."
    );
  };

  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to log out?");

    if (!confirmed) return;

    localStorage.removeItem("travelEaseUser");
    localStorage.removeItem("travelEaseLoggedIn");

    navigate("/");
  };

  const tabs = [
    { id: "profile", label: "Profile Information", icon: <FaUser /> },
    { id: "notifications", label: "Notifications", icon: <FaBell /> },
    { id: "appearance", label: "Appearance", icon: <FaSun /> },
    { id: "account", label: "Account Settings", icon: <FaUserCog /> },
  ];

  const notificationOptions = [
    {
      key: "bookingUpdates",
      title: "Booking Updates",
      description: "Receive confirmation and cancellation updates.",
    },
    {
      key: "promotionalOffers",
      title: "Promotional Offers",
      description: "Get special deals, discounts, and travel offers.",
    },
    {
      key: "travelReminders",
      title: "Travel Reminders",
      description: "Receive reminders about upcoming trips.",
    },
    {
      key: "emailNotifications",
      title: "Email Notifications",
      description: "Receive important updates through email.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="profile-settings-page">
        <div className="profile-settings-container">
          <section className="profile-page-heading">
            <div>
              <span>TRAVELEASE ACCOUNT</span>
              <h1>Profile & Settings</h1>
              <p>Manage your personal information and preferences.</p>
            </div>

            <Link to="/my-bookings" className="profile-bookings-link">
              <FaWallet /> My Bookings
            </Link>
          </section>

          <section className="profile-overview">
            <div className="profile-avatar">
              {profile.name?.trim().charAt(0).toUpperCase() || "T"}
            </div>

            <div className="profile-overview-info">
              <h2>{profile.name || "TravelEase User"}</h2>
              <p>{profile.email || "Add your email address"}</p>
              <span>
                <FaGlobe /> {profile.location || "Location not added"}
              </span>
            </div>

            <button
              type="button"
              className="profile-edit-shortcut"
              onClick={() => {
                setActiveTab("profile");
                setIsEditing(true);
                setMessage("");
              }}
            >
              Edit Profile <FaChevronRight />
            </button>
          </section>

          <div className="profile-settings-layout">
            <aside className="profile-sidebar">
              <div className="profile-sidebar-title">ACCOUNT SETTINGS</div>

              <nav className="profile-tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={activeTab === tab.id ? "active" : ""}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMessage("");
                    }}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    <FaChevronRight className="profile-tab-arrow" />
                  </button>
                ))}
              </nav>

              <button
                type="button"
                className="profile-logout-button"
                onClick={handleLogout}
              >
                <FaSignOutAlt />
                Logout
              </button>
            </aside>

            <section className="profile-settings-content">
              {message && (
                <div className={`profile-message ${messageType}`}>
                  {messageType === "success" && <FaCheck />}
                  {message}
                </div>
              )}

              {activeTab === "profile" && (
                <div className="profile-settings-section">
                  <div className="profile-section-heading">
                    <h2>Personal Information</h2>
                    <p>Update your profile details.</p>
                  </div>

                  <form onSubmit={handleProfileSave}>
                    <div className="profile-form-grid">
                      <div className="profile-form-field">
                        <label htmlFor="profileName">Full Name</label>
                        <input
                          id="profileName"
                          type="text"
                          name="name"
                          value={profile.name}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div className="profile-form-field">
                        <label htmlFor="profileEmail">Email Address</label>
                        <input
                          id="profileEmail"
                          type="email"
                          name="email"
                          value={profile.email}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                          placeholder="Enter your email"
                        />
                      </div>

                      <div className="profile-form-field">
                        <label htmlFor="profilePhone">Phone Number</label>
                        <input
                          id="profilePhone"
                          type="tel"
                          name="phone"
                          maxLength="10"
                          value={profile.phone}
                          onChange={(event) =>
                            setProfile((current) => ({
                              ...current,
                              phone: event.target.value.replace(/\D/g, ""),
                            }))
                          }
                          disabled={!isEditing}
                          placeholder="10-digit phone number"
                        />
                      </div>

                      <div className="profile-form-field">
                        <label htmlFor="profileLocation">Location</label>
                        <input
                          id="profileLocation"
                          type="text"
                          name="location"
                          value={profile.location}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                          placeholder="City, Country"
                        />
                      </div>
                    </div>

                    <div className="profile-form-actions">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            className="profile-secondary-button"
                            onClick={() => {
                              const saved = JSON.parse(
                                localStorage.getItem("travelEaseProfile") ||
                                  "null"
                              );

                              setProfile(saved || defaultProfile);
                              setIsEditing(false);
                              setMessage("");
                            }}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="profile-primary-button"
                          >
                            Save Changes
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="profile-primary-button"
                          onClick={() => {
                            setIsEditing(true);
                            setMessage("");
                          }}
                        >
                          Edit Information
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="profile-settings-section">
                  <div className="profile-section-heading">
                    <h2>Notification Preferences</h2>
                    <p>Choose which updates you want to receive.</p>
                  </div>

                  <div className="notification-options">
                    {notificationOptions.map((option) => (
                      <div className="notification-option" key={option.key}>
                        <div>
                          <h3>{option.title}</h3>
                          <p>{option.description}</p>
                        </div>

                        <button
                          type="button"
                          role="switch"
                          aria-checked={notifications[option.key]}
                          aria-label={`Toggle ${option.title}`}
                          className={`profile-toggle ${
                            notifications[option.key] ? "enabled" : ""
                          }`}
                          onClick={() =>
                            handleNotificationChange(option.key)
                          }
                        >
                          <span />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "appearance" && (
                <div className="profile-settings-section">
                  <div className="profile-section-heading">
                    <h2>Appearance</h2>
                    <p>Choose how TravelEase looks on your device.</p>
                  </div>

                  <div className="theme-options">
                    <button
                      type="button"
                      className={`theme-option ${
                        theme === "light" ? "selected" : ""
                      }`}
                      onClick={() => handleThemeChange("light")}
                    >
                      <div className="theme-preview light-preview">
                        <div className="preview-header" />
                        <div className="preview-content">
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                      <div className="theme-option-info">
                        <FaSun />
                        <span>Light Theme</span>
                      </div>
                      {theme === "light" && <FaCheck className="theme-check" />}
                    </button>

                    <button
                      type="button"
                      className={`theme-option ${
                        theme === "dark" ? "selected" : ""
                      }`}
                      onClick={() => handleThemeChange("dark")}
                    >
                      <div className="theme-preview dark-preview">
                        <div className="preview-header" />
                        <div className="preview-content">
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                      <div className="theme-option-info">
                        <FaMoon />
                        <span>Dark Theme</span>
                      </div>
                      {theme === "dark" && <FaCheck className="theme-check" />}
                    </button>
                  </div>

                  <p className="theme-description">
                    Your theme preference is saved in this browser and will be
                    applied when you revisit this page.
                  </p>
                </div>
              )}

              {activeTab === "account" && (
                <div className="profile-settings-section">
                  <div className="profile-section-heading">
                    <h2>Account Settings</h2>
                    <p>Manage your account email and security preferences.</p>
                  </div>

                  <form
                    className="account-settings-form"
                    onSubmit={handleAccountEmailSave}
                  >
                    <div className="profile-form-field">
                      <label htmlFor="accountEmail">Account Email</label>
                      <input
                        id="accountEmail"
                        type="email"
                        value={accountEmail}
                        onChange={(event) =>
                          setAccountEmail(event.target.value)
                        }
                        placeholder="Enter account email"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="profile-primary-button"
                    >
                      Update Email
                    </button>
                  </form>

                  <div className="account-divider" />

                  <form
                    className="account-settings-form"
                    onSubmit={handlePasswordUpdate}
                  >
                    <h3 className="account-subheading">
                      <FaLock /> Change Password
                    </h3>

                    <div className="profile-form-field">
                      <label htmlFor="currentPassword">Current Password</label>
                      <input
                        id="currentPassword"
                        type="password"
                        value={currentPassword}
                        onChange={(event) =>
                          setCurrentPassword(event.target.value)
                        }
                        placeholder="Enter current password"
                      />
                    </div>

                    <div className="profile-form-field">
                      <label htmlFor="newPassword">New Password</label>
                      <input
                        id="newPassword"
                        type="password"
                        value={newPassword}
                        onChange={(event) =>
                          setNewPassword(event.target.value)
                        }
                        placeholder="At least 8 characters"
                      />
                    </div>

                    <div className="profile-form-field">
                      <label htmlFor="confirmPassword">
                        Confirm New Password
                      </label>
                      <input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(event) =>
                          setConfirmPassword(event.target.value)
                        }
                        placeholder="Confirm your new password"
                      />
                    </div>

                    <button
                      type="submit"
                      className="profile-primary-button"
                    >
                      Update Password
                    </button>

                    <p className="account-demo-note">
                      Password changes are a frontend demonstration. A secure
                      authentication backend is required to update a real
                      account password.
                    </p>
                  </form>

                  <div className="account-divider" />

                  <div className="account-logout-section">
                    <div>
                      <h3>Logout from TravelEase</h3>
                      <p>
                        Return to the home page and end your current demo
                        session.
                      </p>
                    </div>

                    <button
                      type="button"
                      className="profile-logout-button"
                      onClick={handleLogout}
                    >
                      <FaSignOutAlt /> Logout
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Profile;
