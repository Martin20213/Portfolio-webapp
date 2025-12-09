import { Link ,useLocation} from "react-router-dom";
import {useEffect, useRef, useState } from "react";
import './navbar.css';


export default function Navbar() {


  const location = useLocation();



  // ---- HOME képek ----
  const homeImages = [
    "/Home1new1.png",  // alap kép
    "/Home1new2.png"   // hover kép
    
  ];

  // ---- ABOUT képek ----
  const aboutImages = [
    "/About1new1.png",
    "/About1new2.png"
  ];

  const videoImages= [
    "/Videos1new1.png",
    "/Videos1new2.png"

  ]

  // ---- LOGO képek ----
  const logoImages = [
    "/LOGO.png",
    "/LOGO2.png"
  ];

  // ---- HOME állapot ----
  const [homeHover, setHomeHover] = useState(false);

  // ---- ABOUT állapot ----
  const [aboutHover, setAboutHover] = useState(false);

  const [videoHover, setVideoHover] = useState(false);

  // ---- LOGO állapot ----
  const [logoHover, setLogoHover] = useState(false);








const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    // beállítjuk a hangot
    if (audioRef.current) {
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4; // halkabb háttérzene
      if (!isMuted) audioRef.current.play();
      else audioRef.current.pause();
    }
  }, [isMuted]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

const [frame, setFrame] = useState(0);
useEffect(() => {
  let interval;

  if (!isMuted) {
    interval = setInterval(() => {
      setFrame(prev => (prev + 1) % 3); // 0 → 1 → 2 → vissza 0
    }, 1000); // 200ms váltás → gyors EQ effekt
  }

  return () => clearInterval(interval);
}, [isMuted]);






  return (
    <nav className="navbar">

      <ul className="nav-links">

        {/* ---- HOME ---- */}
        <li
            className={`nav-item ${location.pathname === "/" ? "active" : ""}`}
            onMouseEnter={() => setHomeHover(true)}
            onMouseLeave={() => setHomeHover(false)}
          >
          <Link to="/">
            <img
  className="nav-icon"
  src={
    location.pathname === "/"
      ? homeImages[1]               // Aktív oldal → hover verzió
      : homeHover
      ? homeImages[1]               // Egér rámegy → hover
      : homeImages[0]               // Normál
  }
  alt="Home"
/>
          </Link>
        </li>

        {/* ---- ABOUT ---- */}
        <li
          className={`nav-item ${location.pathname === "/about" ? "active" : ""}`}
          onMouseEnter={() => setAboutHover(true)}
          onMouseLeave={() => setAboutHover(false)}
        >

          <Link to="/about">
            <img
  className="nav-icon"
  src={
    location.pathname === "/about"
      ? aboutImages[1]
      : aboutHover
      ? aboutImages[1]
      : aboutImages[0]
  }
  alt="About"
/>
          </Link>
        </li>

        {/* ---- Videos ---- */}
        <li
          className={`nav-item ${location.pathname === "/videos" ? "active" : ""}`}
          onMouseEnter={() => setVideoHover(true)}
          onMouseLeave={() => setVideoHover(false)}
        >

          <Link to="/videos">
            <img
  className="nav-icon"
  src={
    location.pathname === "/videos"
      ? videoImages[1]
      : videoHover
      ? videoImages[1]
      : videoImages[0]
  }
  alt="Videos"
/>
          </Link>
        </li>


        {/* ====== AUDIO ====== */}
      <audio ref={audioRef} src="/flowmotion.mp3" />

      {/* ====== MUTE BUTTON ====== */}
      <button className="mute-btn" onClick={toggleMute}>
        <img
          src={
            isMuted
              ? "/muted.png"
              : `/on${frame + 1}.png` // on1, on2, on3 dinamikusan
          }
          alt="sound toggle"
          className="mute-icon"
        />
      </button>


        {/* ---- LOGO ---- */}
        <li
  className={`nav-item ${location.pathname === "/projects" ? "active" : ""}`}
>
  <div
    className="logo"
    onMouseEnter={() => setLogoHover(true)}
    onMouseLeave={() => setLogoHover(false)}
  >
    <Link to="/projects">
      <img
        className="logo-icon"
        src={
          location.pathname === "/projects"
            ? logoImages[1]          // Aktív oldal → hover verzió
            : logoHover
            ? logoImages[1]          // Egér rámegy → hover
            : logoImages[0]          // Normál állapot
        }
        alt="Logo"
      />
    </Link>
  </div>
</li>


      </ul>

    </nav>
  );
}
