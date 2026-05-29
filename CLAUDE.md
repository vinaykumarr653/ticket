# AI Enterprise Support Ticket Triage Copilot

A sophisticated enterprise IT support ticket management system with simulated AI-powered analysis, categorization, and prioritization capabilities.

## Project Overview

This application is a production-ready IT ticket management system designed for enterprise support teams. It features a dark-themed, modern UI with AI-powered ticket analysis, comprehensive analytics, and intelligent workflow automation.

**Key Value Propositions:**
- **AI-Powered Triage**: Simulated intelligent analysis of incoming tickets with automatic categorization, priority assignment, and team routing
- **SLA Management**: Real-time tracking of Service Level Agreement breaches and near-breach warnings
- **Comprehensive Analytics**: Multi-dimensional visualization of ticket data across categories, teams, priorities, and time periods
- **Workflow Automation**: AI-generated first responses and root cause analysis for faster resolution

---

## Technology Stack

### Frontend
- **React 18.3.1** - Modern React with hooks and functional components
- **TypeScript 5.5.3** - Full type safety across all components
- **Vite 5.4.2** - Fast build tool and development server
- **Tailwind CSS 3.4.1** - Utility-first styling with custom dark theme
- **React Router DOM 7.16.0** - Client-side routing and navigation

### UI Components & Icons
- **Lucide React 0.344.0** - Beautiful, consistent icon set (no custom icon libraries needed)
- **Custom Components** - All UI components built from scratch using Tailwind CSS

### Charts & Visualization
- **Recharts 3.8.1** - React charting library for analytics visualizations
  - Bar charts for category distribution
  - Pie charts for priority and SLA breakdowns
  - Area charts for ticket trends
  - Stacked bar charts for team workload analysis

### Date Handling
- **date-fns 4.3.0** - Modern date utility library for time-based operations

### Database & Backend
- **Supabase** - PostgreSQL database with real-time capabilities
  - Built-in authentication (disabled for demo)
  - Row Level Security (RLS) policies
  - Automatic timestamp management
  - UUID primary keys

---

## AI Simulation Model

### Important Note: AI is Simulated
**This application uses a rule-based simulation to mimic AI behavior, NOT actual machine learning models.**

The "AI Copilot" feature is a demonstration/proxy that:
- Uses keyword matching algorithms
- Applies business rules for categorization
- Generates confidence scores using randomization
- Creates templated responses based on detected patterns

### How the AI Simulation Works

#### 1. Category Detection (Rule-Based)
The system analyzes ticket title and description using keyword matching:

```typescript
// Example from CreateTicket.tsx lines 63-74
if (text.includes('access') || text.includes('permission') ||
    text.includes('login') || text.includes('authentication')) {
  category = 'Access Issue';
} else if (text.includes('database') || text.includes('data') ||
           text.includes('sync') || text.includes('record')) {
  category = 'Data Issue';
} else if (text.includes('server') || text.includes('network') ||
           text.includes('vpn') || text.includes('cpu')) {
  category = 'Infrastructure';
} else if (text.includes('request') || text.includes('need')) {
  category = 'Change Request';
} else {
  category = 'Bug';
}
```

**Categories:**
- Access Issue (authentication, permissions, login problems)
- Data Issue (database, synchronization, data integrity)
- Infrastructure (servers, network, VPN, hardware)
- Bug (software defects, errors, crashes)
- Change Request (feature requests, new requirements)

#### 2. Priority Assignment (Keyword-Based)
Priority levels are determined by urgency indicators:

```typescript
// P1 Critical (1)
if (text.includes('critical') || text.includes('urgent') ||
    text.includes('production') || text.includes('outage')) {
  priority = 1;
}
// P2 High (2)
else if (text.includes('high') || text.includes('important') ||
         text.includes('timeout') || text.includes('failure')) {
  priority = 2;
}
// P4 Low (4)
else if (text.includes('low') || text.includes('minor')) {
  priority = 4;
}
// P3 Medium (3) - default
else {
  priority = 3;
}
```

