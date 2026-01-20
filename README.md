# Task Manager Application

A modern task management system built with Next.js and TypeScript, featuring role-based access control for Admins, Managers, and Developers.

## Core Requirements

This application was built to meet the following specifications:

**Data Structure**
- Users with ID, name, and user type (Admin, Manager, Developer)
- Projects with ID and name
- Tasks with ID, name, assigned user, and status

**Role-Based Access Control**
- Admins can create projects
- Managers can create tasks, assign them to developers, review completed work, and mark tasks as "not completed"
- Developers can start, work on, and complete their assigned tasks

**Technical Stack**
- Framework: Next.js 15 with TypeScript
- Styling: Tailwind CSS
- Authentication: Simulated using localStorage

## Additional Features

Beyond the core requirements, I've added several enhancements to improve the user experience:

- Task priorities (Low, Medium, High) for better organization
- Task rejection with feedback so developers know what needs fixing
- Project status tracking (Active, Completed, Archived)
- Task filtering by status for easier navigation
- Statistics dashboard showing completion rates
- Responsive design that works on all devices
- Clean dark theme with smooth animations
- Reusable UI components for consistent design
- Edit functionality for tasks (managers can update task details after creation)

## Getting Started

You'll need Node.js 18 or newer installed on your computer.

Install dependencies:
```
npm install
```

Run the development server:
```
npm run dev
```

Open your browser and go to http://localhost:3000

## Test Accounts

To test different user roles, use these credentials:

Admin account:
- Username: admin
- Password: admin123

Manager account:
- Username: manager  
- Password: manager123

Developer account:
- Username: developer
- Password: dev123

## How It Works

**For Admins:**
You can create new projects and see all the work happening across your organization. The admin dashboard shows statistics about projects and tasks.

**For Managers:**
Select a project, then create tasks and assign them to developers. When developers complete tasks, you'll see them in the Review tab where you can either approve the work or send it back with notes about what needs to be fixed.

**For Developers:**
Your dashboard shows all tasks assigned to you. Click "Start" to begin working on a task, and "Complete" when you're done. If a manager sends a task back, you'll see it in the "Need Rework" filter with their feedback.

## Project Structure

The codebase is organized into these main folders:

- app/ - Pages for login and the three dashboards
- components/ - Reusable UI elements like cards, buttons, and modals
- contexts/ - State management for authentication and projects
- types/ - TypeScript definitions
- utils/ - Helper functions and constants
- data/ - Initial mock data

## Building for Production

To create a production build:
```
npm run build
```

The optimized files will be in the .next directory.

## Future Improvements

Some ideas for extending this application:

- Connect to a real backend API and database
- Add real-time updates using WebSockets
- File attachments for tasks
- Comment threads on tasks
- Email notifications
- Advanced search and filtering
- Task dependencies
- Time tracking
- Analytics and reporting

## License

This is an educational project.
