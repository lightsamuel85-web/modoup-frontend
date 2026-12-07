import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  BookOpen,
  BookMarked,
  BarChart3,
  GraduationCap,
  Play,
  CheckCircle2,
  Award,
  Sparkles,
  Layers,
  Smartphone,
  Component,
  Cpu,
  Plug,
  GitBranch,
  Hammer,
  Rocket,
  Trophy
} from "lucide-react";
import "./Realm.css";

const INITIAL_LESSONS = [
  {
    id: 1,
    number: 1,
    title: "HTML Basics",
    shortDescription: "Learn the structure of a web page.",
    iconType: "html",
    badge: "HTML",
    xpReward: 75,
    duration: "20 min",
    overview:
      "Understand how browsers parse HTML documents, structure content with semantic elements, and build accessible forms and links.",
    keyTopics: [
      "Document structure with doctype, head, and body",
      "Semantic tags like header, nav, main, article, and footer",
      "Links, lists, images, and accessible form inputs"
    ],
    practiceTask:
      "Create a clean profile page using semantic landmarks, an image with alt text, and a contact form."
  },
  {
    id: 2,
    number: 2,
    title: "CSS Styling",
    shortDescription: "Make your pages look amazing.",
    iconType: "css",
    badge: "CSS",
    xpReward: 75,
    duration: "25 min",
    overview:
      "Style layouts with selectors, the box model, Flexbox, and CSS Grid while using variables and typography cleanly.",
    keyTopics: [
      "Selectors, specificity, and the CSS box model",
      "Flexbox alignment and CSS Grid multi-column layouts",
      "Custom properties (CSS variables), spacing, and transitions"
    ],
    practiceTask:
      "Style a two-column feature showcase card grid with hover states and custom color tokens."
  },
  {
    id: 3,
    number: 3,
    title: "JavaScript Fundamentals",
    shortDescription: "Add interactivity to your website.",
    iconType: "js",
    badge: "JS",
    xpReward: 100,
    duration: "35 min",
    overview:
      "Write modern JavaScript using variables, functions, arrays, objects, array methods, and DOM event listeners.",
    keyTopics: [
      "const and let, arrow functions, and template literals",
      "Working with arrays (map, filter, find) and objects",
      "Selecting DOM elements and handling user events"
    ],
    practiceTask:
      "Build an interactive task filter that updates the displayed list as users type or click a filter."
  },
  {
    id: 4,
    number: 4,
    title: "React Basics",
    shortDescription: "Build dynamic user interfaces.",
    iconType: "react",
    badge: "JSX",
    xpReward: 100,
    duration: "30 min",
    overview:
      "Learn how React renders declarative UIs with JSX, splits interfaces into components, and passes data with props.",
    keyTopics: [
      "Writing declarative UIs with JSX expressions",
      "Creating reusable function components",
      "Passing props and rendering dynamic lists with keys"
    ],
    practiceTask:
      "Create a reusable LessonCard component and render a list of lessons from an array."
  },
  {
    id: 5,
    number: 5,
    title: "Tailwind CSS",
    shortDescription: "Style rapidly with utility-first classes.",
    iconType: "tailwind",
    badge: "UI",
    xpReward: 85,
    duration: "25 min",
    overview:
      "Speed up interface styling using utility classes for spacing, typography, borders, shadows, and responsive breakpoints.",
    keyTopics: [
      "Utility-first spacing, sizing, and color classes",
      "Hover, focus, and state variants",
      "Responsive prefixes (sm, md, lg) for mobile-first design"
    ],
    practiceTask:
      "Build a responsive pricing or course card using utility classes and state modifiers."
  },
  {
    id: 6,
    number: 6,
    title: "Responsive Web Design",
    shortDescription: "Adapt layouts smoothly to every screen size.",
    iconType: "responsive",
    badge: "RWD",
    xpReward: 85,
    duration: "30 min",
    overview:
      "Ensure web pages look crisp and usable across phones, tablets, and wide desktop monitors without horizontal overflow.",
    keyTopics: [
      "Mobile-first thinking and fluid sizing units",
      "Media queries and flexible grid/flex wrapping",
      "Readable font scales and touch-friendly tap targets"
    ],
    practiceTask:
      "Adapt a desktop dashboard grid into a single-column mobile layout with zero horizontal scroll."
  },
  {
    id: 7,
    number: 7,
    title: "React Components",
    shortDescription: "Structure scalable UI building blocks.",
    iconType: "components",
    badge: "ARCH",
    xpReward: 100,
    duration: "30 min",
    overview:
      "Organize complex pages into focused, maintainable components with clear responsibilities and clean prop interfaces.",
    keyTopics: [
      "Separating layout shells, cards, and interactive panels",
      "Lifting state up to share data between sibling components",
      "Composition patterns with children props"
    ],
    practiceTask:
      "Refactor a monolithic page into a header, sidebar, content panel, and modal component."
  },
  {
    id: 8,
    number: 8,
    title: "React Hooks",
    shortDescription: "Manage state and side effects cleanly.",
    iconType: "hooks",
    badge: "HOOKS",
    xpReward: 110,
    duration: "35 min",
    overview:
      "Master useState for interactive state, useEffect for side effects and storage sync, and patterns for clean hook logic.",
    keyTopics: [
      "State updates with useState and functional state setters",
      "Synchronizing with localStorage and document titles via useEffect",
      "Avoiding stale state and unnecessary re-renders"
    ],
    practiceTask:
      "Persist user preferences and completed items using useState and useEffect with localStorage."
  },
  {
    id: 9,
    number: 9,
    title: "API Integration",
    shortDescription: "Connect interfaces to external JSON data.",
    iconType: "api",
    badge: "JSON",
    xpReward: 110,
    duration: "35 min",
    overview:
      "Fetch structured data, handle loading, empty, and error states cleanly, and render real-looking dynamic feeds.",
    keyTopics: [
      "Async data flow and loading/error/empty UI states",
      "Parsing and normalizing structured data objects",
      "Displaying friendly feedback when requests fail"
    ],
    practiceTask:
      "Build a data viewer panel with loading indicators, error handling, and search filtering."
  },
  {
    id: 10,
    number: 10,
    title: "React Router",
    shortDescription: "Navigate between views seamlessly.",
    iconType: "router",
    badge: "NAV",
    xpReward: 100,
    duration: "25 min",
    overview:
      "Understand client-side navigation, active route states, nested views, and smooth transitions across multi-page apps.",
    keyTopics: [
      "Client-side view switching without full page reloads",
      "Highlighting active navigation links",
      "Navigating between overview and detail views"
    ],
    practiceTask:
      "Connect navigation links and detail view back buttons so users can move between views effortlessly."
  },
  {
    id: 11,
    number: 11,
    title: "Building Projects",
    shortDescription: "Combine skills into real applications.",
    iconType: "projects",
    badge: "BUILD",
    xpReward: 125,
    duration: "45 min",
    overview:
      "Plan features, structure state cleanly, polish UI states, and debug issues from start to finish on a full mini-app.",
    keyTopics: [
      "Breaking a project idea into small milestones",
      "Polishing spacing, contrast, and responsive behavior",
      "Testing edge cases like empty search results or resets"
    ],
    practiceTask:
      "Build an interactive learning tracker complete with search, filters, and saved progress."
  },
  {
    id: 12,
    number: 12,
    title: "Final Project",
    shortDescription: "Showcase your complete frontend mastery.",
    iconType: "final",
    badge: "CAPSTONE",
    xpReward: 185,
    duration: "60 min",
    overview:
      "Bring together layout, styling, interactivity, state persistence, and responsive polish in a capstone frontend project.",
    keyTopics: [
      "Cohesive visual design and clear information hierarchy",
      "Interactive workflows with persistent user state",
      "Responsive review across desktop, tablet, and mobile"
    ],
    practiceTask:
      "Complete your capstone frontend application and claim your Frontend Explorer realm reward."
  }
];