**Priority Levels:**
- **P1 Critical** (immediate response required - production outages, critical failures)
- **P2 High** (urgent attention - important issues, timeout errors)
- **P3 Medium** (standard response - most tickets, default priority)
- **P4 Low** (low priority - minor issues, routine requests)

#### 3. Team Routing (Category-Based)
Teams are automatically assigned based on ticket category:

- **Identity & Access Team** → Access Issues
- **Database Team** → Data Issues
- **Infrastructure Team** → Infrastructure problems
- **Development Team** → Bugs
- **Support Team** → Change Requests (default fallback)

#### 4. Confidence Score (Randomized)
The system generates a confidence score (85-100%) using:
```typescript
const confidence = Math.floor(Math.random() * 15) + 85;
```

This simulates the AI's certainty in its classification. In production, this would be derived from actual ML model confidence metrics.

#### 5. SLA Status Calculation
SLA tracking uses priority-based randomization:
- **P1 Critical**: 50% chance of "near_breach" or "breached"
- **P2 High**: 30% chance of "near_breach", otherwise "within_sla"
- **P3/P4**: Default to "within_sla"

This simulates real-world scenarios where high-priority tickets often have tighter SLA windows.

#### 6. Root Cause Summary (Templated)
Pre-written analysis templates based on category:

```typescript
const rootCauseSummaries = {
  'Access Issue': 'Based on the ticket details, this appears to be an ' +
    'authentication or authorization issue. The error suggests potential ' +
    'expired credentials, permission changes, or identity provider misconfiguration.',

  'Data Issue': 'Analysis indicates a data synchronization or integrity ' +
    'problem. The issue may stem from recent database changes, failed sync ' +
    'jobs, or data corruption during the last update cycle.',

  'Infrastructure': 'The symptoms suggest an infrastructure-related issue. ' +
    'This could be caused by resource constraints, network problems, server ' +
    'configuration changes, or deployment issues.',

  'Bug': 'Based on the error description and behavior, this appears to be ' +
    'a software defect. The issue likely relates to recent code changes, ' +
    'edge case handling, or integration problems.',

  'Change Request': 'This ticket represents a change request rather than ' +
    'an incident. Standard change management procedures should be followed.'
};
```

#### 7. AI-Generated First Response (Dynamic Template)
Creates customer-friendly responses with:
- Acknowledgment of the issue
- Classification details
- Priority-based expected response time
- Professional closing

```typescript
// Expected response times by priority
P1 Critical: 1 hour
P2 High: 4 hours
P3 Medium: 24 hours
P4 Low: 48 hours
```

#### 8. Duplicate Detection (Keyword-Based)
Checks for keywords like "vpn", "login", "access", "database", "server", "network"
- If found, generates a mock duplicate ticket with:
  - Random ticket number
  - Similar title
  - 85-95% similarity score

---

## Database Schema

### Tables

#### `teams`
Support teams responsible for ticket resolution.
```sql
id UUID PRIMARY KEY DEFAULT gen_random_uuid()
name TEXT UNIQUE NOT NULL
created_at TIMESTAMPTZ DEFAULT now()
```

**Teams Seeded:**
- Identity & Access Team
- Database Team
- Infrastructure Team
- Development Team
- Support Team

#### `categories`
Ticket classification categories.
```sql
id UUID PRIMARY KEY DEFAULT gen_random_uuid()
name TEXT UNIQUE NOT NULL
created_at TIMESTAMPTZ DEFAULT now()
```

**Categories Seeded:**
- Bug
- Access Issue
- Data Issue
- Infrastructure
- Change Request

#### `tickets`
Main ticket table with AI analysis results.
```sql
id UUID PRIMARY KEY DEFAULT gen_random_uuid()
ticket_number TEXT UNIQUE NOT NULL DEFAULT 'TKT-YYYYMMDD-XXXX'
title TEXT NOT NULL
description TEXT
customer_name TEXT
customer_email TEXT
department TEXT
category_id UUID REFERENCES categories(id)
priority INTEGER CHECK (priority >= 1 AND priority <= 4) DEFAULT 3
team_id UUID REFERENCES teams(id)
sla_status TEXT DEFAULT 'within_sla'
  CHECK (sla_status IN ('within_sla', 'near_breach', 'breached'))
confidence_score INTEGER CHECK (confidence_score >= 0 AND confidence_score <= 100)
status TEXT DEFAULT 'open'
  CHECK (status IN ('open', 'in_progress', 'resolved'))
ai_response TEXT
root_cause_summary TEXT
resolution_notes TEXT
created_at TIMESTAMPTZ DEFAULT now()
updated_at TIMESTAMPTZ DEFAULT now()
resolved_at TIMESTAMPTZ
```

