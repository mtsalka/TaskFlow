import { useState } from "react";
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

export default function Home() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Finalise yearly strategy slides",
      completed: false,
      description: "",
      priority: "1",
      size: "M",
    },
    {
      id: 2,
      text: "Write a PRD for Smart selection feature",
      completed: false,
      description: "",
      priority: "2",
      size: "L",
    },
    {
      id: 3,
      text: "Read and comment Kate's PRD on analytics dashboard",
      completed: false,
      description: "",
      priority: "1",
      size: "S",
    },
    {
      id: 4,
      text: "Prepare speaking notes for the monday's internal conference",
      completed: false,
      description: "",
      priority: "3",
      size: "M",
    },
    {
      id: 5,
      text: "Prepare sprint planning",
      completed: false,
      description: "",
      priority: "2",
      size: "L",
    },
    {
      id: 6,
      text: "Set up the A/B experiment for new map widget",
      completed: false,
      description: "",
      priority: "1",
      size: "M",
    },
    {
      id: 7,
      text: "Clean up notes after the AI training",
      completed: false,
      description: "",
      priority: "3",
      size: "S",
    },
  ]);

  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskText, setNewTaskText] = useState("");
  const [nextId, setNextId] = useState(8);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({
    title: "",
    description: "",
    priority: "1",
    size: "M",
  });

  const handleAddTask = () => {
    if (newTaskText.trim()) {
      setTasks([
        ...tasks,
        {
          id: nextId,
          text: newTaskText.trim(),
          completed: false,
          description: "",
          priority: "1",
          size: "M",
        },
      ]);
      setNextId(nextId + 1);
      setNewTaskText("");
      setIsAddingTask(false);
    }
  };

  const handleModalSave = () => {
    if (modalData.title.trim()) {
      setTasks([
        ...tasks,
        {
          id: nextId,
          text: modalData.title.trim(),
          completed: false,
          description: modalData.description,
          priority: modalData.priority,
          size: modalData.size,
        },
      ]);
      setNextId(nextId + 1);
      setModalData({ title: "", description: "", priority: "1", size: "M" });
      setShowModal(false);
    }
  };

  const handleModalCancel = () => {
    setModalData({ title: "", description: "", priority: "1", size: "M" });
    setShowModal(false);
  };

  const toggleTaskCompletion = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;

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
          <ProgressBar completedTasks={completedTasks} totalTasks={totalTasks} />

          {/* Task List */}
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleCompletion={toggleTaskCompletion}
              />
            ))}
          </div>

          {/* Add Task Form */}
          <AddTaskForm
            isAddingTask={isAddingTask}
            newTaskText={newTaskText}
            onNewTaskTextChange={setNewTaskText}
            onAddTask={handleAddTask}
            onCancelTask={handleCancelTask}
            onShowModal={() => setShowModal(true)}
            onKeyDown={handleKeyDown}
          />
        </main>
      </div>

      {/* Add Task Modal */}
      <TaskModal
        isOpen={showModal}
        modalData={modalData}
        onModalDataChange={setModalData}
        onSave={handleModalSave}
        onCancel={handleModalCancel}
        onOpenChange={setShowModal}
      />
    </div>
  );
}
