# Overview

This is a full-stack web application built with React (frontend) and Express.js (backend). The application uses a modern tech stack with TypeScript, Tailwind CSS, and includes a robust UI component library based on shadcn/ui. The backend is set up with Drizzle ORM for database operations and includes session management capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

- **Celebration Component Enhancement (January 2025)**: Improved celebration UI positioning and animations
  - Moved animated emojis below "Congratulations!" text for cleaner layout
  - Removed background emoji animations and floating confetti overlays
  - Streamlined modal design with focused celebration effects
  - Enhanced user experience with better visual hierarchy
  - Added External API integrations layer to architecture diagram (yellow)

- **Completion Celebration Feature (January 2025)**: Implemented festive project completion celebrations
  - Added CompletionCelebration component with modal overlay and auto-hide functionality
  - Integrated memegen.link API for dynamic celebratory meme generation
  - 20 predefined meme templates with random selection and "lines: 2" property
  - Triggers automatically when all project tasks are completed (100% completion)
  - Real-time API calls generate unique celebration images on-the-fly
  - Modal closes after 5 seconds or when clicking outside the component
  - Embedded in ProjectTaskList component with completion state detection

- **Project Completeness API (January 2025)**: Added GET /api/project_completeness endpoint
  - Input parameter: project=name (project name as query parameter)
  - Returns JSON with project name and completion ratio (e.g., {"project":"Week plan","done":"5/6"})
  - Handles project not found with {"error":"Project not found"} response
  - Validates required parameter with appropriate error messages
  - Uses completedAt field to determine task completion status

- **Task Deletion Feature (January 2025)**: Implemented task deletion with cross icon
  - Added cross (X) icon on hover for each task in the task list
  - Clicking cross icon deletes task from both UI and database immediately
  - Fixed DELETE API response handling (204 no content)
  - Added proper cache invalidation for real-time UI updates

- **Project Name Editing (January 2025)**: Added inline project name editing functionality
  - Edit pencil icon appears on hover in both header and sidebar project list
  - Clicking enables inline editing with input field auto-focus
  - Enter saves, Escape cancels, blur also saves changes
  - Added PATCH /api/projects/:id endpoint for project updates
  - Empty names are not saved (validation included)
  - Real-time UI updates with proper state management

- **Architecture Documentation (January 2025)**: Created comprehensive system architecture diagram
  - Added SVG architecture diagram showing all system layers and components
  - Documented four-layer architecture: Frontend, API, Service, Database
  - Detailed component relationships, data flow, and API endpoints
  - Added textual architecture overview with technical implementation details

- **Project UI Implementation (January 2025)**: Completed multi-project user interface
  - Replaced dropdown with clean project list in sidebar navigation
  - Added project selection highlighting with orange background for active project
  - Moved "Add new project" button to bottom of project list for better UX
  - Implemented project-specific task filtering with proper API integration
  - Updated ProjectTaskList component to accept project ID for task filtering
  - Added project creation modal with inline form and validation

- **Projects Implementation (January 2025)**: Added multi-project support to task management system
  - Created `projects` table with id and name fields for organizing tasks by project
  - Added foreign key relationship from tasks to projects (project_id column)
  - Established Drizzle ORM relations between projects and tasks (one-to-many)
  - Created "Week plan" project and linked all 9 existing tasks to it
  - Added project CRUD operations to storage interface and API routes
  - Backend now supports `/api/projects` endpoints for project management
  - Enhanced API with `/api/tasks?projectId=X` for project-specific task queries
  - Task completion feature working correctly after component refactoring

- **Component Refactoring (January 2025)**: Extracted reusable ProjectTaskList component
  - Created `ProjectTaskList` component with all task management logic (progress bar, tasks, forms)
  - Refactored Home component to use ProjectTaskList for cleaner separation of concerns
  - Preserved all existing functionality including average completion time calculation
  - Component now accepts projectName prop for multi-project reusability
  - Fixed task completion API calls to send proper completed boolean values

- **Average Completion Time Feature (January 2025)**: Enhanced progress tracking
  - Added calculation of average task completion time based on createdAt/completedAt timestamps
  - Smart time formatting: displays as days (X.Xd), hours (X.Xh), or minutes (Xmin)
  - Integrated into ProgressBar component showing "X of Y tasks, average time = Z"
  - Uses real completion data from database timestamps

- **Database Connection Fix (January 2025)**: Resolved WebSocket connection issues
  - Fixed database connection by switching from WebSocket-based Pool to HTTP-based neon client  
  - Updated `server/db.ts` to use `drizzle-orm/neon-http` instead of `drizzle-orm/neon-serverless`
  - Application now successfully connects to PostgreSQL database and loads tasks
  - All API endpoints working properly with 200 status codes

## System Architecture

![Architecture Diagram](docs/architecture-diagram.svg)

### Architecture Overview

The application follows a layered architecture pattern with clear separation of concerns across five main layers:

#### Frontend Layer (React + TypeScript)
The user interface is built with React and consists of several key components:
- **Home Component**: Manages project listing, selection, navigation, and project creation forms
- **ProjectTaskList Component**: Handles task display, filtering by project, progress tracking, completion statistics, and all task CRUD operations
- **UI Components**: Reusable components including TaskItem, AddTaskForm, TaskModal, ProgressBar, CompletionCelebration, and the shadcn/ui component library
- **CompletionCelebration Component**: Modal component with festive animations, external API integration for meme generation, and auto-hide functionality
- **State Management**: Uses React Query for server state management, caching, and synchronization, plus React state for local UI state like project selection and celebration triggers

