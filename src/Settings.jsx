import React, { useState } from "react";
import "./Settings.css";
import { useTheme } from "./ThemeContext";

function Settings({ onNavigate, onLogout }) {
  const { theme, setTheme } = useTheme();

  const [notifications, setNotifications] = useState(() => {
    return localStorage.getItem("modoupNotifications") === "true";
  });

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("modoupLanguage") || "English";
  });

  // CHANGE THE GLOBAL THEME
  function toggleTheme() {
    setTheme(theme === "Light" ? "Dark" : "Light");
  }

  // SAVE NOTIFICATION PREFERENCE
  function toggleNotifications() {
    const newValue = !notifications;

    setNotifications(newValue);
    localStorage.setItem("modoupNotifications", String(newValue));
  }

  // SAVE LANGUAGE PREFERENCE
  function handleLanguageChange(event) {
    const newLanguage = event.target.value;

    setLanguage(newLanguage);
    localStorage.setItem("modoupLanguage", newLanguage);
  }

  return (
    <div className="settings-page">

      <div className="settings-heading">
        <div>
          <h1>Settings</h1>
          <p>Personalize your experience and manage your account.</p>
        </div>

        <div className="signin-notice">
          <span>ⓘ</span>
          Your ModoUp settings
        </div>
      </div>

      <div className="settings-layout">

        <div className="settings-left">

          {/* ACCOUNT */}
          <div className="account-card">

            <div className="account-icon">
              
            </div>

            <div className="account-info">
              <h2>Your Account</h2>

              <p>
                Manage your ModoUp session and preferences.
              </p>

              <div className="account-buttons">
                <button
                  className="signin-btn"
                  onClick={onLogout}
                >
                  Sign Out
                </button>
              </div>
            </div>

          </div>

          {/* PREFERENCES */}
          <div className="preferences-card">

            <h2>⚙ Preferences</h2>

            <p>
              Customize how ModoUp looks and works for you.
            </p>

            {/* THEME SWITCH */}
            <div className="preference-row">

              <div className="preference-info">
                <span className="preference-icon">
                  {theme === "Dark" ? "🌙" : "☀️"}
                </span>

                <div>
                  <h3>Theme</h3>

                  <p>
                    Current theme: {theme}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className={`toggle-switch ${theme === "Dark" ? "active" : ""}`}
                onClick={toggleTheme}
                aria-label="Toggle dark and light theme"
                aria-pressed={theme === "Dark"}
              >
                <span></span>
              </button>

            </div>

            {/* NOTIFICATIONS */}
            <div className="preference-row">

              <div className="preference-info">
                <span className="preference-icon">🔔</span>

                <div>
                  <h3>Notifications</h3>

                  <p>
                    {notifications ? "Enabled" : "Disabled"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className={`toggle-switch ${notifications ? "active" : ""}`}
                onClick={toggleNotifications}
                aria-label="Toggle notifications"
                aria-pressed={notifications}
              >
                <span></span>
              </button>

            </div>

            {/* LANGUAGE */}
            <div className="preference-row">

              <div className="preference-info">
                <span className="preference-icon">🌐</span>

                <div>
                  <h3>Language</h3>
                  <p>Select your language.</p>
                </div>
              </div>

              <select
                value={language}
                onChange={handleLanguageChange}
              >
                <option>English</option>
                <option>French</option>
                <option>Spanish</option>
              </select>

            </div>

          </div>

        </div>

        <div className="settings-right">

          {/* QUICK ACCESS */}
          <div className="quick-access-card">

            <h2>⚡ Quick Access</h2>

            <div className="quick-access-grid">

              <button
                type="button"
                className="quick-item"
                onClick={() => onNavigate("Achievements")}
              >
                <span>🏆</span>
                <p>Achievements</p>
              </button>

              <button
                type="button"
                className="quick-item"
                onClick={() => onNavigate("Progress")}
              >
                <span>📊</span>
                <p>Progress</p>
              </button>

              <button
                type="button"
                className="quick-item"
                onClick={() => onNavigate("Badges")}
              >
                <span>🛡️</span>
                <p>Badges</p>
              </button>

              <button
                type="button"
                className="quick-item"
                onClick={() => onNavigate("Appearance")}
              >
                <span>🎨</span>
                <p>Appearance</p>
              </button>

            </div>

          </div>

          {/* ABOUT */}
          <div className="about-card">

            <h2>ⓘ About ModoUp</h2>

            <div className="about-content">

              <p className="about-tagline">
                Learn. Connect. Grow.
              </p>

              <img
                src="/modoup-logo.png"
                alt="ModoUp Logo"
                className="about-logo"
              />

              <h3>ModoUp v1.0.0</h3>

              <p className="about-description">
                Building a smarter learning community.
              </p>

            </div>

            <div className="about-links">
              <button onClick={() => onNavigate("Community")}>
                ❔ Help
              </button>

              <button onClick={() => onNavigate("Community")}>
                ▤ Terms
              </button>

              <button onClick={() => onNavigate("Community")}>
                🛡 Privacy
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;