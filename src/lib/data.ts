import type { Organization, Project, Task, User, Comment } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', email: 'alice@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=user-1' },
  { id: 'user-2', name: 'Bob Williams', email: 'bob@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=user-2' },
  { id: 'user-3', name: 'Charlie Brown', email: 'charlie@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=user-3' },
  { id: 'user-4', name: 'Diana Miller', email: 'diana@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=user-4' },
  { id: 'user-5', name: 'Eve Davis', email: 'eve@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=user-5' },
];

export const comments: Comment[] = [
    { id: 'comment-1', author: users[1], content: "I'll get on this right away.", createdAt: "2023-05-20T10:30:00Z"},
    { id: 'comment-2', author: users[0], content: "Thanks Bob! Let me know if you need any help.", createdAt: "2023-05-20T10:35:00Z"},
];

export const tasks: Task[] = [
  {
    id: 'task-1',
    projectId: 'proj-1',
    title: 'Design landing page mockups',
    description: 'Create high-fidelity mockups for the new landing page, focusing on a clean and modern aesthetic. Include mobile and desktop views.',
    status: 'In Progress',
    assignee: users[0],
    dueDate: '2024-08-15',
    comments: comments,
  },
  {
    id: 'task-2',
    projectId: 'proj-1',
    title: 'Develop authentication flow',
    description: 'Implement the full user authentication flow, including sign-up, sign-in, and password reset functionalities.',
    status: 'To Do',
    assignee: users[1],
    dueDate: '2024-08-20',
    comments: [],
  },
  {
    id: 'task-3',
    projectId: 'proj-1',
    title: 'Setup CI/CD pipeline',
    description: 'Configure a continuous integration and continuous deployment pipeline to automate testing and deployment.',
    status: 'Done',
    assignee: users[2],
    dueDate: '2024-08-05',
    comments: [],
  },
  {
    id: 'task-4',
    projectId: 'proj-1',
    title: 'Write API documentation',
    description: 'Document all public API endpoints. Provide examples for each request and response.',
    status: 'Backlog',
    assignee: users[3],
    comments: [],
  },
  {
    id: 'task-5',
    projectId: 'proj-1',
    title: 'User profile page UI',
    description: 'Design and implement the user profile page where users can update their information.',
    status: 'To Do',
    assignee: users[0],
    dueDate: '2024-08-25',
    comments: [],
  },
   {
    id: 'task-6',
    projectId: 'proj-1',
    title: 'Fix login button bug on mobile',
    description: 'The login button is misaligned on mobile devices with screen width less than 375px.',
    status: 'In Progress',
    assignee: users[4],
    dueDate: '2024-08-12',
    comments: [],
  },
  {
    id: 'task-7',
    projectId: 'proj-1',
    title: 'Research payment gateway integrations',
    description: 'Investigate and compare different payment gateway providers for the upcoming subscription feature.',
    status: 'Backlog',
    comments: [],
  },
];

export const projects: Project[] = [
  {
    id: 'proj-1',
    organizationId: 'org-1',
    name: 'Website Redesign',
    tasks: tasks,
    members: users,
  },
  {
    id: 'proj-2',
    organizationId: 'org-1',
    name: 'Q3 Marketing Campaign',
    tasks: [],
    members: [users[0], users[2], users[3]],
  },
];

export const organizations: Organization[] = [
  {
    id: 'org-1',
    name: 'Innovate Inc.',
    members: [
        { user: users[0], role: 'Admin'},
        { user: users[1], role: 'Member'},
        { user: users[2], role: 'Member'},
        { user: users[3], role: 'Member'},
        { user: users[4], role: 'Guest'},
    ],
    projects: projects,
  },
];
