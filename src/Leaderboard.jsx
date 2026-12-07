import React, { useState, useEffect, useMemo } from "react";
import "./Leaderboard.css";
import { authClient } from "./api";

const INITIAL_LEADERS = [
  { id: 1, name: "Amina Bello", track: "Frontend Development", xp: 1840, streak: 14, lessonsCompleted: 18 },
  { id: 2, name: "Daniel Okafor", track: "Backend Development", xp: 1720, streak: 11, lessonsCompleted: 16 },
  { id: 3, name: "Chloe Martin", track: "UI/UX Designing", xp: 1590, streak: 9, lessonsCompleted: 15 },
  { id: 4, name: "Samuel Mensah", track: "Data Analytics", xp: 1460, streak: 8, lessonsCompleted: 14 },
  { id: 5, name: "Zainab Yusuf", track: "Cybersecurity", xp: 1380, streak: 7, lessonsCompleted: 13 },
  { id: 6, name: "Lucas Silva", track: "Graphic Designing", xp: 1250, streak: 6, lessonsCompleted: 12 },
  { id: 7, name: "Tariq Al-Mansoor", track: "Frontend Development", xp: 1140, streak: 5, lessonsCompleted: 11 },
  { id: 8, name: "Nadia Kowalski", track: "Backend Development", xp: 980, streak: 4, lessonsCompleted: 10 },
  { id: 9, name: "Kwame Boateng", track: "Data Analytics", xp: 860, streak: 4, lessonsCompleted: 9 },
  { id: 10, name: "Elena Rostova", track: "UI/UX Designing", xp: 740, streak: 3, lessonsCompleted: 8 }
];

const TRACK_FILTERS = [
  "All Tracks",
  "UI/UX Designing",
  "Frontend Development",
  "Backend Development",
  "Data Analytics",
  "Cybersecurity",
  "Graphic Designing"
];

const TIMEFRAMES = [
  { id: "all", label: "All Time" },
  { id: "weekly", label: "This Week" },
  { id: "monthly", label: "This Month" }
];

