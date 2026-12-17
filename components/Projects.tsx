'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { portfolioData } from '@/data/portfolio'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const ProjectCard = ({ project, index }: { project: typeof portfolioData.projects[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [isHovered, setIsHovered] = useState(false)
  const [gradientPos, setGradientPos] = useState({ x: 50, y: 50 })

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-0.5, 0.5], [5, -5])
  const rotateY = useTransform(x, [-0.5, 0.5], [-5, 5])
  const glowX = useTransform(x, [-1, 1], [-20, 20])
  const glowY = useTransform(y, [-1, 1], [-20, 20])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const relX = (e.clientX - centerX) / rect.width
    const relY = (e.clientY - centerY) / rect.height

    x.set(relX)
    y.set(relY)

    // Update gradient position
    setGradientPos({
      x: (relX + 1) * 50,
      y: (relY + 1) * 50,
    })
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
    setGradientPos({ x: 50, y: 50 })
  }

  const badge =
    project.category === 'studio' ? 'Studio / Client'
      : project.category === 'personal' ? 'Personal Project'
      : 'Company Project'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="glass-strong rounded-2xl p-6 sm:p-8 overflow-hidden relative group cursor-pointer"
    >
      {/* Parallax Background Gradient */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at ${gradientPos.x}% ${gradientPos.y}%, rgba(255, 255, 255, 0.08), transparent)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10" style={{ transform: 'translateZ(50px)' }}>
        {project.image && (
          <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-60 sm:h-64 overflow-hidden rounded-t-2xl bg-gradient-to-b from-white/10 to-white/[0.02] border-b border-white/10 flex items-end justify-center pt-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className="max-h-full max-w-[88%] object-contain object-top rounded-t-xl shadow-2xl shadow-black/50 transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        )}
        {/* Category Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${project.category === 'company'
                ? 'bg-white/20 text-white border border-white/30'
                : 'bg-zinc-500/20 text-zinc-300 border border-zinc-500/30'
              }`}
          >
            {badge}
          </span>
        </div>

        <motion.h3
          className="text-xl sm:text-2xl font-bold mb-3 text-gradient"
          animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        >
          {project.title}
        </motion.h3>

        <p className="text-secondary mb-4 leading-relaxed">
          {project.description}
        </p>

        {project.highlights?.length > 0 && (
          <ul className="mb-6 space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-sm text-tertiary leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-white/50" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 glass rounded-full text-sm text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          {project.demoUrl && project.demoUrl !== '#' && (
          <motion.a
            target="_blank"
            rel="noopener noreferrer"
            href={project.demoUrl}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-white via-white/80 to-white/60 rounded-full font-medium hover:shadow-lg hover:shadow-white/20 transition-all text-black"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Live Demo</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </motion.a>
          )}
          {project.sourceUrl && project.sourceUrl !== '#' && (
          <motion.a
            target="_blank"
            rel="noopener noreferrer"
            href={project.sourceUrl}
            className="flex items-center justify-center gap-2 px-6 py-3 glass rounded-full font-medium hover:bg-white/10 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Source</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </motion.a>
          )}
        </div>
      </div>

      {/* Glow Effect */}
      <motion.div
        className="absolute -inset-1 bg-gradient-to-r from-white/20 via-zinc-400/20 to-white/20 rounded-2xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500"
        style={{
          x: glowX,
          y: glowY,
        }}
      />
    </motion.div>
  )
}

const Projects = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const studioProjects = portfolioData.projects.filter(p => p.category === 'studio')
  const personalProjects = portfolioData.projects.filter(p => p.category === 'personal')
  const companyProjects = portfolioData.projects.filter(p => p.category === 'company')

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Selected Work</span>
          </h2>
          <p className="text-tertiary text-lg max-w-2xl mx-auto">
            A collection of my recent projects showcasing my skills in Flutter development, from concept to deployment.
          </p>
        </motion.div>

        {/* Studio Projects Section */}
        {studioProjects.length > 0 && (
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-8"
            >
              <h3 className="text-2xl sm:text-3xl font-bold mb-2 flex items-center gap-3">
                <span className="text-gradient">Studio &amp; Client Projects</span>
                <span className="px-3 py-1 bg-white/15 text-white border border-white/30 rounded-full text-sm font-semibold">
                  {studioProjects.length}
                </span>
              </h3>
              <p className="text-tertiary">
                Apps and web apps I built end to end for clients, from design to launch
              </p>
            </motion.div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
              {studioProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index % 3} />
              ))}
            </div>
          </div>
        )}

        {/* Personal Projects Section */}
        {personalProjects.length > 0 && (
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <h3 className="text-2xl sm:text-3xl font-bold mb-2 flex items-center gap-3">
                <span className="text-gradient">Personal Projects</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-sm font-semibold">
                  {personalProjects.length}
                </span>
              </h3>
              <p className="text-tertiary">
                Independent projects showcasing personal initiatives and technical exploration
              </p>
            </motion.div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
              {personalProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index % 3} />
              ))}
            </div>
          </div>
        )}

        {/* Company Projects Section */}
        {companyProjects.length > 0 && (
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-8"
            >
              <h3 className="text-2xl sm:text-3xl font-bold mb-2 flex items-center gap-3">
                <span className="text-gradient">Company Projects</span>
                <span className="px-3 py-1 bg-zinc-500/20 text-zinc-300 border border-zinc-500/30 rounded-full text-sm font-semibold">
                  {companyProjects.length}
                </span>
              </h3>
              <p className="text-tertiary">
                Professional projects developed for clients and organizations
              </p>
            </motion.div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
              {companyProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index % 3} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