const INITIAL_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Frontend Development Realm Ready",
    detail: "All 12 lessons are unlocked and ready for you to explore.",
    time: "5m ago",
    unread: true
  },
  {
    id: "n2",
    title: "XP Milestone Bonus",
    detail: "Earn +50 bonus XP when you complete 5 lessons in this Realm.",
    time: "1h ago",
    unread: true
  },
  {
    id: "n3",
    title: "Progress Saved Locally",
    detail: "Your completed lessons and XP stay saved in this browser.",
    time: "Yesterday",
    unread: false
  }
];

const STORAGE_KEY = "modo_up_frontend_realm_state_v1";

function renderLessonTechBadge(iconType) {
  switch (iconType) {
    case "html":
      return (
        <div className="tech-badge tech-html" aria-hidden="true">
          <span>5</span>
        </div>
      );
    case "css":
      return (
        <div className="tech-badge tech-css" aria-hidden="true">
          <span>3</span>
        </div>
      );
    case "js":
      return (
        <div className="tech-badge tech-js" aria-hidden="true">
          <span>JS</span>
        </div>
      );
    case "react":
      return (
        <div className="tech-badge tech-react" aria-hidden="true">
          <Sparkles size={20} />
        </div>
      );
    case "tailwind":
      return (
        <div className="tech-badge tech-tailwind" aria-hidden="true">
          <Layers size={20} />
        </div>
      );
    case "responsive":
      return (
        <div className="tech-badge tech-responsive" aria-hidden="true">
          <Smartphone size={20} />
        </div>
      );
    case "components":
      return (
        <div className="tech-badge tech-components" aria-hidden="true">
          <Component size={20} />
        </div>
      );
    case "hooks":
      return (
        <div className="tech-badge tech-hooks" aria-hidden="true">
          <Cpu size={20} />
        </div>
      );
    case "api":
      return (
        <div className="tech-badge tech-api" aria-hidden="true">
          <Plug size={20} />
        </div>
      );
    case "router":
      return (
        <div className="tech-badge tech-router" aria-hidden="true">
          <GitBranch size={20} />
        </div>
      );
    case "projects":
      return (
        <div className="tech-badge tech-projects" aria-hidden="true">
          <Hammer size={20} />
        </div>
      );
    case "final":
    default:
      return (
        <div className="tech-badge tech-final" aria-hidden="true">
          <Rocket size={20} />
        </div>
      );
  }
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        startedIds: [1, 2],
        completedIds: [1, 2],
        xp: 150,
        milestoneFiveClaimed: false,
        realmCompleteClaimed: false
      };
    }
    const parsed = JSON.parse(raw);
    return {
      startedIds: Array.isArray(parsed.startedIds) ? parsed.startedIds : [],
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      xp: typeof parsed.xp === "number" ? parsed.xp : 0,
      milestoneFiveClaimed: Boolean(parsed.milestoneFiveClaimed),
      realmCompleteClaimed: Boolean(parsed.realmCompleteClaimed)
    };
  } catch {
    return {
      startedIds: [],
      completedIds: [],
      xp: 0,
      milestoneFiveClaimed: false,
      realmCompleteClaimed: false
    };
  }
}

