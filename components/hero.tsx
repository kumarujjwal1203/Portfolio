"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "I'm Ujjwal Kumar — Android Developer and Web Developer.";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-20 px-4"
    >
      <div className="max-w-6xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="mb-8 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-48 h-48 md:w-56 md:h-56">
              {/* Glow background */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-30 animate-pulse"></div>
              {/* Border ring */}
              <div className="absolute inset-0 rounded-full border-2 border-accent opacity-50"></div>
              {/* Profile image */}
              <Image
                src="\Mine2 img.jpg"
                alt="Ujjwal Kumar"
                width={224}
                height={224}
                className="relative w-full h-full rounded-full object-cover border-4 border-primary"
              />
            </div>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Ujjwal Kumar
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 h-12">
            {text}
            <span className="animate-pulse">|</span>
          </p>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            A passionate developer specializing in MERN Stack, Android
            Development, and modern web technologies. I build efficient,
            scalable applications that solve real-world problems.
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-12">
            <a
              href="https://github.com/kumarujjwal1203"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-full transition-all"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/ujjwal-1203-kumar/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-full transition-all"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:kumarujjwal1203@gmail.com"
              className="p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-full transition-all"
            >
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <ArrowDown size={24} className="text-accent" />
        </motion.div>
      </div>
    </section>
  );
}
