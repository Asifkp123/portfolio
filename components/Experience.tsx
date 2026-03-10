'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/data/portfolio'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const ExperienceCard = ({ 
  experience, 
  index, 
  isLast 
}: { 
  experience: typeof portfolioData.experience[0]; 
  index: number;
  isLast: boolean;
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div className="relative">
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400 opacity-25" />
      )}

      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
        transition={{ delay: index * 0.2, duration: 0.8 }}
        className="relative pl-20 sm:pl-24 pb-12"
      >
        {/* Timeline Dot */}
        <motion.div
          className="absolute left-0 top-2 w-16 h-16 rounded-full glass-strong flex items-center justify-center z-10"
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ delay: index * 0.2 + 0.3, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.1 }}
        >
          <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
        </motion.div>

        {/* Experience Card */}
        <motion.div
          className="glass-strong rounded-2xl p-6 sm:p-8 relative overflow-hidden group"
          whileHover={{ 
            scale: 1.02,
            y: -5,
            transition: { duration: 0.3 }
          }}
        >
          {/* Hover Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-400/8 to-purple-400/8 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Shimmer Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
          />

          <div className="relative z-10">
            {/* Title and Company */}
            <div className="mb-4">
              <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-gradient">
                {experience.title}
              </h3>
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 text-gray-300">
                <span className="font-semibold text-secondary">{experience.company}</span>
                <span className="hidden sm:inline">•</span>
                <span className="text-sm text-tertiary">{experience.location}</span>
              </div>
              <p className="text-blue-400 text-sm mt-1">{experience.period}</p>
            </div>

            {/* Responsibilities */}
            <ul className="space-y-3">
              {experience.responsibilities.map((responsibility, idx) => (
                <motion.li
                  key={idx}
                  className="flex items-start gap-3 text-gray-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.2 + idx * 0.1 + 0.5 }}
                >
                  <span className="text-blue-400 mt-1.5">▹</span>
                  <span className="leading-relaxed text-secondary">{responsibility}</span>
                </motion.li>
              ))}
            </ul>

            {/* View Details Link */}
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 mt-6 text-blue-400 hover:text-blue-300 font-medium group/link"
              whileHover={{ x: 5 }}
            >
              <span>View Details</span>
              <svg
                className="w-5 h-5 group-hover/link:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.a>
          </div>

          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-15 blur-xl transition-opacity duration-500" />
        </motion.div>
      </motion.div>
    </div>
  )
}

const Experience = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Career Journey</span>
          </h2>
          <p className="text-tertiary text-lg max-w-2xl mx-auto">
            My professional path, from a junior developer to a lead engineer, focusing on creating impactful mobile experiences.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-blue-400 opacity-25" />

          {/* Experience Cards */}
          <div>
            {portfolioData.experience.map((exp, index) => (
              <ExperienceCard
                key={`${exp.company}-${index}`}
                experience={exp}
                index={index}
                isLast={index === portfolioData.experience.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