function Realm({ onNavigate, onBack }) {
  const saved = loadSavedState();

  const [searchQuery, setSearchQuery] = useState("");
  const [startedIds, setStartedIds] = useState(saved.startedIds);
  const [completedIds, setCompletedIds] = useState(saved.completedIds);
  const [xp, setXp] = useState(saved.xp);
  const [milestoneFiveClaimed, setMilestoneFiveClaimed] = useState(
    saved.milestoneFiveClaimed
  );
  const [realmCompleteClaimed, setRealmCompleteClaimed] = useState(
    saved.realmCompleteClaimed
  );

  const [activeLessonId, setActiveLessonId] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [statusBanner, setStatusBanner] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          startedIds,
          completedIds,
          xp,
          milestoneFiveClaimed,
          realmCompleteClaimed
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    startedIds,
    completedIds,
    xp,
    milestoneFiveClaimed,
    realmCompleteClaimed
  ]);

  const totalLessons = INITIAL_LESSONS.length;
  const completedCount = completedIds.length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const filteredLessons = INITIAL_LESSONS.filter((lesson) =>
    lesson.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const activeLesson =
    activeLessonId !== null
      ? INITIAL_LESSONS.find((l) => l.id === activeLessonId) || null
      : null;

  function applyMilestoneBonuses(nextCompletedCount, currentXp) {
    let updatedXp = currentXp;
    let nextFiveClaimed = milestoneFiveClaimed;
    let nextAllClaimed = realmCompleteClaimed;
    const bonusMessages = [];

    if (nextCompletedCount >= 5 && !milestoneFiveClaimed) {
      updatedXp += 50;
      nextFiveClaimed = true;
      bonusMessages.push("+50 Bonus XP for completing 5 lessons!");
    }

    if (nextCompletedCount >= totalLessons && !realmCompleteClaimed) {
      updatedXp += 100;
      nextAllClaimed = true;
      bonusMessages.push("+100 Bonus XP for finishing the entire Realm!");
    }

    setXp(updatedXp);
    setMilestoneFiveClaimed(nextFiveClaimed);
    setRealmCompleteClaimed(nextAllClaimed);

    if (bonusMessages.length > 0) {
      setStatusBanner(bonusMessages.join(" "));
    }
  }

  function handleBackButton() {
    setProfileOpen(false);
    setNotificationsOpen(false);

    if (activeLessonId !== null) {
      setActiveLessonId(null);
      setStatusBanner("Returned to Realm overview.");
      return;
    }

    if (typeof onBack === "function") {
      onBack();
      return;
    }

    if (typeof onNavigate === "function") {
      onNavigate("Home");
      return;
    }

    if (window.history.length > 1) {
      window.history.back();
    } else {
      setStatusBanner("You are at the main Realm view.");
    }
  }

  function handleNavigateTo(tabId) {
    setProfileOpen(false);
    setNotificationsOpen(false);
    if (typeof onNavigate === "function") {
      onNavigate(tabId);
    } else {
      setStatusBanner(`Switched view to ${tabId}.`);
    }
  }

  function handleOpenLesson(lessonId) {
    setActiveLessonId(lessonId);
    setProfileOpen(false);
    setNotificationsOpen(false);
  }

  function handleStartLesson(lesson, event) {
    if (event) {
      event.stopPropagation();
    }
    setActiveLessonId(lesson.id);
    setStartedIds((prev) =>
      prev.includes(lesson.id) ? prev : [...prev, lesson.id]
    );
    setStatusBanner(`Started "${lesson.title}".`);
  }

  function handleCompleteLesson(lesson) {
    const wasStarted = startedIds.includes(lesson.id);
    if (!wasStarted) {
      setStartedIds((prev) => [...prev, lesson.id]);
    }

    const alreadyCompleted = completedIds.includes(lesson.id);
    if (alreadyCompleted) {
      setStatusBanner(
        `"${lesson.title}" is already completed. Duplicate XP is not awarded.`
      );
      return;
    }

    const nextCompleted = [...completedIds, lesson.id];
    setCompletedIds(nextCompleted);

    const nextXpAfterLesson = xp + lesson.xpReward;
    setStatusBanner(
      `Completed "${lesson.title}" and earned +${lesson.xpReward} XP!`
    );
    applyMilestoneBonuses(nextCompleted.length, nextXpAfterLesson);
  }

  function handleToggleNotification(notifId) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, unread: false } : n))
    );
  }

  function handleMarkAllNotificationsRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  const circleRadius = 46;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset =
    circleCircumference - (progressPercent / 100) * circleCircumference;

  return (
    <div className="realm-shell">
      <header className="realm-topbar">
        <button
          type="button"
          className="topbar-back-btn"
          onClick={handleBackButton}
          aria-label="Go back"
          title="Go back"
        >
          <span className="back-arrow-char" aria-hidden="true">
            ⬅
          </span>
          <span>Back</span>
        </button>

        <div className="topbar-search">
          <Search size={17} className="search-icon" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons in Frontend Development..."
            aria-label="Search lessons by title"
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearchQuery("")}
            >
              Clear
            </button>
          )}
        </div>

        <div className="topbar-actions">
          <div className="notification-wrapper">
            <button
              type="button"
              className="icon-action-btn"
              onClick={() => {
                setNotificationsOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
            >
              <Bell size={19} />
              {unreadCount > 0 && (
                <span className="notification-dot">{unreadCount}</span>
              )}
            </button>

            {notificationsOpen && (
              <div className="dropdown-panel notifications-panel">
                <div className="dropdown-header">
                  <span>Notifications</span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      className="link-action-btn"
                      onClick={handleMarkAllNotificationsRead}
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <ul className="notification-list">
                  {notifications.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`notification-item ${
                          item.unread ? "unread" : ""
                        }`}
                        onClick={() => handleToggleNotification(item.id)}
                      >
                        <div className="notif-title-row">
                          <strong>{item.title}</strong>
                          <span>{item.time}</span>
                        </div>
                        <p>{item.detail}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="profile-wrapper">
            <button
              type="button"
              className="profile-trigger"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotificationsOpen(false);
              }}
              aria-expanded={profileOpen}
            >
              <div className="profile-avatar" aria-hidden="true">
                MU
              </div>
              <span className="profile-name">Learner</span>
              <ChevronDown size={16} />
            </button>

            {profileOpen && (
              <div className="dropdown-panel profile-panel">
                <div className="profile-summary">
                  <strong>Learner Profile</strong>
                  <span>
                    {xp} XP • {completedCount}/{totalLessons} Lessons
                  </span>
                </div>
                <button
                  type="button"
                  className="dropdown-menu-btn"
                  onClick={() => {
                    setActiveLessonId(null);
                    setProfileOpen(false);
                  }}
                >
                  Realm Overview
                </button>
                <button
                  type="button"
                  className="dropdown-menu-btn"
                  onClick={() => handleNavigateTo("Settings")}
                >
                  Account Settings
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="realm-main">
        {statusBanner && (
          <div className="status-banner" role="status">
            <span>{statusBanner}</span>
            <button
              type="button"
              className="status-dismiss-btn"
              onClick={() => setStatusBanner("")}
            >
              Dismiss
            </button>
          </div>
        )}

        <section className="realm-hero-card" aria-label="Realm overview">
          <div className="hero-icon-tile" aria-hidden="true">
            <span className="hero-code-brackets">&lt;/&gt;</span>
          </div>

          <div className="hero-details">
            <div className="hero-title-row">
              <h1>Frontend Development Realm</h1>
              <span className="beginner-badge">Beginner</span>
            </div>

            <p className="hero-description">
              Learn the fundamentals of modern web development — HTML, CSS,
              JavaScript and more!
            </p>

            <div className="hero-meta-row">
              <span className="hero-meta-item">
                <BookMarked size={16} aria-hidden="true" />
                <span>{totalLessons} Lessons</span>
              </span>
              <span className="hero-meta-item">
                <BarChart3 size={16} aria-hidden="true" />
                <span>Beginner &rarr; Advanced</span>
              </span>
              <span className="hero-meta-item">
                <GraduationCap size={16} aria-hidden="true" />
                <span>24.5K Learners</span>
              </span>
            </div>
          </div>

          <div className="hero-illustration" aria-hidden="true">
            <div className="floating-pill pill-html">HTML</div>
            <div className="floating-pill pill-css">CSS</div>
            <div className="floating-pill pill-js">JS</div>
            <div className="laptop-mockup">
              <div className="laptop-screen">
                <span>&lt;/&gt;</span>
              </div>
              <div className="laptop-base" />
            </div>
          </div>
        </section>

        <div className="realm-workspace-grid">
          <section className="realm-contents-panel" aria-label="Realm contents">
            {activeLesson ? (
              <div className="lesson-detail-view">
                <button
                  type="button"
                  className="back-to-realm-btn"
                  onClick={() => setActiveLessonId(null)}
                >
                  <ArrowLeft size={16} />
                  <span>⬅ Back to Realm Overview</span>
                </button>

                <div className="detail-header-row">
                  {renderLessonTechBadge(activeLesson.iconType)}
                  <div>
                    <span className="detail-lesson-label">
                      Lesson {activeLesson.number} of {totalLessons} •{" "}
                      {activeLesson.duration} • +{activeLesson.xpReward} XP
                    </span>
                    <h2>{activeLesson.title}</h2>
                  </div>
                </div>

                <p className="detail-overview">{activeLesson.overview}</p>

                <div className="detail-section">
                  <h3>What You Will Cover</h3>
                  <ul className="detail-topic-list">
                    {activeLesson.keyTopics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <div className="detail-practice-box">
                  <h3>Hands-On Checkpoint</h3>
                  <p>{activeLesson.practiceTask}</p>
                </div>

                <div className="detail-actions">
                  <button
                    type="button"
                    className="primary-glow-btn"
                    onClick={() => handleStartLesson(activeLesson, null)}
                  >
                    <Play size={16} />
                    <span>
                      {startedIds.includes(activeLesson.id)
                        ? "Lesson Started"
                        : "Start Lesson"}
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`complete-lesson-btn ${
                      completedIds.includes(activeLesson.id) ? "completed" : ""
                    }`}
                    onClick={() => handleCompleteLesson(activeLesson)}
                  >
                    <CheckCircle2 size={17} />
                    <span>
                      {completedIds.includes(activeLesson.id)
                        ? "Completed"
                        : "Mark as Completed"}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="panel-top-header">
                  <div className="panel-title-group">
                    <BookOpen
                      size={20}
                      className="panel-icon"
                      aria-hidden="true"
                    />
                    <h2>Realm Contents</h2>
                  </div>

                  <button
                    type="button"
                    className="view-all-btn"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveLessonId(INITIAL_LESSONS[0].id);
                    }}
                  >
                    <span>View All Lessons</span>
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div className="lesson-rows">
                  {filteredLessons.length === 0 ? (
                    <div className="empty-lessons-box">
                      <p>No lessons match &ldquo;{searchQuery}&rdquo;.</p>
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => setSearchQuery("")}
                      >
                        Show All {totalLessons} Lessons
                      </button>
                    </div>
                  ) : (
                    filteredLessons.map((lesson) => {
                      const isCompleted = completedIds.includes(lesson.id);
                      const isStarted = startedIds.includes(lesson.id);
                      const isHighlighted = !isCompleted && lesson.id === 3;

                      return (
                        <div
                          key={lesson.id}
                          role="button"
                          tabIndex={0}
                          className={`lesson-row-card ${
                            isHighlighted ? "highlighted-row" : ""
                          } ${isCompleted ? "is-completed" : ""}`}
                          onClick={() => handleOpenLesson(lesson.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleOpenLesson(lesson.id);
                            }
                          }}
                        >
                          <div className="lesson-number-circle">
                            {lesson.number}
                          </div>

                          {renderLessonTechBadge(lesson.iconType)}

                          <div className="lesson-row-text">
                            <h3>{lesson.title}</h3>
                            <p>{lesson.shortDescription}</p>
                          </div>

                          <div className="lesson-row-right">
                            {isCompleted ? (
                              <span className="status-completed">
                                <CheckCircle2 size={16} />
                                <span>Completed</span>
                              </span>
                            ) : (
                              <button
                                type="button"
                                className="start-lesson-btn"
                                onClick={(e) => handleStartLesson(lesson, e)}
                              >
                                <Play size={14} fill="currentColor" />
                                <span>
                                  {isStarted ? "Continue Lesson" : "Start Lesson"}
                                </span>
                              </button>
                            )}

                            <ChevronRight
                              size={18}
                              className="row-chevron"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </>
            )}
          </section>

          <aside
            className="realm-sidebar-panels"
            aria-label="Progress and rewards"
          >
            <div className="progress-card">
              <h2>Your Progress</h2>

              <div className="circular-progress-wrap">
                <svg
                  className="progress-ring"
                  width="124"
                  height="124"
                  viewBox="0 0 124 124"
                  aria-label={`${progressPercent}% completed`}
                >
                  <defs>
                    <linearGradient
                      id="modoProgressGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                  <circle
                    className="progress-ring-track"
                    cx="62"
                    cy="62"
                    r={circleRadius}
                    strokeWidth="11"
                  />
                  <circle
                    className="progress-ring-fill"
                    cx="62"
                    cy="62"
                    r={circleRadius}
                    strokeWidth="11"
                    strokeDasharray={circleCircumference}
                    strokeDashoffset={strokeDashoffset}
                    transform="rotate(-90 62 62)"
                  />
                </svg>
                <div className="progress-center-label">
                  <span>{progressPercent}%</span>
                </div>
              </div>

              <div className="progress-count-text">
                <strong>
                  {completedCount} / {totalLessons}
                </strong>
                <span>Lessons Completed</span>
              </div>

              <div className="xp-pill-row">
                <span className="xp-label">Total XP Earned</span>
                <span className="xp-value">{xp} XP</span>
              </div>
            </div>

            <div className="rewards-card">
              <div className="rewards-header">
                <Trophy size={20} className="trophy-icon" aria-hidden="true" />
                <h2>Realm Rewards</h2>
              </div>

              <div className="reward-milestone-list">
                <div
                  className={`reward-item ${
                    completedCount >= 5 ? "unlocked" : ""
                  }`}
                >
                  <div
                    className={`reward-check ${
                      completedCount >= 5 ? "checked" : ""
                    }`}
                  >
                    {completedCount >= 5 && <CheckCircle2 size={15} />}
                  </div>
                  <div className="reward-copy">
                    <strong>Complete 5 Lessons</strong>
                    <span>+ 50 XP</span>
                  </div>
                </div>

                <div
                  className={`reward-item ${
                    completedCount >= totalLessons ? "unlocked" : ""
                  }`}
                >
                  <div
                    className={`reward-check ${
                      completedCount >= totalLessons ? "checked" : ""
                    }`}
                  >
                    {completedCount >= totalLessons && <CheckCircle2 size={15} />}
                  </div>
                  <div className="reward-copy">
                    <strong>Finish the Realm</strong>
                    <span>+ 100 XP</span>
                  </div>
                </div>

                <div
                  className={`reward-item ${
                    completedCount >= 1 ? "unlocked" : ""
                  }`}
                >
                  <Award size={18} className="badge-medal-icon" />
                  <div className="reward-copy">
                    <strong>Frontend Explorer Badge</strong>
                    <span>
                      {completedCount >= totalLessons
                        ? "Mastered"
                        : completedCount >= 1
                        ? "In Progress"
                        : "Locked"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="gift-box-decor" aria-hidden="true">
                <div className="gift-ribbon-v" />
                <div className="gift-ribbon-h" />
                <div className="gift-bow" />
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Realm;