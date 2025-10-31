"use client"

import { motion } from "framer-motion"
import { GraduationCap, Award } from "lucide-react"

const education = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "Lovely Professional University",
    period: "2022 - Present",
    details: "CGPA: 7.04",
    icon: GraduationCap,
  },
  {
    degree: "Intermediate",
    institution: "BD College, Patna",
    period: "2020 - 2022",
    details: "Percentage: 76.8%",
    icon: Award,
  },
  {
    degree: "Matriculation",
    institution: "Camford Public School, Patna",
    period: "2018 - 2020",
    details: "Percentage: 68.6%",
    icon: Award,
  },
]

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 bg-gradient-to-b from-background via-card/10 to-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Education <span className="text-accent">Timeline</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent via-accent/50 to-transparent rounded-full" />

            <div className="space-y-8">
              {education.map((item, idx) => {
                const Icon = item.icon
                const isEven = idx % 2 === 0

                return (
                  <motion.div
                    key={item.degree}
                    initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className={`flex gap-6 md:gap-0 ${isEven ? "md:flex-row-reverse md:mr-1/2" : "md:ml-1/2"}`}
                  >
                    {/* Content */}
                    <div className="flex-1 relative">
                      <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 hover:border-accent hover:bg-card/80 transition-all duration-300 group">
                        <div className="flex items-start gap-3 mb-3">
                          <Icon className="w-5 h-5 text-accent mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                          <h3 className="text-lg font-bold group-hover:text-accent transition-colors flex-1">
                            {item.degree}
                          </h3>
                        </div>

                        <p className="text-accent/80 font-medium mb-2">{item.institution}</p>
                        <p className="text-muted-foreground text-sm mb-2">{item.period}</p>
                        <p className="text-muted-foreground/70 text-sm">{item.details}</p>
                      </div>
                    </div>

                    {/* Timeline dot - hidden on mobile, shown on md+ */}
                    <div className="hidden md:flex flex-col items-center">
                      <div className="w-4 h-4 bg-accent rounded-full border-4 border-background relative z-10" />
                    </div>

                    {/* Mobile spacer */}
                    <div className="md:hidden flex-shrink-0 w-8" />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
