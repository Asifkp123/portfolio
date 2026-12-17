'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/data/portfolio'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const metrics = [
    { label: 'Years of Experience', value: '4' },
    { label: 'Projects Completed', value: '15+' },
    { label: 'Core Expertise', value: 'Cross-Platform\nDevelopment' },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
        >
          {/* Profile Picture Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full glass-strong overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 flex items-center justify-center">
                  <span className="text-6xl sm:text-8xl font-bold text-gradient">
                    {portfolioData.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 blur-xl opacity-50" />
            </div>
          </motion.div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Hello, I'm{' '}
              <span className="text-gradient">{portfolioData.name.split(' ')[0]}</span>
              {' '}— A Passionate{' '}
              <span className="text-gradient">{portfolioData.profession}</span>
            </h2>
            <p className="text-tertiary text-lg leading-relaxed mb-8">
              I build mobile apps and web platforms end to end, from the first Figma screen to the App Store and Play Store listing. Over 4 years I've shipped apps for bakeries, charities, logistics firms, rest houses and orphanages across Kerala and the UAE.
            </p>
          </motion.div>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <h3 className="text-sm text-tertiary mb-2 uppercase tracking-wide">
                {metric.label}
              </h3>
              <p className="text-4xl sm:text-5xl font-bold text-primary whitespace-pre-line">
                {metric.value}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* About Me Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="glass-strong rounded-2xl p-8 sm:p-12"
        >
          <h3 className="text-3xl sm:text-4xl font-bold mb-6 text-primary">
            About Me
          </h3>
          <div className="space-y-6 text-secondary leading-relaxed">
            <p className="text-lg">
              I started with Flutter in 2022 and have been building production apps at Spine Codes ever since. That includes Baan Bakery on the App Store, Takatuf Qurthuba on Google Play, and Goodsway, a logistics platform with live vehicle tracking. Alongside that I design and build for clients through LeadCapp: booking apps like PURVAJ, deal marketplaces like Cravitty, the AOCIK web app for 500+ charitable homes, and the LeadCapp website itself.
            </p>
            <p className="text-lg">
              Most of my work is the hard middle of an app: role-based access, payments with proper failure and retry states, maps and location, real-time Firebase data, push notifications, and even native Wear OS with Kotlin when Flutter isn't enough. I care about clean architecture and UI that feels simple, so the people using it, whether a receptionist closing the day's cash or a donor sponsoring a meal, never have to think about it.
            </p>
          </div>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 glass rounded-full font-medium hover:bg-white/10 transition-all group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>View My Resume</span>
            <svg
              className="w-5 h-5 group-hover:translate-y-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default About