**Ticket Number Format:** `TKT-YYYYMMDD-XXXX`
- Example: `TKT-20260529-0042`

**Status Flow:** `open` → `in_progress` → `resolved`

**SLA Statuses:**
- `within_sla` - Ticket is within service level agreement
- `near_breach` - Approaching SLA deadline
- `breached` - SLA deadline exceeded

### Security (RLS)
Row Level Security is enabled on all tables with public access policies for demo purposes:
```sql
-- Example policy
CREATE POLICY "Public read access on tickets"
  ON tickets FOR SELECT
  TO public
  USING (true);
```

**Note:** In production, policies would restrict access based on user authentication and team membership.

---

## Application Features

### 1. Dashboard (src/components/Dashboard.tsx)

**KPI Cards (6 metrics):**
- Total Tickets
- Open Tickets
- Critical Tickets (P1)
- Near SLA Breach
- Breached Tickets
- Resolved Tickets

**Advanced Filtering:**
- Full-text search (title, ticket number, customer name, description)
- Filter by category
- Filter by priority (P1-P4)
- Filter by team
- Filter by SLA status
- Filter by ticket status

**Sortable Columns:**
- Ticket ID
- Priority
- Confidence Score
- Created Date

**Pagination:**
- 8 tickets per page
- Dynamic page numbers with ellipsis
- Previous/Next navigation

**Features:**
- Real-time KPI calculations using `useMemo`
- Clickable rows to open ticket details
- Visual confidence score progress bars
- Color-coded badges for priority, SLA, and status

### 2. Create Ticket (src/components/CreateTicket.tsx)

**Ticket Form Fields:**
- Customer Name (required)
- Customer Email (required)
- Department (dropdown selection with 10 options)
- Ticket Title (required)
- Detailed Description (required, multiline)
- File Attachments (UI only, drag-and-drop zone)

**AI Analysis Process:**
1. User clicks "Analyze with AI Copilot"
2. 2-second simulated processing delay
3. Keyword analysis runs (see AI Simulation section)
4. Results displayed in AIInsightsPanel
5. User can edit AI response before saving
6. Ticket saved to database with all AI metadata

**AI Insights Generated:**
- Category classification
- Priority assignment (P1-P4)
- Team routing recommendation
- SLA status prediction
- Confidence score (85-100%)
- Root cause summary
- AI-generated first response (editable)
- Duplicate detection warning (if applicable)

### 3. AI Insights Panel (src/components/AIInsightsPanel.tsx)

**Display Components:**
- Duplicate detection warning (amber alert)
- Category badge
- Priority badge (color-coded)
- Team assignment
- SLA status badge
- Confidence score with progress bar
- Root cause summary (expandable)
- AI-generated response (editable textarea)

**User Actions:**
- **Approve Response** - Accept AI suggestions
- **Regenerate** - Run analysis again with same input
- **Save Ticket** - Persist to database

### 4. Analytics (src/components/Analytics.tsx)

**Charts & Visualizations:**

1. **Tickets by Category** (Bar Chart)
   - X-axis: Category names
   - Y-axis: Ticket count
   - Color: Cyan gradient

2. **SLA Status Breakdown** (Pie Chart)
   - Within SLA (emerald)
   - Near Breach (amber)
   - Breached (red)

3. **Team Workload Distribution** (Stacked Bar Chart)
   - X-axis: Team names
   - Y-axis: Ticket count
   - Stacks: Priority levels (P1-P4)

4. **Tickets by Priority** (Pie Chart)
   - P1 Critical (red)
   - P2 High (orange)
   - P3 Medium (blue)
   - P4 Low (emerald)

