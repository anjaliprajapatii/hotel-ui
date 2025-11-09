import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HeroImage from "./components/HeroImage";
import Facilities from "./components/Facilities";
import Resort from "./components/Resort";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";
import SignupModal from "./components/SignupModal";
import Room from "./components/Room";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [user, setUser] = useState(null);

  // Handle login/signup success
  const handleLogin = (email) => {
    setUser(email);
    setShowLogin(false);
    setShowSignup(false);
    alert("Successfully Logged In!");
  };

  return (
    <div className="App">
      {/* Main Page Layout */}
      <div className="responsive-container">
        <Header
          user={user}
          onLogin={() => setShowLogin(true)}
          onSignup={() => setShowSignup(true)}
        />

        <Hero />
        <HeroImage />
        <Facilities />
        <Resort />
        <Room />
        {/* <SearchBar />
        <Hotels /> */}
        <Footer />
      </div>

      {/* Modals */}
      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} onLogin={handleLogin} />
      )}
      {showSignup && (
        <SignupModal
          onClose={() => setShowSignup(false)}
          onSignup={handleLogin}
        />
      )}
    </div>
  );
}

export default App;
