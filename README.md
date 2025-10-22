# Xyra AI - Conversational AI Assistant

## Overview
Xyra AI is a ChatGPT-like conversational AI application powered by Google's Gemini 2.0 Flash model. The application provides secure user authentication, persistent chat history, and a beautiful, responsive interface inspired by modern AI chat applications.

**Created By:** Xyra Official  
**Tech Stack:** React, TypeScript, Express, PostgreSQL, Gemini 2.0 Flash API  
**Authentication:** Replit Auth (OpenID Connect)

## Project Architecture

### Frontend
- **Framework:** React with TypeScript
- **Routing:** Wouter
- **State Management:** TanStack Query v5
- **UI Library:** Shadcn UI + Tailwind CSS
- **Design System:** ChatGPT-inspired with custom color palette

### Backend
- **Server:** Express.js
- **Database:** PostgreSQL with Drizzle ORM
- **AI Integration:** Google Gemini 2.0 Flash via @google/genai
- **Authentication:** Replit Auth with session storage

### Database Schema
- **users** - User accounts (managed by Replit Auth)
- **sessions** - User sessions (managed by Replit Auth)
- **conversations** - Chat conversation metadata
- **messages** - Individual messages within conversations

## Features

### Implemented (MVP)
✅ User authentication with Replit Auth (Google, GitHub, Email login)  
✅ Landing page for logged-out users  
✅ Main chat interface with sidebar navigation  
✅ Conversation management (create, view, delete)  
✅ Real-time AI chat with Gemini 2.0 Flash  
✅ Message persistence in PostgreSQL  
✅ Conversation history with timestamps  
✅ Beautiful, responsive UI matching design guidelines  
✅ Empty states and loading skeletons  
✅ User profile with logout functionality

### Color Palette
- **Primary Green:** #10A37F (HSL: 165, 77%, 35%) - AI responses, primary actions
- **Dark Grey:** #343541 (HSL: 222, 13%, 21%) - Sidebar background
- **Light Grey:** #F7F7F8 (HSL: 220, 9%, 97%) - AI message bubbles
- **Dark Text:** #202123 (HSL: 220, 13%, 13%) - Primary text
- **Medium Grey:** #8E8EA0 (HSL: 220, 9%, 59%) - Secondary text, borders

## API Routes

### Authentication
- `GET /api/login` - Initiate Replit Auth login flow
- `GET /api/logout` - Log out and clear session
- `GET /api/callback` - OAuth callback handler
- `GET /api/auth/user` - Get current authenticated user

### Conversations
- `GET /api/conversations` - List all user's conversations
- `POST /api/conversations` - Create new conversation
- `DELETE /api/conversations/:id` - Delete conversation

### Messages
- `GET /api/conversations/:id/messages` - Get messages for conversation
- `POST /api/conversations/:id/messages` - Send message and get AI response

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string
- `GEMINI_API_KEY` - Google Gemini API key
- `SESSION_SECRET` - Session encryption secret
- `REPLIT_DOMAINS` - Allowed domains for OAuth

## Development

### Running the Application
```bash
npm run dev
```
This starts both the Vite dev server (frontend) and Express server (backend) on the same port.

### Database Migrations
```bash
npm run db:push
```
Syncs Drizzle schema changes to PostgreSQL database.

## User Preferences
- Clean, minimal ChatGPT-inspired interface
- Inter font family for modern typography
- Responsive mobile-first design
- Smooth animations and transitions
- Dark mode support (future enhancement)

## Recent Changes
- **2025-10-22:** Initial project setup with complete schema and frontend components
- **2025-10-22:** Implemented Replit Auth integration with session storage
- **2025-10-22:** Created all UI components (Landing, Chat, Sidebar, Messages, Input, Empty State)
- **2025-10-22:** Configured design system with custom color palette
- **2025-10-22:** Implemented complete backend with PostgreSQL database
- **2025-10-22:** Integrated Gemini 2.0 Flash API for AI chat responses
- **2025-10-22:** Fixed authentication flow (401 handling in useAuth hook)
- **2025-10-22:** Fixed database schema for Replit Auth compatibility (removed uuid default)
- **2025-10-22:** Implemented conversation title auto-generation
- **2025-10-22:** Added conversation management (create, view, delete, switch)
- **2025-10-22:** Added message persistence with full conversation history

