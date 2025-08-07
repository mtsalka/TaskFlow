import { Checkbox } from "@/components/ui/checkbox";
import { X } from "lucide-react";

interface Task {
  id: number;
  text: string;
  completed: boolean;
  description: string;
  priority: string;
  size: string;
}

interface TaskItemProps {
  task: Task;
  onToggleCompletion: (id: number) => void;
  onEditTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
}

export default function TaskItem({ task, onToggleCompletion, onEditTask, onDeleteTask }: TaskItemProps) {
  return (
    <div className="flex items-center justify-between group py-1 sm:py-0">
      <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggleCompletion(task.id)}
          className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 focus:ring-2 flex-shrink-0"
        />
        <span
          className={`group-hover:text-gray-900 cursor-pointer text-sm sm:text-base truncate ${
            task.completed ? "text-gray-500 line-through" : "text-gray-700"
          }`}
          onClick={() => onEditTask(task.id)}
        >
          {task.text}
        </span>
      </div>
      <button
        onClick={() => onDeleteTask(task.id)}
        className="opacity-0 group-hover:opacity-100 sm:opacity-0 opacity-60 transition-opacity p-1 hover:bg-red-100 rounded flex-shrink-0"
      >
        <X className="w-4 h-4 text-gray-400 hover:text-red-500" />
      </button>
    </div>
  );
}