"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";

const projects = [
  {
    name: "TaskTopia",
    period: "June 2025 - July 2025",
    description:
      "Responsive task management web app with filtering, sorting, and toast notifications. Secure backend for authentication and CRUD operations.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
    ],
    github: "https://github.com/kumarujjwal1203/TaskTopia",
    demo: "",
  },
  {
    name: "URLQR",
    period: "May 2025",
    description:
      "Android app to generate QR codes and shorten URLs with copy-to-clipboard and save features.",
    tech: ["Kotlin", "Android SDK", "ZXing", "Coroutines"],
    github: "https://github.com/kumarujjwal1203/UrlQr",
    demo: "",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-4 bg-gradient-to-b from-background via-card/20 to-background"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Featured <span className="text-accent">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-full"
              >
                {/* Background glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

                <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 group-hover:border-accent transition-all duration-300 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                    <ArrowRight className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all" />
                  </div>

                  <p className="text-accent/70 text-sm mb-4">
                    {project.period}
                  </p>
                  <p className="text-muted-foreground mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        viewport={{ once: true }}
                        className="px-3 py-1 bg-primary/15 text-accent text-xs rounded-full border border-primary/30 group-hover:border-accent/50 transition-colors"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-border/50">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-background hover:bg-primary/10 border border-border hover:border-accent rounded-lg transition-all duration-200 text-sm font-medium"
                    >
                      <Github size={16} />
                      Code
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary text-accent hover:text-primary-foreground border border-primary/50 hover:border-primary rounded-lg transition-all duration-200 text-sm font-medium"
                      >
                        <ExternalLink size={16} />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <a
              href="https://github.com/kumarujjwal1203"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-card hover:bg-primary/10 border border-border hover:border-accent rounded-lg transition-all duration-200 font-medium text-accent"
            >
              View All Projects
              <ExternalLink size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
