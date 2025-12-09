
import { motion, AnimatePresence } from "framer-motion";
import {Github, Linkedin, Mail } from "lucide-react";
import "./videos.css";



export default function Videos() {


      return (
        <div className="videos-page">
          <main className="videos-main">
            <AnimatePresence mode="wait">
              <h1>Soon...</h1>
        </AnimatePresence>
      </main>

      <footer className="videos-footer">
        <p>
          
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



  )};
