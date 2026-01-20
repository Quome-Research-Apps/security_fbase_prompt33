import type { Task } from "@/lib/types";
import { TaskCard } from "./task-card";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

type TaskColumnProps = {
  status: Task['status'];
  tasks: Task[];
};

const statusStyles = cva("px-2 py-1 text-xs font-medium rounded-full capitalize", {
    variants: {
      status: {
        Backlog: "bg-gray-200 text-gray-800",
        "To Do": "bg-blue-200 text-blue-800",
        "In Progress": "bg-yellow-200 text-yellow-800",
        Done: "bg-green-200 text-green-800",
        Canceled: "bg-red-200 text-red-800",
      },
    },
});

export function TaskColumn({ status, tasks }: TaskColumnProps) {
  return (
    <div className="w-80 h-full flex flex-col rounded-lg bg-gray-100 dark:bg-gray-800/50">
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-2">
            <span className={cn(statusStyles({status}))}>{status}</span>
            <span className="text-sm text-muted-foreground">{tasks.length}</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        <div className="flex flex-col gap-2">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
}