5. **Monthly Ticket Trends** (Area Chart)
   - X-axis: Months
   - Y-axis: Ticket count
   - Color: Cyan gradient with transparency

**Features:**
- Real-time data fetching from Supabase
- Responsive chart containers
- Interactive tooltips on hover
- Legend display for stacked/area charts

### 5. Ticket Details Modal (src/components/TicketDetailsModal.tsx)

**Sections:**
- Ticket metadata (ID, customer, department)
- AI Analysis results (category, priority, team, confidence)
- SLA tracking with visual indicators
- Full description display
- Root cause summary
- AI-generated response (editable)
- Resolution notes (editable, for resolved tickets)
- Status update controls
- Team reassignment capability

**Actions:**
- Update ticket status
- Change assigned team
- Edit resolution notes
- Close modal

### 6. Settings (src/components/Settings.tsx)

**Configuration Sections:**
- AI Model configuration (UI only)
- SLA thresholds
- Team assignments
- Category management
- Notification settings
- System preferences (theme, notifications, language)

**Note:** Settings are demo-only and not persisted to database.

### 7. Layout (src/components/Layout.tsx)

**Components:**
- **Sidebar Navigation:**
  - Dashboard
  - Create Ticket
  - Analytics
  - Settings
  - Active state highlighting
  - Icon + label format

- **Header:**
  - Application title
  - AI Copilot branding
  - Logo display
  - Real-time clock

---

## Component Architecture

```
src/
├── App.tsx                    # Main application component with routing
├── main.tsx                   # React entry point
├── index.css                  # Global styles and Tailwind imports
├── vite-env.d.ts              # Vite type declarations
│
├── components/
│   ├── Layout.tsx             # Main layout wrapper with sidebar & header
│   ├── Dashboard.tsx          # KPI cards and ticket table
│   ├── CreateTicket.tsx       # Ticket creation form with AI analysis
│   ├── AIInsightsPanel.tsx    # Display AI analysis results
│   ├── TicketDetailsModal.tsx # Modal for viewing/editing tickets
│   ├── Analytics.tsx          # Charts and data visualizations
│   └── Settings.tsx           # System configuration (demo)
│
├── lib/
│   └── supabase.ts            # Supabase client configuration
│
└── types/
    └── index.ts               # TypeScript type definitions
```

### Type Definitions

```typescript
// Priority levels (1 = Most Critical)
export type Priority = 1 | 2 | 3 | 4;

// SLA tracking status
export type SLAStatus = 'within_sla' | 'near_breach' | 'breached';

// Ticket lifecycle status
export type TicketStatus = 'open' | 'in_progress' | 'resolved';

// Team member assignment
export interface Team {
  id: string;
  name: string;
  created_at: string;
}

// Ticket category
export interface Category {
  id: string;
  name: string;
  created_at: string;
}

// Full ticket with optional relations
export interface Ticket {
  id: string;
  ticket_number: string;
  title: string;
  description: string | null;
  customer_name: string | null;
  customer_email: string | null;
  department: string | null;
  category_id: string | null;
  priority: Priority;
  team_id: string | null;
  sla_status: SLAStatus;
  confidence_score: number | null;
  status: TicketStatus;
  ai_response: string | null;
  root_cause_summary: string | null;
  resolution_notes: string | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
  category?: Category;  // Joined relation
  team?: Team;          // Joined relation
}

// New ticket form data
export interface NewTicket {
  title: string;
  description: string;
  customer_name: string;
  customer_email: string;
  department: string;
}

// Page navigation
export type Page = 'dashboard' | 'create' | 'analytics' | 'settings';
```

---

## Design System

### Color Palette

**Primary Colors:**
- **Cyan (Main Accent):** `#06b6d4` (cyan-500)
  - Used for: Primary buttons, links, highlights
  - Gradient: `from-cyan-500 to-blue-600`

**Semantic Colors:**
- **Emerald (Success):** `#10b981` - Resolved, Within SLA, P4 Low
- **Amber (Warning):** `#f59e0b` - Near SLA Breach
- **Red (Critical):** `#ef4444` - Breached SLA, P1 Critical
- **Orange (High):** `#f97316` - P2 High
- **Blue (Medium):** `#3b82f6` - P3 Medium, In Progress

