
import { motion } from "framer-motion";
import './home.css';
import { Github, Linkedin, Mail} from 'lucide-react';
import { Link } from "react-router-dom";

import StarsBackground from "./stars";


export default function Home() {



  return (
    <div className="home">

<StarsBackground starColor="#fcd2ffff" speed={50} factor={0.05} />

      {/* ===== HERO SECTION ===== */}
      <section className="hero">

        
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Hi I'm Martin.</h1>
          <p>
            Creativity. Art. Technology.
            <br></br>
            <br></br>
            This is my portfolio site, giving you a deeper insight into my world.
            A mind at the intersection of art and development — bringing ideas to life from both worlds.
           
          </p>
          <Link to="/about" className="button">
          </Link>

        </motion.div>
          
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <img src="/skunk magic finall.png" alt="Hero" />
        </motion.div>
      </section>

      {/* ===== STORY SECTION ===== */}
<section className="story">
  <motion.h2
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
  >
    My Journey
  </motion.h2>

  <motion.div
    className="story-timeline"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
  >
    <div className="story-event">
      <h3>2022 – Software Developer Certificate</h3>
      <p className="leiras"><strong>SZC Kandó Kálmán Technical School</strong> <br></br> Here I started discovering my passion for developing and learned the bases of it.{/**/}</p>
    </div>

    <div className="story-event">
      <h3>In progress – Bachelor of Science (Bsc) in Software Engineering</h3>
      <p className="leiras"><strong>John von Neumann University</strong><br></br>During my studies, I gained a deeper knowledge in software engineering and <br></br>problem-solving,  while also exploring web and mobile application development.{/**/}</p>

    </div>
  </motion.div>
</section>




      {/* ===== FEATURES SECTION ===== */}
      <section className="features">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          What Drives Me
        </motion.h2>

        <div className="feature-cards">
          <motion.div
            className="feature-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img src="/landingpagepictures1.png" alt="Feature 2" />
            <h3>DEVELOPING</h3>
            <p>Software development excites me – designing and building. I love turning ideas into functional features, exploring new technologies, and constantly creating better ways to make things work.</p>
          </motion.div>

          <motion.div
            className="feature-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
           <img src="/landingpagepictures2.png" alt="Feature 2" />
            <h3>ART</h3>
            <p>I’m passionate about all forms of art - from music to fashion and drawing. Creativity drives me, and I love bringing ideas to life, experimenting, and exploring new ways to express myself.</p>
          </motion.div>

          <motion.div
            className="feature-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img src="/landingpagepictures3.png" alt="Feature 2" />
            <h3>HEALTH, MIND & BALANCE</h3>
            <p>I thrive on movement, mindfulness, and inner balance — from street workouts and yoga to meditation and exploring the deeper philosophies of self-growth. A space where clarity, discipline, and peace meet.</p>
          </motion.div>
        </div>
      </section>

      {/* ===== CALL TO ACTION ===== */}
      <section className="cta">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <footer className="footer">

          <h2>Contact me</h2>
        
        <div className="social-links">

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=stecenkomartin61@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <Mail className="text-white" size={24} />
          </a>


            <a
            href="https://www.linkedin.com/in/martin-stecenk%C3%B3-83b434381/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <Linkedin className="text-white" size={24} />
          </a>
            <a
            href="https://github.com/Martin20213"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <Github className="text-white" size={24} />
          </a>
        </div>
        <p className="copyright">© 2025 Martin Stecenko. All rights reserved.</p>
        </footer>
        </motion.div>

        


      </section>




    </div>
  );
}
