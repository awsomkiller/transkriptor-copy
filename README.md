# Transcriptor - AI-Powered Transcript Management Application

A modern Next.js application for managing and analyzing transcripts with AI-powered features, built with shadcn/ui components and TypeScript.

## 🚀 Fresh Setup and Installation

### Prerequisites

Before you begin, ensure you have the following installed on your system:
- **Node.js** (version 18.0 or higher)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for cloning the repository)

### Step 1: Navigate to Project Directory

First, navigate to the project directory:

```bash
cd project
```

> **Important**: All installation and development commands should be run from the `project` directory, not the root repository directory.

### Step 2: Install Dependencies

Install all required dependencies using npm:

```bash
npm install
```

This will install all packages listed in `package.json`, including Next.js, React, TypeScript, Tailwind CSS, and all shadcn/ui components.

### Step 3: Run Development Server

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Step 4: Build for Production

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## 📦 Third-Party Packages and Their Purpose

### Core Framework

- **next** (13.5.1) - React framework for production with server-side rendering, static site generation, and API routes
- **react** (18.2.0) - JavaScript library for building user interfaces
- **react-dom** (18.2.0) - React package for working with the DOM

### Type Safety & Development

- **typescript** (5.2.2) - Adds static type definitions to JavaScript for better code quality and developer experience
- **@types/node**, **@types/react**, **@types/react-dom** - TypeScript type definitions for Node.js and React

### Styling & UI Framework

- **tailwindcss** (3.3.3) - Utility-first CSS framework for rapid UI development
- **tailwindcss-animate** (1.0.7) - Tailwind plugin for animation utilities
- **autoprefixer** (10.4.15) - PostCSS plugin to parse CSS and add vendor prefixes
- **postcss** (8.4.30) - Tool for transforming CSS with JavaScript plugins
- **class-variance-authority** (0.7.0) - Utility for creating type-safe variant APIs
- **clsx** (2.1.1) - Utility for constructing className strings conditionally
- **tailwind-merge** (2.5.2) - Utility to merge Tailwind CSS classes without style conflicts

### UI Component Libraries (shadcn/ui - Radix UI Primitives)

The application uses shadcn/ui, which is built on top of Radix UI primitives. These provide accessible, unstyled components:

- **@radix-ui/react-accordion** - Collapsible content sections
- **@radix-ui/react-alert-dialog** - Modal dialogs for alerts and confirmations
- **@radix-ui/react-avatar** - User profile pictures and avatars
- **@radix-ui/react-checkbox** - Checkbox input component
- **@radix-ui/react-collapsible** - Show/hide content sections
- **@radix-ui/react-context-menu** - Right-click context menus
- **@radix-ui/react-dialog** - Modal dialog component
- **@radix-ui/react-dropdown-menu** - Dropdown menu component
- **@radix-ui/react-hover-card** - Card that appears on hover
- **@radix-ui/react-label** - Accessible label component
- **@radix-ui/react-menubar** - Menu bar component
- **@radix-ui/react-navigation-menu** - Navigation menu component
- **@radix-ui/react-popover** - Popover component
- **@radix-ui/react-progress** - Progress indicator
- **@radix-ui/react-radio-group** - Radio button group
- **@radix-ui/react-scroll-area** - Custom scrollable area
- **@radix-ui/react-select** - Select dropdown component
- **@radix-ui/react-separator** - Visual separator component
- **@radix-ui/react-slider** - Range slider input
- **@radix-ui/react-slot** - Composition utility for components
- **@radix-ui/react-switch** - Toggle switch component
- **@radix-ui/react-tabs** - Tabbed interface component
- **@radix-ui/react-toast** - Toast notification system
- **@radix-ui/react-toggle** - Toggle button component
- **@radix-ui/react-toggle-group** - Group of toggle buttons
- **@radix-ui/react-tooltip** - Tooltip component

### Icons

- **lucide-react** (0.446.0) - Beautiful, customizable icon library with 1000+ icons

### Theme Management

- **next-themes** (0.3.0) - Theme provider for Next.js with dark mode support

### Form Handling & Validation

- **react-hook-form** (7.53.0) - Performant, flexible form library with easy validation
- **@hookform/resolvers** (3.9.0) - Validation resolvers for react-hook-form
- **zod** (3.23.8) - TypeScript-first schema validation library

### Date & Time Utilities

- **date-fns** (3.6.0) - Modern JavaScript date utility library
- **react-day-picker** (8.10.1) - Flexible date picker component

### UI Enhancement Libraries

- **react-resizable-panels** (2.1.3) - Resizable panel layout component (used for draggable column resizing)
- **cmdk** (1.0.0) - Command menu component (command palette)
- **embla-carousel-react** (8.3.0) - Carousel/slider component
- **input-otp** (1.2.4) - One-time password input component
- **vaul** (0.9.9) - Drawer component library
- **sonner** (1.5.0) - Toast notification library
- **recharts** (2.12.7) - Composable charting library built on React and D3

### Database & Backend

- **@supabase/supabase-js** (2.58.0) - JavaScript client for Supabase (backend-as-a-service)

### Build Tools

- **eslint** (8.49.0) - JavaScript linter for code quality
- **eslint-config-next** (13.5.1) - ESLint configuration for Next.js
- **@next/swc-wasm-nodejs** (13.5.1) - Next.js SWC compiler for faster builds

## 🏗️ Project Structure

```
project/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and Tailwind imports
│   ├── layout.tsx         # Root layout with font and theme setup
│   └── page.tsx           # Main application page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── theme-provider.tsx # Theme context provider
│   └── theme-toggle.tsx   # Theme switcher component
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
│   └── utils.ts          # Helper functions (cn utility)
├── components.json       # shadcn/ui configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project dependencies
```

## 🎨 Features

- **Modern UI**: Built with shadcn/ui components for a polished, accessible interface
- **Dark Mode**: Full dark mode support with theme switching
- **Responsive Design**: Mobile-first responsive layout
- **Type Safety**: Full TypeScript support
- **Resizable Layout**: Draggable column resizing for optimal workspace
- **Transcript Management**: Table-based transcript display with hover actions
- **Download Options**: Comprehensive download dialog with multiple format options

## 🔧 Configuration

### Font

The application uses **Poppins** font family, configured in `app/layout.tsx` and `app/globals.css`.

### Theme

Theme configuration is managed through `components/theme-provider.tsx` and supports system, light, and dark modes.

## 📝 Notes

- Ensure you're in the `project` directory before running any npm commands
- The application uses Next.js 13 App Router
- All UI components are from shadcn/ui, which are customizable and accessible
- The project follows TypeScript best practices with strict type checking

## 🤝 Contributing

When contributing to this project, please ensure:
1. You're working from the `project` directory
2. All TypeScript types are properly defined
3. Components follow the existing shadcn/ui patterns
4. Code passes linting and type checking

## 📄 License

This project is private and proprietary.

