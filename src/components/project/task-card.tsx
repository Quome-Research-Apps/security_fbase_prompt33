import type { Task } from "@/lib/types";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { MessageSquare, Paperclip } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { TaskDialog } from "../task/task-dialog";

type TaskCardProps = {
  task: Task;
};

export function TaskCard({ task }: TaskCardProps) {
  return (
    <TaskDialog task={task}>
        <Card className="hover:bg-muted/50 cursor-pointer transition-colors">
        <CardContent className="p-3">
            <p className="font-medium text-sm leading-tight">{task.title}</p>
        </CardContent>
        <CardFooter className="p-3 flex justify-between items-center">
            <div className="flex items-center gap-2 text-muted-foreground">
            {task.comments.length > 0 && 
                <div className="flex items-center gap-1 text-xs">
                    <MessageSquare className="w-4 h-4" />
                    {task.comments.length}
                </div>
            }
            {/* Placeholder for attachments */}
            {/* <div className="flex items-center gap-1 text-xs">
                <Paperclip className="w-4 h-4" />
                2
            </div> */}
            </div>
            {task.assignee && (
            <TooltipProvider>
                <Tooltip>
                <TooltipTrigger>
                    <Avatar className="h-6 w-6">
                        <AvatarImage src={task.assignee.avatarUrl} alt={task.assignee.name} />
                        <AvatarFallback>{task.assignee.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{task.assignee.name}</p>
                </TooltipContent>
                </Tooltip>
            </TooltipProvider>
            )}
        </CardFooter>
        </Card>
    </TaskDialog>
  );
}