**Neutral Colors:**
- **Slate Range:** `slate-900` to `slate-500`
  - `slate-900`: Primary background
  - `slate-800`: Card backgrounds, input fields
  - `slate-700`: Borders, hover states
  - `slate-500`: Secondary text, icons
  - `slate-400`: Primary text
  - `slate-300`: High-emphasis text
  - `white`: Headers, important text

### Typography

**Font Stack:** System font stack (no custom fonts)
- Optimized for readability and performance
- Includes: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, etc.`

**Font Sizes:**
- `text-xs`: 12px - Labels, badges, meta info
- `text-sm`: 14px - Body text, inputs
- `text-base`: 16px - Main content
- `text-lg`: 18px - Section headers
- `text-2xl`: 24px - Page titles
- `text-3xl`: 30px - Large displays

**Font Weights:**
- `font-medium`: 500 - Emphasis
- `font-semibold`: 600 - Subheadings
- `font-bold`: 700 - Headers, titles

### Spacing System

Uses Tailwind's 8px base scale:
- `p-2`: 8px padding
- `p-4`: 16px padding
- `p-6`: 24px padding
- `gap-4`: 16px gap
- `space-y-6`: 24px vertical spacing

### Border Radius

- `rounded-lg`: 8px - Inputs, small cards
- `rounded-xl`: 12px - Cards, panels
- `rounded-full`: 9999px - Badges, avatars

### Shadows

- `shadow-lg`: Elevated cards
- `shadow-cyan-500/25`: Cyan glow for primary buttons

---

## Dependencies Explained

### Core Dependencies

#### `@supabase/supabase-js@2.57.4`
- **Purpose:** PostgreSQL database connection and ORM
- **Features Used:**
  - Query builder (`from()`, `select()`, `insert()`, `update()`)
  - Relationship joining (`category:categories(*)`)
  - Real-time subscriptions (ready but not currently used)
  - Type-safe queries with TypeScript
- **Why Chosen:** Industry-standard for serverless PostgreSQL, built-in auth and RLS

#### `react@18.3.1` & `react-dom@18.3.1`
- **Purpose:** UI framework
- **Features Used:**
  - Hooks: `useState`, `useEffect`, `useMemo`
  - JSX rendering
  - Event handling
- **Why Chosen:** Most popular frontend framework, excellent TypeScript support

#### `react-router-dom@7.16.0`
- **Purpose:** Client-side routing
- **Features Used:**
  - Simple state-based navigation (not using BrowserRouter)
- **Note:** Currently using custom navigation, but router available for future expansion

#### `lucide-react@0.344.0`
- **Purpose:** Icon library
- **Features:**
  - 1000+ consistent icons
  - Tree-shakeable (only import what you use)
  - Customizable size and color
- **Icons Used:** Ticket, TrendingUp, AlertTriangle, Clock, CheckCircle, Sparkles, etc.
- **Why Chosen:**
  - Beautiful, modern design
  - No external dependencies
  - Perfect for dark themes
  - Smaller bundle size than Font Awesome

#### `recharts@3.8.1`
- **Purpose:** Data visualization
- **Features Used:**
  - BarChart, PieChart, AreaChart, LineChart
  - ResponsiveContainer for adaptive sizing
  - CartesianGrid, XAxis, YAxis, Tooltip, Legend
  - Custom cell colors
- **Why Chosen:**
  - Built specifically for React
  - Declarative API matches React paradigm
  - Good balance of simplicity and customization
  - Active maintenance and large community

#### `date-fns@4.3.0`
- **Purpose:** Date manipulation and formatting
- **Features Used:**
  - Date parsing
  - Date formatting
  - Date calculations
- **Why Chosen:**
  - Modular (tree-shakeable)
  - Immutable
  - Modern TypeScript support
  - Smaller than moment.js

### Dev Dependencies

#### `typescript@5.5.3`
- **Purpose:** Type checking and compilation
- **Configuration:**
  - `tsconfig.json`: Main config
  - `tsconfig.app.json`: Application code
  - `tsconfig.node.json`: Vite config

#### `vite@5.4.2`
- **Purpose:** Build tool and dev server
- **Features:**
  - Hot Module Replacement (HMR)
  - Fast cold start
  - Optimized builds
  - ES module support

#### `tailwindcss@3.4.1`
- **Purpose:** Utility-first CSS framework
- **Configuration:**
  - Custom color theme (dark mode)
  - Responsive breakpoints
  - Performance optimizations
- **Plugins:** `autoprefixer` for CSS vendor prefixes

#### `eslint@9.9.1`
- **Purpose:** Code quality and linting
- **Plugins:**
  - `eslint-plugin-react-hooks`: Hooks rules
  - `eslint-plugin-react-refresh`: Fast refresh validation

---

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Type checking
npm run typecheck
```

