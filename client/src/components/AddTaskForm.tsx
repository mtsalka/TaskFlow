import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

interface AddTaskFormProps {
  isAddingTask: boolean;
  newTaskText: string;
  onNewTaskTextChange: (text: string) => void;
  onAddTask: () => void;
  onCancelTask: () => void;
  onShowModal: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

export default function AddTaskForm({
  isAddingTask,
  newTaskText,
  onNewTaskTextChange,
  onAddTask,
  onCancelTask,
  onShowModal,
  onKeyDown,
}: AddTaskFormProps) {
  return (
    <div className="mt-4 sm:mt-6">
      {isAddingTask ? (
        <div>
          <div className="flex items-center space-x-2 sm:space-x-3 mb-3">
            <Checkbox
              disabled
              className="w-4 h-4 text-blue-600 rounded border-gray-300 opacity-50 flex-shrink-0"
            />
            <Input
              type="text"
              value={newTaskText}
              onChange={(e) => onNewTaskTextChange(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Task name"
              className="flex-1 border-none outline-none text-gray-700 placeholder-gray-400 focus:ring-0 shadow-none p-0 text-sm sm:text-base"
              autoFocus
            />
          </div>
          <div className="flex items-center space-x-2 ml-6 sm:ml-7">
            <Button
              onClick={onAddTask}
              className="px-2 sm:px-3 py-1.5 bg-red-500 text-white text-xs sm:text-sm rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 h-auto"
            >
              Add task
            </Button>
            <Button
              variant="ghost"
              onClick={onCancelTask}
              className="px-2 sm:px-3 py-1.5 text-gray-500 text-xs sm:text-sm hover:text-gray-700 focus:outline-none h-auto"
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <button
          onClick={onShowModal}
          className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors text-sm sm:text-base"
        >
          <Plus className="w-4 h-4" />
          <span>Add task</span>
        </button>
      )}
    </div>
  );
}