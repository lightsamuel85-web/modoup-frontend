import React, { useState } from "react";
import Login from "./Login";
import MainWebsite from "./MainWebsite";
import { authClient } from "./api";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleLogout() {
    setIsLoggedIn(false);
  }

  if (!isLoggedIn) {
    return (
      <Login
        authClient={authClient}
        onLoginSuccess={() => setIsLoggedIn(true)}
      />
    );
  }

  return <MainWebsite onLogout={handleLogout} />;
}

export default App;