function Leaderboard() {
  const [selectedTrack, setSelectedTrack] = useState("All Tracks");
  const [timeframe, setTimeframe] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadUser() {
      try {
        const me = await authClient.getMe();
        if (active && me) {
          setCurrentUser(me);
        }
      } catch {
        // Fallback to guest/local XP if not logged in
      } finally {
        if (active) setLoadingUser(false);
      }
    }
    loadUser();
    return () => {
      active = false;
    };
  }, []);

  const currentName =
    currentUser?.full_name ||
    currentUser?.name ||
    currentUser?.username ||
    "You";

  const baseXp = Number(
    currentUser?.xp ??
      currentUser?.points ??
      currentUser?.total_xp ??
      localStorage.getItem("modoupXp") ??
      1500
  );

  const baseStreak = Number(
    currentUser?.streak ??
      currentUser?.learning_streak ??
      localStorage.getItem("modoupStreak") ??
      5
  );

  const baseLessons = Number(
    currentUser?.lessons_completed ??
      currentUser?.completed_lessons ??
      localStorage.getItem("modoupLessonsCompleted") ??
      14
  );

  const userTrack =
    currentUser?.track ||
    currentUser?.selected_track ||
    localStorage.getItem("modoupTrack") ||
    "Frontend Development";

  const rankedEntries = useMemo(() => {
    const multiplier =
      timeframe === "weekly" ? 0.35 : timeframe === "monthly" ? 0.72 : 1;

    const meEntry = {
      id: "me",
      name: currentName,
      track: userTrack,
      xp: Math.round(baseXp * multiplier),
      streak: baseStreak,
      lessonsCompleted: baseLessons,
      isCurrentUser: true
    };

    const all = [
      ...INITIAL_LEADERS.map((item) => ({
        ...item,
        xp: Math.round(item.xp * multiplier)
      })),
      meEntry
    ].sort((a, b) => b.xp - a.xp);

    return all.map((item, index) => ({
      ...item,
      rank: index + 1
    }));
  }, [baseXp, baseStreak, baseLessons, currentName, userTrack, timeframe]);

  const myRankEntry = rankedEntries.find((item) => item.isCurrentUser);
  const myRank = myRankEntry ? myRankEntry.rank : rankedEntries.length;
  const myXp = myRankEntry ? myRankEntry.xp : 0;

  const nextPersonAbove =
    myRank > 1 ? rankedEntries[myRank - 2] : null;
  const xpToNextRank = nextPersonAbove
    ? Math.max(0, nextPersonAbove.xp - myXp + 1)
    : 0;

  const visibleEntries = useMemo(() => {
    return rankedEntries.filter((item) => {
      const matchesTrack =
        selectedTrack === "All Tracks" || item.track === selectedTrack;
      const matchesSearch =
        !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        item.track.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return matchesTrack && matchesSearch;
    });
  }, [rankedEntries, selectedTrack, searchQuery]);

  const trackFilteredEntries = useMemo(() => {
    if (selectedTrack === "All Tracks") return rankedEntries;
    return rankedEntries
      .filter((item) => item.track === selectedTrack)
      .map((item, idx) => ({ ...item, trackRank: idx + 1 }));
  }, [rankedEntries, selectedTrack]);

  const myTrackRank = useMemo(() => {
    if (selectedTrack === "All Tracks") return myRank;
    const found = trackFilteredEntries.find((item) => item.isCurrentUser);
    return found ? found.trackRank : null;
  }, [selectedTrack, myRank, trackFilteredEntries]);

  function getMedal(rank) {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  }

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-header">
        <div>
          <h1>Learning Leaderboard</h1>
          <p>
            Track your learning rank, compare XP across ModoUp tracks, and see how close you are to the next rank.
          </p>
        </div>

        <div className="timeframe-group" role="group" aria-label="Leaderboard timeframe">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf.id}
              type="button"
              className={`timeframe-btn ${timeframe === tf.id ? "active" : ""}`}
              onClick={() => setTimeframe(tf.id)}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      {/* YOUR LEARNING RANK SUMMARY */}
      <div className="my-rank-banner">
        <div className="my-rank-main">
          <span className="my-rank-badge">Your Learning Rank</span>
          <div className="my-rank-stats">
            <div className="rank-stat-box">
              <span className="stat-label">
                {selectedTrack === "All Tracks" ? "Overall Rank" : `${selectedTrack} Rank`}
              </span>
              <strong className="stat-value">
                {loadingUser
                  ? "..."
                  : myTrackRank
                  ? `#${myTrackRank} of ${trackFilteredEntries.length}`
                  : `#${myRank} Overall`}
              </strong>
            </div>

            <div className="rank-stat-box">
              <span className="stat-label">Your XP</span>
              <strong className="stat-value">{myXp.toLocaleString()} XP</strong>
            </div>

            <div className="rank-stat-box">
              <span className="stat-label">Learning Streak</span>
              <strong className="stat-value">🔥 {baseStreak} days</strong>
            </div>

            <div className="rank-stat-box">
              <span className="stat-label">Lessons Completed</span>
              <strong className="stat-value">📚 {baseLessons}</strong>
            </div>
          </div>
        </div>

        <div className="my-rank-goal">
          {myRank === 1 ? (
            <p>🎉 You are #1 on the leaderboard! Keep learning to hold your spot.</p>
          ) : nextPersonAbove ? (
            <p>
              <strong>{xpToNextRank.toLocaleString()} XP</strong> away from passing{" "}
              <strong>{nextPersonAbove.name}</strong> (#{myRank - 1})
            </p>
          ) : null}
        </div>
      </div>

      {/* TRACK TABS & SEARCH */}
      <div className="leaderboard-controls">
        <div className="leaderboard-filters">
          {TRACK_FILTERS.map((track) => (
            <button
              key={track}
              type="button"
              className={`filter-pill ${selectedTrack === track ? "active" : ""}`}
              onClick={() => setSelectedTrack(track)}
            >
              {track}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="leaderboard-search"
          placeholder="Search learner or track..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search learner or track"
        />
      </div>

      {/* LEADERBOARD TABLE */}
      <div className="leaderboard-card">
        <div className="leaderboard-table-wrap">
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Learner</th>
                <th>Track</th>
                <th>Lessons</th>
                <th>Streak</th>
                <th>XP</th>
              </tr>
            </thead>
            <tbody>
              {visibleEntries.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state-cell">
                    No learners match your current filter or search.
                  </td>
                </tr>
              ) : (
                visibleEntries.map((entry) => {
                  const displayRank =
                    selectedTrack === "All Tracks"
                      ? entry.rank
                      : trackFilteredEntries.find((t) => t.id === entry.id)?.trackRank ??
                        entry.rank;

                  return (
                    <tr
                      key={entry.id}
                      className={entry.isCurrentUser ? "current-user-row" : ""}
                    >
                      <td className="rank-cell">{getMedal(displayRank)}</td>
                      <td className="learner-cell">
                        <span className="learner-avatar">
                          {entry.name.charAt(0).toUpperCase()}
                        </span>
                        <span>
                          {entry.name}{" "}
                          {entry.isCurrentUser && (
                            <span className="you-badge">You</span>
                          )}
                        </span>
                      </td>
                      <td>{entry.track}</td>
                      <td>{entry.lessonsCompleted} lessons</td>
                      <td>🔥 {entry.streak}d</td>
                      <td className="xp-cell">{entry.xp.toLocaleString()} XP</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;