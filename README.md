# ASIF KP - Portfolio Website

A modern, Vision Pro-inspired portfolio website built with Next.js, React, TypeScript, and Tailwind CSS. Features glassmorphism effects, smooth animations, and parallax interactions.

## Features

- 🎨 **Vision Pro-Inspired Design**: Glassmorphic UI with depth and transparency
- ✨ **Smooth Animations**: Powered by Framer Motion
- 📱 **Fully Responsive**: Optimized for all screen sizes
- 🎯 **Four Main Sections**:
  - Hero Section with dynamic background and parallax effects
  - Skills Section with animated cards (text-focused, no images)
  - Projects Section with 3D hover effects and parallax
  - Work Experience Section with timeline animation (text-focused, no images)
- 🌈 **Modern UI**: Gradient backgrounds, glassmorphism, and smooth transitions

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React** - UI library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/
│   ├── Navigation.tsx       # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── Skills.tsx          # Skills section
│   ├── Projects.tsx        # Projects section
│   ├── Experience.tsx      # Work experience section
│   ├── Contact.tsx         # Contact form
│   └── Footer.tsx          # Footer
└── data/
    └── portfolio.ts        # Portfolio data
```

## Customization

Edit `data/portfolio.ts` to update your personal information, skills, projects, and work experience.

## License

MIT

