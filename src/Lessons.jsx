import React, { useState } from "react";
import "./Lessons.css";

const TRACKS = [
  {
    id: "ui-ux",
    label: "UI/UX Designing",
    icon: "🎨",
    overview:
      "Learn how to research users, structure intuitive user flows, and design clean, accessible interfaces in tools like Figma.",
    lessons: [
      {
        title: "User Research & Empathy Mapping",
        duration: "25 min",
        level: "Beginner",
        summary:
          "Discover how to interview users, identify pain points, and map what users say, think, do, and feel before drawing screens.",
        keyPoints: [
          "Ask open-ended questions instead of leading users toward a feature.",
          "Group recurring frustrations into clear user personas and journey stages.",
          "Validate assumptions early with quick low-fidelity sketches."
        ],
        quiz: {
          question: "What is the best approach during a user interview?",
          options: [
            "Ask open-ended questions about how they currently solve problems",
            "Ask them to confirm that your new design is already great",
            "Skip interviews and only guess what users want"
          ],
          correctIndex: 0,
          explanation:
            "Open-ended questions uncover real habits and pain points without biasing the user's answer."
        }
      },
      {
        title: "Wireframing, Hierarchy & Visual Contrast",
        duration: "35 min",
        level: "Beginner",
        summary:
          "Use spacing, typography scale, and contrast so users immediately see primary actions and move smoothly through a task.",
        keyPoints: [
          "Keep primary CTAs visually distinct from secondary buttons.",
          "Maintain strong text-to-background contrast for readability and accessibility.",
          "Design consistent spacing grids so layouts stay balanced across screen sizes."
        ],
        quiz: {
          question: "Why is strong visual hierarchy and contrast important on a screen?",
          options: [
            "It hides all secondary actions from the user",
            "It helps users quickly spot key information and primary actions",
            "It removes the need for consistent spacing"
          ],
          correctIndex: 1,
          explanation:
            "Clear hierarchy and contrast guide the user's eye to what matters most and improve readability."
        }
      },
      {
        title: "Interactive Prototyping & Usability Testing",
        duration: "30 min",
        level: "Intermediate",
        summary:
          "Link screens into clickable flows and observe real testers completing tasks to spot confusing labels or dead ends.",
        keyPoints: [
          "Give testers realistic goals rather than step-by-step instructions.",
          "Watch where users hesitate or backtrack—those are high-value UX fixes.",
          "Iterate quickly on the biggest friction points before handoff."
        ],
        quiz: {
          question: "What should you do when a tester hesitates or clicks the wrong button in a prototype?",
          options: [
            "Tell them they are using the prototype wrong",
            "Note the friction point and refine the flow or labels",
            "Stop testing immediately"
          ],
          correctIndex: 1,
          explanation:
            "Hesitation reveals where the interface isn't intuitive yet—those moments are your best clues for improvement."
        }
      }
    ]
  },
  {
    id: "frontend",
    label: "Frontend Development",
    icon: "💻",
    overview:
      "Build responsive, interactive web interfaces using semantic HTML, modern CSS, JavaScript, and React components.",
    lessons: [
      {
        title: "Semantic HTML & Responsive CSS Layout",
        duration: "30 min",
        level: "Beginner",
        summary:
          "Structure pages with meaningful landmarks and use Flexbox, CSS Grid, and media queries so layouts adapt to mobile and desktop.",
        keyPoints: [
          "Use semantic tags like <main>, <nav>, <button>, and <label> for clarity and accessibility.",
          "Use Flexbox for 1D rows/columns and CSS Grid for 2D page or card layouts.",
          "Test layouts on narrow viewports so text and buttons never overflow."
        ],
        quiz: {
          question: "Which element is best for a clickable action in HTML?",
          options: [
            "A <button> element",
            "A random <div> with no role or keyboard support",
            "A <br> tag"
          ],
          correctIndex: 0,
          explanation:
            "<button> comes with built-in keyboard accessibility, focus behavior, and clear semantics."
        }
      },
      {
        title: "JavaScript Async Fetch & State Logic",
        duration: "40 min",
        level: "Intermediate",
        summary:
          "Handle promises, async/await, JSON responses, and loading/error states when talking to APIs in the browser.",
        keyPoints: [
          "Always check response status and handle network or server errors cleanly.",
          "Keep UI state predictable with clear loading, empty, and error views.",
          "Avoid mutating arrays or objects directly when updating state."
        ],
        quiz: {
          question: "What should you handle when calling a backend API with fetch()?",
          options: [
            "Only the happy path and ignore errors",
            "Loading state, non-OK responses, and network/error cases",
            "Only CSS animations"
          ],
          correctIndex: 1,
          explanation:
            "Handling loading, error statuses, and network failures keeps the UI reliable and informative for users."
        }
      },
      {
        title: "React Components, Props & Hooks",
        duration: "45 min",
        level: "Intermediate",
        summary:
          "Break interfaces into reusable components and manage local state and side effects cleanly with useState and useEffect.",
        keyPoints: [
          "Pass data down via props and lift shared state to the closest common parent.",
          "Use keys on mapped lists so React tracks items accurately.",
          "Clean up subscriptions or timers inside useEffect when needed."
        ],
        quiz: {
          question: "How is data typically passed from a parent React component to a child component?",
          options: [
            "Through props",
            "By editing node_modules",
            "Through CSS variables only"
          ],
          correctIndex: 0,
          explanation:
            "Props pass data and callbacks from parent components down into child components."
        }
      }
    ]
  },
  {
    id: "backend",
    label: "Backend Development",
    icon: "⚙️",
    overview:
      "Design REST APIs, authenticate users, validate incoming data, and store records reliably in databases.",
    lessons: [
      {
        title: "REST APIs, Routes & HTTP Status Codes",
        duration: "35 min",
        level: "Beginner",
        summary:
          "Structure clean endpoints (GET, POST, PUT/PATCH, DELETE) and return accurate status codes like 200, 201, 400, 401, 404, and 500.",
        keyPoints: [
          "Use nouns for resource routes and standard HTTP methods for actions.",
          "Validate request bodies and query parameters before processing business logic.",
          "Return clear, consistent JSON error messages without leaking stack traces."
        ],
        quiz: {
          question: "Which HTTP status code generally indicates an unauthorized request?",
          options: [
            "401",
            "201",
            "301"
          ],
          correctIndex: 0,
          explanation:
            "401 indicates the request lacks valid authentication credentials."
        }
      },
      {
        title: "Authentication, Tokens & CORS",
        duration: "40 min",
        level: "Intermediate",
        summary:
          "Hash passwords securely, issue and verify JWTs or session tokens, and configure CORS origins for frontend clients.",
        keyPoints: [
          "Never store plain-text passwords—always hash them with a strong algorithm like bcrypt or Argon2.",
          "Protect private routes by verifying the Bearer token or session on the server.",
          "Explicitly allow trusted frontend origins in CORS configuration."
        ],
        quiz: {
          question: "How should user passwords be stored in a backend database?",
          options: [
            "As plain text for easy reading",
            "Hashed using a strong password hashing algorithm",
            "Inside a frontend CSS file"
          ],
          correctIndex: 1,
          explanation:
            "Passwords should always be hashed with a dedicated algorithm like bcrypt or Argon2—never stored in plain text."
        }
      },
      {
        title: "Relational Databases & Queries",
        duration: "40 min",
        level: "Intermediate",
        summary:
          "Model tables, primary/foreign keys, and indexes so reads stay fast and data stays consistent.",
        keyPoints: [
          "Normalize related entities so you do not duplicate data unnecessarily.",
          "Use parameterized queries to prevent SQL injection.",
          "Index columns frequently used in filters and joins."
        ],
        quiz: {
          question: "How do parameterized queries protect a database?",
          options: [
            "They prevent SQL injection by separating SQL structure from user input",
            "They delete old tables automatically",
            "They disable indexes"
          ],
          correctIndex: 0,
          explanation:
            "Parameterized queries treat user inputs as data values rather than executable SQL commands."
        }
      }
    ]
  },
  {
    id: "data-analytics",
    label: "Data Analytics",
    icon: "📊",
    overview:
      "Clean messy datasets, write SQL queries, spot trends and anomalies, and turn numbers into clear decisions.",
    lessons: [
      {
        title: "Data Cleaning & Handling Missing Values",
        duration: "30 min",
        level: "Beginner",
        summary:
          "Standardize formats, remove duplicates, and decide how to handle nulls or outliers before analyzing trends.",
        keyPoints: [
          "Inspect data types, date formats, and duplicates before running metrics.",
          "Understand why data is missing before dropping or filling rows.",
          "Document every cleaning step so results are repeatable."
        ],
        quiz: {
          question: "What should you do before calculating key metrics from a raw dataset?",
          options: [
            "Check for duplicates, inconsistent formats, and missing values",
            "Assume every column is already clean",
            "Delete the date column"
          ],
          correctIndex: 0,
          explanation:
            "Cleaning duplicates, bad formatting, and missing values prevents skewed or misleading analysis."
        }
      },
      {
        title: "SQL Aggregations, Joins & Filtering",
        duration: "40 min",
        level: "Beginner",
        summary:
          "Combine tables with JOINs and summarize metrics using SELECT, WHERE, GROUP BY, HAVING, and ORDER BY.",
        keyPoints: [
          "Filter raw rows with WHERE and filter grouped aggregates with HAVING.",
          "Double-check join keys so one-to-many joins do not inflate counts.",
          "Name calculated columns clearly with aliases."
        ],
        quiz: {
          question: "Which SQL clause filters rows after GROUP BY aggregation?",
          options: [
            "HAVING",
            "ORDER BY",
            "LIMIT"
          ],
          correctIndex: 0,
          explanation:
            "HAVING filters grouped/aggregated results, whereas WHERE filters individual rows before grouping."
        }
      },
      {
        title: "Metrics, Cohorts & Storytelling with Charts",
        duration: "35 min",
        level: "Intermediate",
        summary:
          "Pick the right KPIs, avoid vanity metrics, and build charts that answer a specific business or product question.",
        keyPoints: [
          "Compare metrics against a baseline or timeframe to give context.",
          "Choose chart types that match the data (line for trends, bar for comparisons).",
          "Lead with the takeaway insight rather than dumping raw tables."
        ],
        quiz: {
          question: "Which chart type is typically best for showing a metric's trend over time?",
          options: [
            "A line chart",
            "A single number card with no context",
            "A random pie chart with 20 slices"
          ],
          correctIndex: 0,
          explanation:
            "Line charts clearly show movement, trends, and changes across time intervals."
        }
      }
    ]
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    icon: "🛡️",
    overview:
      "Understand common attack surfaces, harden accounts and servers, and apply defensive security habits across apps.",
    lessons: [
      {
        title: "Threat Modeling & Common Web Vulnerabilities",
        duration: "35 min",
        level: "Beginner",
        summary:
          "Learn how XSS, SQL injection, CSRF, and broken access control happen—and how proper input handling and authorization stop them.",
        keyPoints: [
          "Treat all user input and client-side data as untrusted.",
          "Enforce permission checks on every protected endpoint, not just by hiding UI buttons.",
          "Escape untrusted output before rendering it in the browser."
        ],
        quiz: {
          question: "Where should authorization/permission checks be enforced?",
          options: [
            "On the backend/server for every protected action",
            "Only by hiding a button in the frontend",
            "Nowhere if the URL is long"
          ],
          correctIndex: 0,
          explanation:
            "Frontend UI can be inspected or bypassed, so servers must always verify permissions before returning or modifying data."
        }
      },
      {
        title: "Identity, MFA & Secrets Management",
        duration: "30 min",
        level: "Beginner",
        summary:
          "Protect accounts with strong authentication, multi-factor verification, and safe handling of API keys and environment variables.",
        keyPoints: [
          "Never commit API keys, tokens, or credentials to Git repositories.",
          "Use short-lived tokens and secure storage practices.",
          "Apply least privilege so services only have the permissions they need."
        ],
        quiz: {
          question: "What should you avoid doing with API keys and secret credentials?",
          options: [
            "Committing them directly into public or shared Git code",
            "Storing them in environment variables",
            "Rotating compromised keys"
          ],
          correctIndex: 0,
          explanation:
            "Secrets committed to Git history can be exposed quickly—use environment variables and secret managers instead."
        }
      },
      {
        title: "Network Basics, HTTPS & Incident Response",
        duration: "35 min",
        level: "Intermediate",
        summary:
          "See how TLS/HTTPS protects data in transit, why logging matters, and how teams contain and recover from security incidents.",
        keyPoints: [
          "Always enforce HTTPS so credentials and tokens are encrypted in transit.",
          "Keep software dependencies patched against known vulnerabilities.",
          "Have a clear checklist for rotating keys and investigating suspicious activity."
        ],
        quiz: {
          question: "What does HTTPS provide for data sent between a browser and server?",
          options: [
            "Encryption in transit via TLS",
            "Automatic password guessing",
            "Permanent deletion of logs"
          ],
          correctIndex: 0,
          explanation:
            "HTTPS uses TLS to encrypt traffic between client and server so data in transit is protected."
        }
      }
    ]
  },
  {
    id: "graphic-design",
    label: "Graphic Designing",
    icon: "✏️",
    overview:
      "Create sharp brand visuals, posters, social graphics, and layouts using typography, color theory, and composition.",
    lessons: [
      {
        title: "Color Theory & Brand Palettes",
        duration: "25 min",
        level: "Beginner",
        summary:
          "Build cohesive color systems with primary, secondary, and neutral tones that fit the mood and readability needs of a brand.",
        keyPoints: [
          "Use a dominant color, an accent color, and neutral backgrounds/text.",
          "Check contrast so headlines and captions stay easy to read.",
          "Keep colors consistent across logos, banners, and social posts."
        ],
        quiz: {
          question: "What makes a brand color palette practical and readable?",
          options: [
            "Balanced primary/accent/neutral tones with clear contrast",
            "Twenty neon colors with zero contrast",
            "Changing brand colors on every single word"
          ],
          correctIndex: 0,
          explanation:
            "A focused palette with good contrast keeps visuals cohesive and text easy to read."
        }
      },
      {
        title: "Typography Pairing & Visual Hierarchy",
        duration: "30 min",
        level: "Beginner",
        summary:
          "Pair complementary fonts and control size, weight, and line spacing so viewers scan key messages effortlessly.",
        keyPoints: [
          "Limit most designs to two complementary typefaces (e.g., display + body).",
          "Use size and weight contrast to separate headlines, subheads, and body copy.",
          "Give text breathing room with clean margins and line height."
        ],
        quiz: {
          question: "How many typefaces is usually a clean starting limit for a design?",
          options: [
            "Around two complementary typefaces",
            "Eight different decorative fonts",
            "Zero fonts"
          ],
          correctIndex: 0,
          explanation:
            "Pairing around two complementary typefaces keeps a design clean and avoids visual clutter."
        }
      },
      {
        title: "Composition, Alignment & Export Formats",
        duration: "30 min",
        level: "Intermediate",
        summary:
          "Arrange focal points using alignment, balance, and negative space, and export assets in the right format for print or web.",
        keyPoints: [
          "Align elements intentionally instead of scattering center-aligned blocks.",
          "Leave negative space so the main subject stands out.",
          "Export PNG/WebP/SVG for digital screens and high-resolution formats for print."
        ],
        quiz: {
          question: "What role does negative space (whitespace) play in graphic design?",
          options: [
            "It gives elements breathing room and helps key subjects stand out",
            "It is always a mistake that must be filled",
            "It prevents images from loading"
          ],
          correctIndex: 0,
          explanation:
            "Negative space reduces crowding and directs attention to the main focal points."
        }
      }
    ]
  }
];

