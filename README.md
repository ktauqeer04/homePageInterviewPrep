# Prepal AI

A modern web application for students to learn Computer Science study material for free and prepare for job interviews.

## Features

- Professional AppBar with Login and Sign Up buttons
- Homepage with subject tabs:
  - Object Oriented Programming
  - Database Management System
  - System Design
  - Computer Networks
  - Design Patterns
  - Data Structures and Algorithms

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Vite will print the local URL (typically `http://localhost:5173`) — open it in your browser to see the result.

## Tech Stack

- React (Vite)
- React 18
- TypeScript
- Tailwind CSS

## Project Structure

```
├── index.html
├── src/
│   ├── main.tsx                # App entry
│   ├── App.tsx                 # Homepage (tabs)
│   ├── index.css               # Global styles (Tailwind)
│   └── components/
│       └── AppBar.tsx          # Top navigation bar
└── package.json
```