### Environment Variables

Required in `.env`:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## Key Workflows

### Creating a New Ticket

1. Navigate to "Create Ticket" page
2. Fill in customer details (name, email, department)
3. Enter ticket title and detailed description
4. Click "Analyze with AI Copilot"
5. Wait for 2-second analysis
6. Review AI insights:
   - Category classification
   - Priority assignment
   - Team routing
   - SLA status
   - Confidence score
   - Root cause summary
   - AI-generated first response
   - Duplicate detection warning (if applicable)
7. Edit AI response if needed
8. Click "Save Ticket"
9. Ticket persisted to database
10. Dashboard automatically refreshes

### Viewing and Updating Tickets

1. Dashboard displays all tickets in paginated table
2. Use filters to narrow down results
3. Click on any row to open details modal
4. View all ticket information including AI analysis
5. Update ticket status (open/in_progress/resolved)
6. Reassign to different team if needed
7. Add resolution notes for resolved tickets
8. Close modal to return to dashboard

### Analyzing Performance

1. Navigate to "Analytics" page
2. View 5 different chart visualizations:
   - Ticket distribution by category
   - SLA compliance breakdown
   - Team workload comparison
   - Priority distribution
   - Monthly ticket trends
3. Interactive tooltips on hover
4. Real-time data from database

---

## Future Enhancement Opportunities

### AI/ML Integration
- **Replace Simulation with Real ML:**
  - Use OpenAI GPT-4 API for classification
  - Train custom model on historical ticket data
  - Implement actual NLP for duplicate detection
  - Add sentiment analysis for customer emotion detection

### Authentication & Authorization
- Enable Supabase Auth (email/password)
- Add role-based access control (agent, manager, admin)
- Team-based ticket visibility restrictions
- Audit trail for all changes

### Advanced Features
- Real-time notifications (WebSockets)
- Email integration for ticket creation
- SLA countdown timers
- Bulk ticket operations
- Custom dashboard widgets
- Export functionality (CSV, PDF)
- Advanced reporting with date ranges

### Performance Optimizations
- Implement pagination at database level
- Add caching layer (React Query)
- Lazy load chart libraries
- Code splitting by route

### Mobile Responsiveness
While the application is responsive, consider:
- PWA support for mobile installation
- Touch-optimized interactions
- Offline ticket viewing

---

## Troubleshooting

### Common Issues

**"Failed to resolve import 'recharts'"**
- Solution: Run `npm install` to install all dependencies
- Verify `node_modules/recharts` directory exists

**Empty Dashboard**
- Solution: Check database connection in `.env`
- Verify migrations have run: `npm run db:reset`
- Check browser console for errors

**Build Errors**
- Solution: Run `npm run typecheck` to identify TypeScript errors
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

**Supabase Connection Errors**
- Verify `.env` variables are correct
- Check Supabase project is not paused
- Ensure RLS policies are correctly configured

---

## Version History

### v1.0.0 (Current)
- Initial release with all core features
- AI simulation for ticket triage
- 5 types of charts for analytics
- Complete CRUD operations for tickets
- Dark theme with cyan accent
- Supabase integration
- Production-ready build

---

## License

This project is built for demonstration and educational purposes.

---

## Credits

Built with modern web technologies:
- React ecosystem
- Supabase platform
- Tailwind CSS
- Recharts visualization library
- Lucide icons

Special thanks to the open-source community for these excellent tools.
