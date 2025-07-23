import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import {
  Search,
  Inbox,
  Calendar,
  ChevronRight,
  ChevronDown,
  Plus,
  Share,
  Eye,
  MoreHorizontal,
} from "lucide-react";
import TaskItem from "@/components/TaskItem";
import AddTaskForm from "@/components/AddTaskForm";
import TaskModal from "@/components/TaskModal";
import ProgressBar from "@/components/ProgressBar";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Task } from "@shared/schema";

// Utility functions to map between frontend and database structures
const mapDbTaskToFrontend = (dbTask: Task) => ({
  id: dbTask.id,
  text: dbTask.name,
  completed: dbTask.status === "Closed",
  description: dbTask.description,
  priority: dbTask.priority,
  size: dbTask.size,
  createdAt: dbTask.createdAt,
  completedAt: dbTask.completedAt,
});

const mapFrontendToDbTask = (task: { text: string; completed: boolean; description: string; priority: string; size: string }) => ({
  name: task.text,
  status: task.completed ? "Closed" : "Open",
  description: task.description,
  priority: task.priority,
  size: task.size,
});

export default function Home() {
  // Fetch tasks from database
  const { data: dbTasks = [], isLoading, error } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  // Convert database tasks to frontend format
  const tasks = dbTasks.map(mapDbTaskToFrontend);

  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskText, setNewTaskText] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [modalData, setModalData] = useState({
    title: "",
    description: "",
    priority: "1",
    size: "M",
  });

  // Mutations for task operations
  const createTaskMutation = useMutation({
    mutationFn: async (taskData: { name: string; description: string; priority: string; size: string; status: string }) => {
      const response = await apiRequest("POST", "/api/tasks", taskData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: Partial<{ name: string; description: string; priority: string; size: string; status: string }> }) => {
      const response = await apiRequest("PATCH", `/api/tasks/${id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const toggleCompletionMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: number; completed: boolean }) => {
      const response = await apiRequest("PATCH", `/api/tasks/${id}/completion`, { completed });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const handleAddTask = () => {
    if (newTaskText.trim()) {
      createTaskMutation.mutate({
        name: newTaskText.trim(),
        description: "",
        priority: "1",
        size: "M",
        status: "Open",
      });
      setNewTaskText("");
      setIsAddingTask(false);
    }
  };

  const handleEditTask = (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      setEditingTaskId(id);
      setModalData({
        title: task.text,
        description: task.description,
        priority: task.priority,
        size: task.size,
      });
      setShowModal(true);
    }
  };

  const handleModalSave = () => {
    if (modalData.title.trim()) {
      if (editingTaskId) {
        // Editing existing task
        updateTaskMutation.mutate({
          id: editingTaskId,
          updates: {
            name: modalData.title.trim(),
            description: modalData.description,
            priority: modalData.priority,
            size: modalData.size,
          }
        });
        setEditingTaskId(null);
      } else {
        // Adding new task
        createTaskMutation.mutate({
          name: modalData.title.trim(),
          description: modalData.description,
          priority: modalData.priority,
          size: modalData.size,
          status: "Open",
        });
      }
      setModalData({ title: "", description: "", priority: "1", size: "M" });
      setShowModal(false);
    }
  };

  const handleModalCancel = () => {
    setModalData({ title: "", description: "", priority: "1", size: "M" });
    setEditingTaskId(null);
    setShowModal(false);
  };

  const toggleTaskCompletion = (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      toggleCompletionMutation.mutate({
        id,
        completed: !task.completed
      });
    }
  };

  // Calculate completion statistics
  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;
  
  // Calculate average completion time
  const calculateAverageCompletionTime = () => {
    const completedTasksWithTimes = tasks.filter(task => 
      task.completed && task.createdAt && task.completedAt
    );
    
    if (completedTasksWithTimes.length === 0) {
      return null;
    }
    
    const totalCompletionTime = completedTasksWithTimes.reduce((total, task) => {
      const createdAt = new Date(task.createdAt!);
      const completedAt = new Date(task.completedAt!);
      const completionTime = completedAt.getTime() - createdAt.getTime();
      return total + completionTime;
    }, 0);
    
    const averageMs = totalCompletionTime / completedTasksWithTimes.length;
    
    // Format the time appropriately
    if (averageMs >= 24 * 60 * 60 * 1000) {
      // More than 1 day - show in days
      const days = averageMs / (24 * 60 * 60 * 1000);
      return `${days.toFixed(1)}d`;
    } else if (averageMs >= 60 * 60 * 1000) {
      // More than 1 hour but less than 1 day - show in hours
      const hours = averageMs / (60 * 60 * 1000);
      return `${hours.toFixed(1)}h`;
    } else {
      // Less than 1 hour - show in minutes
      const minutes = averageMs / (60 * 1000);
      return `${Math.round(minutes)}min`;
    }
  };
  
  const averageCompletionTime = calculateAverageCompletionTime();

  const handleCancelTask = () => {
    setNewTaskText("");
    setIsAddingTask(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTask();
    } else if (e.key === "Escape") {
      e.preventDefault();
      handleCancelTask();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-60 bg-gray-50 border-r border-gray-200 flex flex-col">
        {/* User Profile Section */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium text-sm">
              V
            </div>
            <span className="text-gray-700 font-medium">Vladimir</span>
          </div>
        </div>

        {/* Add Task Button */}
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={() => setShowModal(true)}
            className="w-full text-left text-red-500 hover:text-red-600 font-medium flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add task</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {/* Search */}
          <div className="flex items-center space-x-3 px-2 py-1.5 text-gray-700 hover:bg-gray-100 rounded-md cursor-pointer">
            <Search className="w-4 h-4" />
            <span>Search</span>
          </div>

          {/* Inbox */}
          <div className="flex items-center justify-between px-2 py-1.5 text-gray-700 hover:bg-gray-100 rounded-md cursor-pointer">
            <div className="flex items-center space-x-3">
              <Inbox className="w-4 h-4" />
              <span>Inbox</span>
            </div>
            <span className="text-gray-500 text-xs">27</span>
          </div>

          {/* Today */}
          <div className="flex items-center justify-between px-2 py-1.5 text-gray-700 hover:bg-gray-100 rounded-md cursor-pointer">
            <div className="flex items-center space-x-3">
              <Calendar className="w-4 h-4" />
              <span>Today</span>
            </div>
            <span className="text-gray-500 text-xs">5</span>
          </div>

          {/* Upcoming */}
          <div className="flex items-center space-x-3 px-2 py-1.5 text-gray-700 hover:bg-gray-100 rounded-md cursor-pointer">
            <ChevronRight className="w-4 h-4" />
            <span>Upcoming</span>
          </div>

          {/* Filters & Labels */}
          <div className="pt-4">
            <div className="flex items-center space-x-2 px-2 py-1.5 text-gray-600 hover:bg-gray-100 rounded-md cursor-pointer">
              <ChevronDown className="w-4 h-4" />
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                Filters & Labels
              </span>
            </div>
          </div>

          {/* My Projects */}
          <div className="pt-4">
            <div className="flex items-center space-x-2 px-2 py-1.5 text-gray-600">
              <ChevronDown className="w-4 h-4" />
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                My Projects
              </span>
            </div>
            <div className="ml-6 mt-1">
              <div className="flex items-center space-x-2 px-2 py-1.5 text-gray-700 hover:bg-gray-100 rounded-md cursor-pointer">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span>My Proj...</span>
                <span className="text-xs text-gray-500 ml-auto">USD: 840</span>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <header className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-gray-500">My Projects /</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-gray-700 flex items-center space-x-1">
              <Share className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button className="text-gray-500 hover:text-gray-700 flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>View: 1</span>
            </button>
            <button className="text-gray-500 hover:text-gray-700">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-6 py-6">
          <h1 className="text-xl font-medium text-gray-900 mb-6">Week plan</h1>

          {/* Progress Bar */}
          <ProgressBar 
            completedTasks={completedTasks} 
            totalTasks={totalTasks} 
            averageCompletionTime={averageCompletionTime}
          />

          {/* Task List */}
          <div className="space-y-3">
            {isLoading ? (
              <div className="text-gray-500">Loading tasks...</div>
            ) : error ? (
              <div className="text-red-500">Error loading tasks</div>
            ) : (
              tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggleCompletion={toggleTaskCompletion}
                  onEditTask={handleEditTask}
                />
              ))
            )}
          </div>

          {/* Add Task Form */}
          <AddTaskForm
            isAddingTask={isAddingTask}
            newTaskText={newTaskText}
            onNewTaskTextChange={setNewTaskText}
            onAddTask={handleAddTask}
            onCancelTask={handleCancelTask}
            onShowModal={() => {
              setEditingTaskId(null);  
              setShowModal(true);
            }}
            onKeyDown={handleKeyDown}
          />
        </main>
      </div>

      {/* Add/Edit Task Modal */}
      <TaskModal
        isOpen={showModal}
        modalData={modalData}
        onModalDataChange={setModalData}
        onSave={handleModalSave}
        onCancel={handleModalCancel}
        onOpenChange={setShowModal}
        isEditing={editingTaskId !== null}
      />
    </div>
  );
}
