import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";
import "./projects.css";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebase";



export default function Projects() {
  const location = useLocation();
  const initialWorld = location.state?.tab || "art";
  const [world, setWorld] = useState(initialWorld);
  const [lightbox, setLightbox] = useState(null);
  const [mounted, setMounted] = useState(false);


  
  useEffect(() => {
    setMounted(true);
  }, []);

  const [projectsData, setProjectsData] = useState({ art: [], dev: [] });
  const [loading, setLoading] = useState(true);


useEffect(() => {
  const fetchProjects = async () => {
    try {
      const artRef = collection(db, "projects", "art", "items");
      const devRef = collection(db, "projects", "dev", "items");

      const artSnap = await getDocs(artRef);
      const devSnap = await getDocs(devRef);


      const art = artSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const dev = devSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));


      setProjectsData({ art, dev });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setLoading(false);
    }
  };

  fetchProjects();
}, []);

if (loading) {
  return (
    <div className={`projects-page ${world === "dev" ? "dev-active" : ""}`}>
      
      {/* ... az egész UI ide kerül ... */}
    </div>
  );
}

  return (

    <div className={`projects-page ${world === "dev" ? "dev-active" : ""}`}>
      <main className="projects-main">
        {/* Motion wrapper a toggle és panel köré */}
        <motion.div
  className="projects-container"
  initial={{ opacity: 0, y: 40, scale: 0.98 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
>

          {/* ===== TOGGLE CSÚSZKA ===== */}
          <div className="toggle-wrap">
            <button
              className={`toggle-btn ${world === "art" ? "active" : ""}`}
              onClick={() => setWorld("art")}
            >
              ART
            </button>
            <button
              className={`toggle-btn ${world === "dev" ? "active" : ""}`}
              onClick={() => setWorld("dev")}
            >
              DEV
            </button>
          </div>

          {/* ===== PANEL ===== */}
          <section className={`panels ${world}-panel`}>
  {projectsData[world].map((proj, index) => {
    const isProgress = proj.Name?.toLowerCase().includes("in progress");

    return (
      <div className="project-item" key={index} onClick={() => setLightbox(proj)}>
        
        <img src={proj.Image} alt={proj.Name} className="project-image"/>

        <h3 className={`project-title ${isProgress }`}>
          {proj.Name}
        </h3>

        <p className={`project-description ${isProgress ? "blurred" : ""}`}>
          {proj.Description}
        </p>

        {proj.Tech && (
          <div className={`project-tech ${isProgress ? "blurred" : ""}`}>
            {proj.Tech.map((t, i) => (
              <span key={i} className="tech-tag">{t}</span>
            ))}
          </div>
        )}

      </div>
    );
  })}
</section>

        </motion.div>
      </main>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
  {lightbox && (() => {
  const isProgress = lightbox.Name?.toLowerCase().includes("in progress");

  return (
    <motion.div
      className="lightbox-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setLightbox(null)}
    >
      <motion.div
        className="lightbox-content"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="lightbox-close"
          onClick={() => setLightbox(null)}
        >
          ✕
        </button>

        <img
          src={lightbox.Image}
          alt={lightbox.Name}
          className="lightbox-image"
        />

        <div className="lightbox-text">
          <h2 className={`lightbox-title ${isProgress}`}>
            {lightbox.Name}
          </h2>

          <p className={`lightbox-description ${isProgress ? "blurred" : ""}`}>
            {lightbox.Description}
          </p>

          {lightbox.Tech && (
            <div className={`lightbox-tech ${isProgress ? "blurred" : ""}`}>
              {lightbox.Tech.map((t, i) => (
                <span key={i} className="tech-tag">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
})()}

</AnimatePresence>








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
