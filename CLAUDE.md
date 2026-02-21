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

## Implementation Plan for Journal App

The application is being updated to implement a journaling web application with the following functionality:

### User Interface Requirements
- Main page shows an editor on the left for inputting journal log entries
- Grid on the right side displays all saved log entries
- Each entry should display content, type, labels, and people as badges

### API Integration Requirements
- POST request to http://localhost:8080/journal with payload: { "content" : "" }
- GET request to http://localhost:8080/journal to fetch all entries
- Response format: { "id" : UUID, "content" : "", type: "", context: { "labels": [], "people" : [] } }

### Implementation Approach
1. Create a journal entry form component with content input and submit button
2. Implement state management for journal entries
3. Add API service for communicating with the backend
4. Create journal entry card component for displaying entries
5. Implement grid layout for displaying all entries
6. Add proper error handling and loading states

The application should be built as a React component with TypeScript types, using the existing Vite + React + TypeScript setup as a foundation.

The current implementation is a basic template that will need to be extended with the journaling functionality as described in the requirements.
