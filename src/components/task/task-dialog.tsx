"use client";

import type { Task, User } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Calendar, MessageSquare, User as UserIcon } from "lucide-react";
import { users } from "@/lib/data";

type TaskDialogProps = {
  task?: Task;
  children: React.ReactNode;
};

export function TaskDialog({ task, children }: TaskDialogProps) {
  const isNewTask = !task;
  const title = isNewTask ? "Add New Task" : task.title;

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{title}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-3 gap-8 py-4">
          <div className="col-span-2 space-y-6">
            <div>
                <label className="text-sm font-medium">Description</label>
                <Textarea placeholder="Add a more detailed description..." defaultValue={task?.description} className="mt-2" />
            </div>
            <div className="space-y-4">
                <h3 className="text-sm font-medium flex items-center gap-2">
                    <MessageSquare className="w-4 h-4"/>
                    Activity
                </h3>
                {task?.comments.map(comment => (
                    <div key={comment.id} className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={comment.author.avatarUrl} />
                            <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="text-sm">
                                <span className="font-semibold">{comment.author.name}</span>
                                <span className="text-muted-foreground ml-2 text-xs">{new Date(comment.createdAt).toLocaleString()}</span>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground bg-gray-100 p-2 rounded-md">{comment.content}</p>
                        </div>
                    </div>
                ))}
                 <div className="flex items-start gap-3">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={users[0].avatarUrl} />
                        <AvatarFallback>{users[0].name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                         <Textarea placeholder="Write a comment..." />
                         <Button size="sm" className="mt-2">Save</Button>
                    </div>
                </div>
            </div>
          </div>
          <div className="col-span-1 space-y-6">
            <div className="grid gap-2">
                <h3 className="text-sm font-medium">Status</h3>
                <Select defaultValue={task?.status ?? "To Do"}>
                    <SelectTrigger>
                        <SelectValue placeholder="Set status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Backlog">Backlog</SelectItem>
                        <SelectItem value="To Do">To Do</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Done">Done</SelectItem>
                        <SelectItem value="Canceled">Canceled</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="grid gap-2">
                <h3 className="text-sm font-medium">Assignee</h3>
                <Select defaultValue={task?.assignee?.id}>
                    <SelectTrigger className="items-start">
                        <SelectValue>
                           {task?.assignee ? (
                                <div className="flex items-center gap-2">
                                <Avatar className="h-5 w-5">
                                    <AvatarImage src={task.assignee.avatarUrl} />
                                    <AvatarFallback>{task.assignee.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span>{task.assignee.name}</span>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <UserIcon className="w-5 h-5"/>
                                    <span>Unassigned</span>
                                </div>
                            )}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                         <SelectItem value="unassigned">
                             <div className="flex items-center gap-2 text-muted-foreground">
                                <UserIcon className="w-5 h-5"/>
                                <span>Unassigned</span>
                            </div>
                         </SelectItem>
                         {users.map((user: User) => (
                           <SelectItem key={user.id} value={user.id}>
                               <div className="flex items-center gap-2">
                                <Avatar className="h-5 w-5">
                                    <AvatarImage src={user.avatarUrl} />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span>{user.name}</span>
                                </div>
                           </SelectItem>
                         ))}
                    </SelectContent>
                </Select>
            </div>
             <div className="grid gap-2">
                <h3 className="text-sm font-medium">Due date</h3>
                <Button variant="outline" className="justify-start font-normal text-muted-foreground">
                    <Calendar className="mr-2 h-4 w-4" />
                    {task?.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
