
import React, { useState, useEffect } from "react";
import "./Dashboard.css";

import Realms from "./Realm";
import Lessons from "./Lessons";
import Settings from "./Settings";
import Leaderboard from "./Leaderboard";

import { authClient } from "./api";

function Dashboard({ onLogout }) {
  const [activePage, setActivePage] = useState("Home");
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // LOAD LOGGED-IN USER
  useEffect(() => {
    async function loadUser() {
      try {
        const userData = await authClient.getMe();
        setUser(userData);
      } catch (error) {
        console.error("Could not load user:", error);
      } finally {
        setLoadingUser(false);
      }
    }

    loadUser();
  }, []);

  const userName =
    user?.full_name ||
    user?.name ||
    user?.username ||
    "Learner";

  const firstName = userName.split(" ")[0];

  // MAIN SIDEBAR
  const menuItems = [
    { name: "Home", icon: "⌂" },
    { name: "Realms", icon: "◇" },
    { name: "Lessons", icon: "📚" },
    { name: "Leaderboard", icon: "📈" },
    { name: "Settings", icon: "⚙" }
  ];

  // SAMPLE LESSONS
  const lessons = [
    {
      title: "Introduction to Programming",
      xp: 200,
      icon: "💻",
      color: "blue"
    },
    {
      title: "Web Development Fundamentals",
      xp: 300,
      icon: "⌨",
      color: "purple"
    },
    {
      title: "UI/UX Design Basics",
      xp: 300,
      icon: "🎨",
      color: "dark"
    }
  ];

  // SAMPLE LEARNER RANKING
  const learners = [
    { name: "Learner 001", xp: "64,670" },
    { name: "Learner 002", xp: "52,430" },
    { name: "Learner 003", xp: "49,600" },
    { name: "Learner 004", xp: "42,880" },
    { name: "Learner 005", xp: "32,600" },
    { name: "Learner 006", xp: "28,450" },
    { name: "Learner 007", xp: "17,940" },
    { name: "Learner 008", xp: "14,560" },
    { name: "Learner 009", xp: "12,760" }
  ];

  const filteredLessons = lessons.filter((lesson) =>
    lesson.title.toLowerCase().includes(search.toLowerCase())
  );

  // NAVIGATION
  function navigateTo(page) {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // LOGOUT
  async function handleSignOut() {
    try {
      await authClient.logout();
      onLogout?.();
    } catch (error) {
      console.error("Logout failed:", error);
      alert(error.message || "Could not sign out. Please try again.");
    }
  }

  // PAGE CONTENT
  function renderPage() {
    switch (activePage) {
      case "Home":
        return (
          <div className="dashboard-grid">

            <section className="welcome-card">
              <div>
                <h1>
                  Welcome Back, {loadingUser ? "..." : firstName}!
                </h1>

                <p>
                  Keep learning, keep growing.
                  Your next level is one step away!
                </p>

                <button
                  className="gradient-btn"
                  onClick={() => navigateTo("Lessons")}
                >
                  Start Learning →
                </button>
              </div>

              <div className="welcome-art">
                <span>💻</span>
                <p>YOUR LEARNING JOURNEY</p>
              </div>
            </section>

            <section className="xp-card">
              <div className="level-badge">
                LEVEL {user?.level ?? 1}
              </div>

              <div>
                <h1>{user?.xp ?? 0} XP</h1>
                <h2>Level {user?.level ?? 1}</h2>
              </div>

              <div className="progress-bar">
                <div></div>
              </div>

              <p>400 XP needed for next level ⭐</p>
            </section>

            <section className="journey-card">
              <div>
                <h2>Start Journey</h2>
                <p>You're just getting started!</p>
              </div>

              <button
                className="gradient-btn"
                onClick={() => navigateTo("Lessons")}
              >
                Start Now →
              </button>

              <div className="journey-icon">📚</div>
            </section>

            <section className="quick-card">
              <h2>Quick Actions</h2>

              <button onClick={() => navigateTo("Lessons")}>
                ⚡ Start Lesson <span>›</span>
              </button>

              <button onClick={() => navigateTo("Lessons")}>
                ▣ Take a Quiz <span>›</span>
              </button>
            </section>

            <section className="recommended-card">
              <div className="section-heading">
                <h2>Recommended For You</h2>

                <button onClick={() => navigateTo("Lessons")}>
                  See all →
                </button>
              </div>

              <div className="lesson-grid">
                {filteredLessons.map((lesson, index) => (
                  <div
                    className={`lesson-card ${lesson.color}`}
                    key={index}
                  >
                    <span className="lesson-xp">
                      {lesson.xp} XP
                    </span>

                    <div className="lesson-icon">
                      {lesson.icon}
                    </div>

                    <h3>{lesson.title}</h3>

                    <button onClick={() => navigateTo("Lessons")}>
                      Start Lesson →
                    </button>
                  </div>
                ))}

                {filteredLessons.length === 0 && (
                  <p>No matching lessons found.</p>
                )}
              </div>
            </section>

            <section className="ranking-card">
              <div className="section-heading">
                <h2>Learner's Ranking</h2>

                <button onClick={() => navigateTo("Progress")}>
                  See all →
                </button>
              </div>

              {learners.map((learner, index) => (
                <div className="ranking-row" key={index}>
                  <span className="rank-number">
                    {index + 1}
                  </span>

                  <span className="learner-avatar">L</span>

                  <span className="learner-name">
                    {learner.name}
                  </span>

                  <span className="learner-xp">
                    {learner.xp} XP
                  </span>
                </div>
              ))}
            </section>

          </div>
        );

      case "Realms":
        return <Realms />;

      case "Lessons":
        return <Lessons />;

      case "Leaderboard":
        return <Leaderboard />;

      case "Settings":
      case "Appearance":
        return (
          <Settings
            onNavigate={navigateTo}
            onLogout={handleSignOut}
          />
        );

      case "Achievements":
      case "Progress":
      case "Badges":
        return (
          <section className="placeholder-page">
            <h2>{activePage}</h2>

            <p>
              Your {activePage.toLowerCase()} section is ready
              for its content.
            </p>

            <button
              className="gradient-btn"
              onClick={() => navigateTo("Home")}
            >
              Back to Home →
            </button>
          </section>
        );

      default:
        return (
          <section className="placeholder-page">
            <h2>{activePage}</h2>

            <button
              className="gradient-btn"
              onClick={() => navigateTo("Home")}
            >
              Back to Home →
            </button>
          </section>
        );
    }
  }

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <img src="/modoup-logo.png" alt="ModoUp Logo" />
          <h2>ModoUp</h2>
        </div>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ||
                (activePage === "Appearance" && item.name === "Settings")
                  ? "active"
                  : ""
              }`}
              onClick={() => navigateTo(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span>Learn. Connect. Grow.</span>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">

          <input
            type="text"
            placeholder="Search lessons, quizzes or topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />

          <div className="top-profile">

            <button
              className="notification"
              aria-label="View notifications"
              onClick={() => navigateTo("Progress")}
            >
              ♧
            </button>

            <span className="profile-icon">
              {loadingUser
                ? "..."
                : userName.charAt(0).toUpperCase()}
            </span>

            <span>
              {loadingUser ? "Loading..." : userName}
            </span>

          </div>

        </header>

        <h2 className="page-heading">{activePage}</h2>

        {renderPage()}

      </main>
    </div>
  );
}

export default Dashboard;