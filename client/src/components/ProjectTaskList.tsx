import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import TaskItem from "@/components/TaskItem";
import AddTaskForm from "@/components/AddTaskForm";
import TaskModal from "@/components/TaskModal";
import ProgressBar from "@/components/ProgressBar";
import CompletionCelebration from "@/components/CompletionCelebration";
import { AIAdvice } from "@/components/AIAdvice";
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

interface ProjectTaskListProps {
  projectName: string;
  projectId: number;
}

export default function ProjectTaskList({ projectName, projectId }: ProjectTaskListProps) {
  // Fetch tasks from database for this specific project
  const { data: dbTasks = [], isLoading, error } = useQuery<Task[]>({
    queryKey: ["/api/tasks", "project", projectId],
    queryFn: async () => {
      const response = await fetch(`/api/tasks?projectId=${projectId}`);
      return response.json();
    },
  });

  // Convert database tasks to frontend format
  const tasks = dbTasks.map(mapDbTaskToFrontend);

  // Check if all tasks are completed for celebration
  const allTasksCompleted = tasks.length > 0 && tasks.every(task => task.completed);
  
  const [showCelebration, setShowCelebration] = useState(false);
  const [previousCompletionState, setPreviousCompletionState] = useState(false);

  // Show celebration when all tasks become completed
  useEffect(() => {
    if (allTasksCompleted && !previousCompletionState && tasks.length > 0) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 5000); // Auto-hide after 5 seconds
    }
    setPreviousCompletionState(allTasksCompleted);
  }, [allTasksCompleted, previousCompletionState, tasks.length]);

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
      const response = await apiRequest("POST", "/api/tasks", { ...taskData, projectId });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks", "project", projectId] });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: Partial<{ name: string; description: string; priority: string; size: string; status: string }> }) => {
      const response = await apiRequest("PATCH", `/api/tasks/${id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks", "project", projectId] });
    },
  });

  const toggleCompletionMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: number; completed: boolean }) => {
      const response = await apiRequest("PATCH", `/api/tasks/${id}/completion`, { completed });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks", "project", projectId] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("DELETE", `/api/tasks/${id}`, {});
      // DELETE returns 204 with no content, so we don't try to parse JSON
      return { success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks", "project", projectId] });
    },
  });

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
    setIsAddingTask(false);
    setNewTaskText("");
  };

  const handleAddTask = () => {
    if (newTaskText.trim()) {
      const taskData = mapFrontendToDbTask({
        text: newTaskText,
        completed: false,
        description: "",
        priority: "1",
        size: "M"
      });
      
      createTaskMutation.mutate(taskData);
      setNewTaskText("");
      setIsAddingTask(false);
    }
  };

  const toggleTaskCompletion = (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      toggleCompletionMutation.mutate({ id, completed: !task.completed });
    }
  };

  const handleDeleteTask = (id: number) => {
    deleteTaskMutation.mutate(id);
  };

  const handleEditTask = (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      setEditingTaskId(id);
      setModalData({
        title: task.text,
        description: task.description || "",
        priority: task.priority || "1",
        size: task.size || "M",
      });
      setShowModal(true);
    }
  };

  const handleModalSave = () => {
    if (editingTaskId !== null) {
      const updates = mapFrontendToDbTask({
        text: modalData.title,
        completed: false,
        description: modalData.description,
        priority: modalData.priority,
        size: modalData.size
      });
      
      updateTaskMutation.mutate({ id: editingTaskId, updates });
    } else {
      const taskData = mapFrontendToDbTask({
        text: modalData.title,
        completed: false,
        description: modalData.description,
        priority: modalData.priority,
        size: modalData.size
      });
      
      createTaskMutation.mutate(taskData);
    }
    setShowModal(false);
    setEditingTaskId(null);
  };

  const handleModalCancel = () => {
    setShowModal(false);
    setEditingTaskId(null);
    setModalData({
      title: "",
      description: "",
      priority: "1",
      size: "M",
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddTask();
    } else if (e.key === "Escape") {
      handleCancelTask();
    }
  };

  return (
    <div className="px-4 sm:px-0">
      <h1 className="text-lg sm:text-xl font-medium text-gray-900 mb-4 sm:mb-6">{projectName}</h1>

      {/* Progress Bar */}
      <ProgressBar 
        completedTasks={completedTasks} 
        totalTasks={totalTasks} 
        averageCompletionTime={averageCompletionTime}
      />

      {/* Task List */}
      <div className="space-y-2 sm:space-y-3">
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
              onDeleteTask={handleDeleteTask}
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

      {/* AI Advice Section */}
      <AIAdvice projectId={projectId} />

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

      {/* Celebration Modal */}
      {showCelebration && (
        <CompletionCelebration 
          projectName={projectName}
          onClose={() => setShowCelebration(false)}
        />
      )}
    </div>
  );
}