function Lessons() {
  const [selectedTrackId, setSelectedTrackId] = useState(TRACKS[0].id);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [completedLessons, setCompletedLessons] = useState([]);

  const activeTrack =
    TRACKS.find((track) => track.id === selectedTrackId) || TRACKS[0];
  const activeLesson =
    activeTrack.lessons[selectedLessonIndex] || activeTrack.lessons[0];

  const lessonKey = `${activeTrack.id}-${selectedLessonIndex}`;
  const isCompleted = completedLessons.includes(lessonKey);
  const chosenOption = selectedAnswers[lessonKey];
  const hasAnswered = chosenOption !== undefined;
  const isCorrect = chosenOption === activeLesson.quiz.correctIndex;

  function handleSelectTrack(trackId) {
    setSelectedTrackId(trackId);
    setSelectedLessonIndex(0);
  }

  function handleSelectAnswer(optionIndex) {
    setSelectedAnswers((prev) => ({
      ...prev,
      [lessonKey]: optionIndex
    }));

    if (optionIndex === activeLesson.quiz.correctIndex) {
      setCompletedLessons((prev) =>
        prev.includes(lessonKey) ? prev : [...prev, lessonKey]
      );
    }
  }

  function toggleLessonCompleted() {
    setCompletedLessons((prev) =>
      prev.includes(lessonKey)
        ? prev.filter((item) => item !== lessonKey)
        : [...prev, lessonKey]
    );
  }

  return (
    <div className="lessons-page">
      <div className="lessons-header">
        <h1>Explore Lessons</h1>
        <p>
          Discover new skills, explore technology and expand your knowledge with
          ModoUp. Select a track tab below to start learning and take the quiz.
        </p>
      </div>

      {/* TRACK TABS */}
      <div className="track-tabs" role="tablist" aria-label="Learning tracks">
        {TRACKS.map((track) => {
          const isActive = track.id === activeTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`track-tab ${isActive ? "active" : ""}`}
              onClick={() => handleSelectTrack(track.id)}
            >
              <span className="track-tab-icon">{track.icon}</span>
              <span>{track.label}</span>
            </button>
          );
        })}
      </div>

      {/* ACTIVE TRACK CONTENT */}
      <div className="track-content">
        <div className="track-banner">
          <div>
            <h2>
              {activeTrack.icon} {activeTrack.label}
            </h2>
            <p>{activeTrack.overview}</p>
          </div>
          <span className="track-count">
            {activeTrack.lessons.length} Lessons
          </span>
        </div>

        <div className="lessons-workspace">
          {/* LESSON LIST */}
          <div className="lesson-list">
            {activeTrack.lessons.map((lesson, index) => {
              const itemKey = `${activeTrack.id}-${index}`;
              const done = completedLessons.includes(itemKey);
              const current = index === selectedLessonIndex;

              return (
                <button
                  key={lesson.title}
                  type="button"
                  className={`lesson-card ${current ? "active" : ""}`}
                  onClick={() => setSelectedLessonIndex(index)}
                >
                  <div className="lesson-card-top">
                    <span className="lesson-number">Lesson {index + 1}</span>
                    <span className="lesson-meta">
                      {lesson.level} • {lesson.duration}
                    </span>
                  </div>
                  <h3>{lesson.title}</h3>
                  <p className="lesson-card-summary">{lesson.summary}</p>
                  {done && <span className="completed-badge">✓ Completed</span>}
                </button>
              );
            })}
          </div>

          {/* ACTIVE LESSON READER + QUIZ */}
          <div className="lesson-reader">
            <div className="lesson-reader-meta">
              <span>{activeTrack.label}</span>
              <span>•</span>
              <span>{activeLesson.level}</span>
              <span>•</span>
              <span>{activeLesson.duration}</span>
            </div>

            <h2>{activeLesson.title}</h2>
            <p className="lesson-reader-summary">{activeLesson.summary}</p>

            <h3>Key Takeaways</h3>
            <ul className="lesson-points">
              {activeLesson.keyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            {/* LESSON QUIZ */}
            <div className="quiz-box">
              <span className="quiz-tag">Quick Quiz</span>
              <h3>{activeLesson.quiz.question}</h3>

              <div className="quiz-options">
                {activeLesson.quiz.options.map((option, idx) => {
                  const isChosen = chosenOption === idx;
                  const isRightOption = idx === activeLesson.quiz.correctIndex;
                  let optionClass = "quiz-option";

                  if (hasAnswered) {
                    if (isRightOption) {
                      optionClass += " correct";
                    } else if (isChosen) {
                      optionClass += " wrong";
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      className={optionClass}
                      onClick={() => handleSelectAnswer(idx)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <p
                  className={`quiz-feedback ${isCorrect ? "correct" : "wrong"}`}
                >
                  {isCorrect ? "Correct! " : "Not quite. "}
                  {activeLesson.quiz.explanation}
                </p>
              )}
            </div>

            <div className="lesson-actions">
              <button
                type="button"
                className={`complete-btn ${isCompleted ? "done" : ""}`}
                onClick={toggleLessonCompleted}
              >
                {isCompleted ? "✓ Completed" : "Mark Lesson as Complete"}
              </button>

              {selectedLessonIndex < activeTrack.lessons.length - 1 && (
                <button
                  type="button"
                  className="next-btn"
                  onClick={() => setSelectedLessonIndex((prev) => prev + 1)}
                >
                  Next Lesson →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Lessons;