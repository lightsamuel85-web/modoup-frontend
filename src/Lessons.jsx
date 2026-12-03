
import React from "react";
import "./Lessons.css";

function Lessons() {
  return (
    <div className="lessons-page">

      <div className="lessons-header">
        <h1>Explore Lessons</h1>

        <p>
          Discover new skills, explore technology
          and expand your knowledge with ModoUp.
        </p>
      </div>

      <div className="lessons-empty">

        <div className="lessons-icon">
            📚
        </div>

        <h2>Your learning journey starts here</h2>

        <p>
          Explore available lessons and choose
          a topic that interests you.
          Your learning experience will begin
          when you select a lesson.
        </p>

      </div>

    </div>
  );
}

export default Lessons;
