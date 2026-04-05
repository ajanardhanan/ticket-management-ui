# Ticket Management UI

A JIRA-like ticket management system built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- **Kanban Board**: Visual ticket board organized by status (Open, In Progress, Pending, Resolved, Closed)
- **Ticket Management**: Create, view, update, assign, and close tickets
- **Agent Management**: Create agents and view their performance ratings
- **Rating System**: Rate closed tickets and view agent average scores
- **JIRA-like UI**: Clean, professional interface inspired by Atlassian JIRA

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Cloud Run (ticket-api-server)
- **API Base URL**: https://ticket-api-server-421581751516.us-central1.run.app

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
ticket-management-ui/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page (Ticket Board)
│   ├── agents/            # Agents page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── AgentsList.tsx     # Agents management component
│   ├── CreateTicketModal.tsx
│   ├── Sidebar.tsx        # Navigation sidebar
│   ├── TicketBoard.tsx    # Main kanban board
│   ├── TicketCard.tsx     # Individual ticket card
│   └── TicketDetailModal.tsx
├── lib/                   # Utilities and services
│   ├── api.ts            # API client
│   └── utils.ts          # Helper functions
└── types/                # TypeScript type definitions
    └── index.ts
```

## Features Overview

### Ticket Board
- Kanban-style board with 5 status columns
- Priority indicators (Low, Medium, High, Urgent)
- Agent avatars
- Click ticket cards to view details

### Ticket Details
- Full ticket information
- Assign to agents
- Close tickets
- Rate closed tickets (1-5 score + feedback)

### Agents Management
- View all agents
- Create new agents
- View average ratings and total reviews
- Star rating visualization

## API Integration

The UI connects to the ticket-api-server deployed on Google Cloud Run.

### Available APIs

- **Tickets**: GET, POST, PUT (update, assign, close), RATE
- **Agents**: GET, POST, GET ratings
