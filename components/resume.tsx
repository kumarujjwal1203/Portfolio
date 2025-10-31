"use client";

import { motion } from "framer-motion";
import { Download, FileText, ArrowRight } from "lucide-react";

export default function Resume() {
  // Google Drive file direct-view link
  const resumeLink =
    "https://drive.google.com/file/d/1rgqaJ7f933ld1cJdBh1JnN1-Ab9D95Ye/view?usp=sharing";

  // To make it downloadable, convert it to a direct download link
  const handleDownload = () => {
    const fileId = "1rgqaJ7f933ld1cJdBh1JnN1-Ab9D95Ye";
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    window.open(downloadUrl, "_blank");
  };

  return (
    <section
      id="resume"
      className="py-20 px-4 bg-gradient-to-b from-background via-card/20 to-background"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative group"
        >
          {/* Background glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

          <div className="relative bg-card/50 backdrop-blur-sm border border-border group-hover:border-accent rounded-lg p-8 md:p-12 text-center transition-all duration-300">
            <motion.div
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
              className="inline-block mb-6"
            >
              <div className="p-3 bg-primary/20 rounded-lg">
                <FileText className="text-accent" size={48} />
              </div>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-accent transition-colors">
              Download My <span className="text-accent">Resume</span>
            </h2>

            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Get a comprehensive overview of my professional experience,
              technical skills, and key achievements. My resume highlights major
              projects, certifications, and career highlights.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.button
                onClick={handleDownload}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all duration-200"
              >
                <Download size={20} />
                Download PDF
              </motion.button>

              <a
                href="mailto:kumarujjwal1203@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-card hover:bg-primary/10 border border-border hover:border-accent text-accent rounded-lg font-semibold transition-all duration-200"
              >
                Get In Touch
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
