import { Checkbox } from "@/components/ui/checkbox";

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
}

export default function TaskItem({ task, onToggleCompletion }: TaskItemProps) {
  return (
    <div className="flex items-center space-x-3 group">
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggleCompletion(task.id)}
        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 focus:ring-2"
      />
      <span
        className={`group-hover:text-gray-900 ${
          task.completed ? "text-gray-500 line-through" : "text-gray-700"
        }`}
      >
        {task.text}
      </span>
    </div>
  );
}