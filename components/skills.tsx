"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    category: "Languages",
    skills: [
      "C++",
      "Java",
      "Kotlin",
      "C",
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    category: "Mobile Development",
    skills: [
      "React Native",
      "Android Development",
      "Kotlin",
      "Firebase",
      "Multilingual Support",
    ],
  },
  {
    category: "Web Development",
    skills: [
      "MERN Stack",
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Tailwind CSS",
    ],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Wireshark", "Nmap", "Linux", "Vite"],
  },
  {
    category: "Databases",
    skills: ["SQL", "Firebase Firestore", "MongoDB"],
  },
  {
    category: "Core CS",
    skills: ["DSA", "OOPS", "Computer Networks", "System Design"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-4 bg-gradient-to-b from-background via-background to-card/10"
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
              Technical <span className="text-accent">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Background glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

                <div className="relative bg-card/50 backdrop-blur-sm p-6 rounded-lg border border-border group-hover:border-accent group-hover:bg-card/80 transition-all duration-300">
                  <h3 className="text-lg font-semibold mb-4 text-accent group-hover:text-primary transition-colors">
                    {cat.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        viewport={{ once: true }}
                        className="px-3 py-1.5 bg-background/50 border border-border rounded-full text-sm text-muted-foreground hover:bg-primary/10 hover:border-accent hover:text-accent transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 text-center p-8 bg-card/30 rounded-lg border border-border/50"
          >
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I continuously expand my skillset by learning new technologies and
              best practices. Always keen to explore emerging frameworks and
              improve my craft.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
