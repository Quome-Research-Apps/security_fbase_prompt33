import { ProjectHeader } from '@/components/project/project-header';
import { TaskColumn } from '@/components/project/task-column';
import { projects } from '@/lib/data';

const project = projects[0];
const tasks = project.tasks;

const statuses = ['Backlog', 'To Do', 'In Progress', 'Done'] as const;

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-4rem-1px)]">
      <ProjectHeader project={project} />
      <div className="flex-1 overflow-x-auto">
        <div className="inline-flex items-start gap-4 p-4 h-full">
          {statuses.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={tasks.filter((task) => task.status === status)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
