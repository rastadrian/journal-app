# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based web application built with TypeScript and Vite. It's a standard starter template that provides a minimal setup to get React working in Vite with Hot Module Replacement (HMR) and ESLint rules.

## Development Setup

### Key Commands
- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint for code linting
- `npm run preview` - Preview the production build

### Architecture and Structure
- **Framework**: React 19.2.0 with TypeScript 5.9.3
- **Build Tool**: Vite 7.3.1
- **Main Application File**: `src/App.tsx` contains the main component with a counter example
- **Entry Point**: `src/main.tsx` renders the React app
- **Configuration**:
  - `vite.config.ts` - Vite configuration using React plugin
  - `tsconfig.app.json` and `tsconfig.node.json` - TypeScript configurations
  - `eslint.config.js` - ESLint configuration

### Key Features
- Uses React's strict mode
- Implements Fast Refresh for hot module replacement
- TypeScript type checking with strict mode enabled
- ESLint with React hooks and React refresh plugins
- Default template shows a basic counter component with Vite and React logos

The application is a clean starter template with no modifications beyond the standard Vite React template setup, making it a base for building more complex React applications.