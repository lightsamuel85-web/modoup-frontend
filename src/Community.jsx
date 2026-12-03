
import React from "react";
import "./Community.css";

function Community() {
  return (
    <div className="community-page">

      {/* Page Heading */}
      <div className="community-header">
        <h1>Community</h1>
        <p>
          Connect, share and grow with the ModoUp community.
        </p>
      </div>

      {/* Community Posts */}
      <section className="community-section">
        <h2>Community Posts</h2>

        <div className="empty-community-box">
          <div className="empty-icon">💬</div>

          <h3>No posts yet</h3>

          <p>
            Community posts will appear here
            when members start sharing their progress.
          </p>
        </div>
      </section>

      {/* Friends */}

      
      <section className="community-section">
        <h2>Friends</h2>

        <div className="empty-community-box">
          <div className="empty-icon">👥</div>

          <h3>No friends yet</h3>

          <p>
            Connect with other tech enthusiasts
            to build your network.
          </p>
        </div>
      </section>

      {/* Achievements */}
      <section className="community-section">
        <h2>Achievements</h2>

        <div className="empty-community-box">
          <div className="empty-icon">🏆</div>

          <h3>No achievements yet</h3>

          <p>
            Achievements earned by community
            members will appear here.
          </p>
        </div>
      </section>

    </div>
  );
}

export default Community;
