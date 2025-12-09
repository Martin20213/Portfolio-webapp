import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Github, Linkedin, Mail } from "lucide-react";
import "./about.css";
import { Link, useNavigate } from "react-router-dom";


export default function About() {
  const [world, setWorld] = useState("art"); // "art" | "dev"
  const prevWorld = useRef("art"); // előző világ tárolása

  const toggleWorld = () => {
    prevWorld.current = world; // előző érték mentése
    setWorld((w) => (w === "art" ? "dev" : "art"));
  };

  const getVariants = (panel) => {
    if (panel === "dev") {
      return {
        initial: prevWorld.current === "dev" ? { x: "-100%", opacity: 0 } : { x: "-100%", opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: "-100%", opacity: 0 },
      };
    }
    if (panel === "art") {
      return {
        initial: prevWorld.current === "art" ? { x: "100%", opacity: 0 } : { x: "100%", opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: "100%", opacity: 0 },
      };
    }
    return { initial: { x: 0 }, animate: { x: 0 }, exit: { x: 0 } };
  };

      return (
        <div className="about-page">
          <main className="about-main">
            <AnimatePresence mode="wait">
              {world === "art" ? (
                <motion.section
                  key="art"
                  className="panel art-panel"
                  initial={getVariants("art").initial}
                  animate={getVariants("art").animate}
                  exit={getVariants("art").exit}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <div className="panel-inner">
                    <h1>Art & Creative World</h1>
                    <p className="lead">
                      This is my creative space: a place for art, storytelling, and self-expression.
                      <br></br><br></br> For me, art is more than images — it’s a mindset, a philosophy, and a way to communicate who I am. I love experimenting with designs, music, fashion, and as many ways as possible to express myself.
                      <br></br><br></br> I love the creative process, from idea to a full project. Each piece I create is an opportunity to tell a story, evoke emotion, and connect with others in unique ways.
                      <br></br><br></br> Beyond creating, I’m fascinated by how art can inspire, challenge perspectives, and transform spaces. For me, creativity is a lifelong journey of discovery, experimentation, and personal growth, where every idea is worth exploring and every project is a chance to express something meaningful.
                    </p>

                     {/* ===== Explore Art Button ===== */}
                    <Link 
                      to="/projects" 
                      state={{ tab: "art" }} 
                      className="explore-btn-art"
                    >
                      Explore Art
                    </Link>

                    <div
                      className="arrow-wrap"
                      onClick={toggleWorld}
                      aria-label="Váltás világok között"
                      style={{
                        left: world === "art" ? "16px" : "auto",
                        right: world === "dev" ? "16px" : "auto"
                      }}
                    > 
                      <ChevronLeft size={32} strokeWidth={2}/>

                    </div>
                  </div>
                </motion.section>
              ) : (
                <motion.section
                  key="dev"
                  className="panel dev-panel"
                  initial={getVariants("dev").initial}
                  animate={getVariants("dev").animate}
                  exit={getVariants("dev").exit}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <div className="panel-inner">
      <h1>Dev & Technical World</h1>
      <p className="lead">
        This is my developer space: a place where code meets creativity and systems come to life.
        <br></br><br></br> For me, developing is more than lines of code — it’s a way of thinking and problem-solving, designing experiences as a whole. 
        <br></br><br></br> I enjoy building systems, connecting components, and crafting complete experiences through development.
        <br></br><br></br>Development, for me, is a continuous learning journey and a creative challenge. Beyond coding, I’m curious about how technology can improve everyday experiences, make processes smoother, and create meaningful interactions for users.
 

            </p>

    </div>

                  <Link 
                      to="/projects" 
                      state={{ tab: "dev" }} 
                      className="explore-btn"
                    >
                      Explore Dev
                    </Link>

              <div
                className="arrow-wrap"
                onClick={toggleWorld}
                aria-label="Váltás világok között"
                style={{
                  left: world === "art" ? "16px" : "auto",
                  right: world === "dev" ? "16px" : "auto"
                }}
              >
                <ChevronRight size={32} strokeWidth={2} />
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <footer className="about-footer">
        <p>
          The two worlds complement each other — Where creativity meets technology and artistry meets ideas — both worlds in balance. <br></br>Discover more of my work on the <strong>Projects</strong> page.
          
        </p>
      </footer>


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