#### API Layer (Express.js + TypeScript)
RESTful API endpoints provide data access:
- **Project Routes**: GET /api/projects (list all), GET /api/projects/:id (single project), POST /api/projects (create new), PATCH /api/projects/:id (update project name)
- **Task Routes**: GET /api/tasks?projectId=X (filtered by project), POST /api/tasks (create), PATCH /api/tasks/:id (update), DELETE /api/tasks/:id (delete task)
- **Analytics Routes**: GET /api/project_completeness?project=name (completion statistics with "X/Y" format)
- **Validation & Middleware**: Zod schema validation for type safety, comprehensive error handling, and request/response logging

#### Service Layer (Storage Interface)
Abstracted data access through the IStorage interface provides:
- Project operations: getAllProjects(), getProject(), createProject(), updateProject()
- Task operations: getAllTasks(), getTasksByProject(), createTask(), updateTask(), deleteTask()
- Clean separation between business logic and data persistence

#### Database Layer (Relational Database + ORM)
Persistent data storage with three main tables:
- **Users Table**: id, username, password (authentication infrastructure ready)
- **Projects Table**: id, name (simple project structure)
- **Tasks Table**: id, projectId (foreign key), name, description, priority, size, status, createdAt, completedAt timestamps
- **ORM Layer**: Drizzle ORM handles type-safe queries, relations (1:N between projects and tasks), and schema management

#### External API Integrations Layer
Third-party service integrations for enhanced functionality:
- **Memegen.link API**: Dynamic celebration meme generation with 20 predefined templates
  - Generates unique celebratory images with custom text overlays
  - Random template selection for varied celebration experiences
  - Real-time HTTP requests fetch images on project completion
  - Integrated into CompletionCelebration component for festive user feedback

#### Data Flow
1. **Frontend** makes HTTP requests to API endpoints and external services
2. **API Layer** validates requests and calls service methods
3. **Service Layer** executes business logic and makes SQL queries
4. **Database** returns data through ORM back up the stack
5. **External APIs** provide additional functionality like celebration memes

This architecture ensures maintainability, type safety, and clear separation of concerns while supporting the multi-project task management functionality with external service integrations.

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Routing**: Wouter for client-side routing
- **State Management**: React Query (@tanstack/react-query) for server state
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and bundling

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **Session Management**: Built-in session handling with connect-pg-simple
- **Development**: Hot reloading with tsx

## Key Components

### Database Layer
- **ORM**: Drizzle ORM configured for PostgreSQL with relations support
- **Schema**: Centralized in `shared/schema.ts` with users, projects, and tasks tables
- **Relations**: One-to-many relationship between projects and tasks with foreign key constraints
- **Migrations**: Managed through Drizzle Kit and direct SQL for schema changes
- **Storage Interface**: Abstracted storage layer with PostgreSQL database implementation including project CRUD operations
- **Database Provider**: Neon PostgreSQL with serverless connection pooling

### Authentication System
- User schema includes username/password fields
- Session management configured for PostgreSQL storage
- Storage interface provides user CRUD operations

### UI System
- Complete shadcn/ui component library with 40+ components
- Consistent theming with CSS custom properties
- Mobile-responsive design patterns
- Toast notifications and form validation

### API Layer
- RESTful API structure with `/api` prefix
- Centralized error handling middleware
- Request/response logging
- Type-safe API client with React Query integration

## Data Flow

1. **Client Requests**: Frontend makes API calls using the centralized `apiRequest` function
2. **Server Processing**: Express routes handle requests and interact with storage layer
3. **Database Operations**: Storage interface abstracts database operations using Drizzle ORM
4. **Response Handling**: Responses are processed through React Query for caching and state management
5. **UI Updates**: React components automatically update based on query state changes

## External Dependencies

### Core Dependencies
- **Database**: Neon PostgreSQL for serverless database hosting
- **UI Library**: Radix UI primitives for accessible components
- **Icons**: Lucide React for consistent iconography
- **Validation**: Zod for runtime type validation
- **Date Handling**: date-fns for date manipulation

### Development Tools
- **TypeScript**: Full type safety across the stack
- **ESBuild**: Fast bundling for production builds
- **Vite**: Development server with HMR
- **Tailwind CSS**: Utility-first CSS framework

## Deployment Strategy

### Build Process
1. **Frontend**: Vite builds React app to `dist/public`
2. **Backend**: ESBuild bundles server code to `dist/index.js`
3. **Database**: Drizzle migrations applied via `db:push` command

### Environment Configuration
- **Development**: Uses tsx for hot reloading and Vite dev server
- **Production**: Serves static files from Express with built frontend
- **Database**: Configurable via `DATABASE_URL` environment variable

### File Structure
- `client/`: React frontend application
- `server/`: Express backend application  
- `shared/`: Shared types and schemas
- `components.json`: shadcn/ui configuration
- `drizzle.config.ts`: Database configuration
- `vite.config.ts`: Frontend build configuration