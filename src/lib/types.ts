export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
};

export type Comment = {
  id: string;
  author: User;
  content: string;
  createdAt: string;
};

export type Task = {
  id: string;
  title: string;
  status: 'Backlog' | 'To Do' | 'In Progress' | 'Done' | 'Canceled';
  assignee?: User;
  dueDate?: string;
  comments: Comment[];
  description: string;
  projectId: string;
};

export type Project = {
  id: string;
  name: string;
  tasks: Task[];
  members: User[];
  organizationId: string;
};

export type Organization = {
  id: string;
  name: string;
  members: { user: User, role: 'Admin' | 'Member' | 'Guest' }[];
  projects: Project[];
};
