import type { Project } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Filter, PlusCircle, Share2, Star } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { TaskDialog } from "../task/task-dialog";

type ProjectHeaderProps = {
  project: Project;
};

export function ProjectHeader({ project }: ProjectHeaderProps) {
  return (
    <div className="flex items-center justify-between py-4 px-4 border-b bg-background/95">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-headline font-bold">{project.name}</h1>
        <Button variant="ghost" size="icon">
          <Star className="w-5 h-5 text-muted-foreground" />
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center -space-x-2">
          <TooltipProvider>
            {project.members.slice(0, 5).map((member) => (
              <Tooltip key={member.id}>
                <TooltipTrigger>
                  <Avatar className="h-8 w-8 border-2 border-background">
                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{member.name}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
           {project.members.length > 5 && (
            <Avatar className="h-8 w-8 border-2 border-background">
                <AvatarFallback>+{project.members.length - 5}</AvatarFallback>
            </Avatar>
           )}
        </div>
        <Button variant="outline" size="sm" className="gap-1">
          <Share2 className="w-4 h-4" />
          Share
        </Button>
        <Button variant="outline" size="sm" className="gap-1">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
        <TaskDialog>
            <Button size="sm" className="gap-1">
                <PlusCircle className="w-4 h-4" />
                Add Task
            </Button>
        </TaskDialog>
      </div>
    </div>
  );
}
