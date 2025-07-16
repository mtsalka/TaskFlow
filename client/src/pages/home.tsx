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
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  const progressPercentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const getProgressBarColor = () => {
    if (progressPercentage < 50) return "bg-red-500";
    if (progressPercentage <= 80) return "bg-yellow-500";
    return "bg-green-500";
  };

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
              JD
            </div>
            <span className="text-gray-700 font-medium">John Doe</span>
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
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Progress</span>
              <span className="text-sm text-gray-600">
                {completedTasks} of {totalTasks} tasks
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${getProgressBarColor()} h-2 rounded-full transition-all duration-300 ease-out`}
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="mt-1 text-right">
              <span className="text-sm text-gray-600">
                {progressPercentage}%
              </span>
            </div>
          </div>

          {/* Task List */}
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center space-x-3 group">
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTaskCompletion(task.id)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 focus:ring-2"
                />
                <span
                  className={`group-hover:text-gray-900 ${task.completed ? "text-gray-500 line-through" : "text-gray-700"}`}
                >
                  {task.text}
                </span>
              </div>
            ))}
          </div>

          {/* Add Task Form */}
          <div className="mt-6">
            {isAddingTask ? (
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <Checkbox
                    disabled
                    className="w-4 h-4 text-blue-600 rounded border-gray-300 opacity-50"
                  />
                  <Input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Task name"
                    className="flex-1 border-none outline-none text-gray-700 placeholder-gray-400 focus:ring-0 shadow-none p-0"
                    autoFocus
                  />
                </div>
                <div className="flex items-center space-x-2 ml-7">
                  <Button
                    onClick={handleAddTask}
                    className="px-3 py-1.5 bg-red-500 text-white text-sm rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 h-auto"
                  >
                    Add task
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={handleCancelTask}
                    className="px-3 py-1.5 text-gray-500 text-sm hover:text-gray-700 focus:outline-none h-auto"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add task</span>
              </button>
            )}
          </div>
        </main>
      </div>

      {/* Add Task Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Task</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Task title</Label>
              <Input
                id="title"
                value={modalData.title}
                onChange={(e) =>
                  setModalData({ ...modalData, title: e.target.value })
                }
                placeholder="Enter task title"
                className="text-xs"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Task description</Label>
              <Textarea
                id="description"
                value={modalData.description}
                onChange={(e) =>
                  setModalData({ ...modalData, description: e.target.value })
                }
                placeholder="Enter task description"
                rows={3}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={modalData.priority}
                onValueChange={(value) =>
                  setModalData({ ...modalData, priority: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="size">Size</Label>
              <Select
                value={modalData.size}
                onValueChange={(value) =>
                  setModalData({ ...modalData, size: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="S">S</SelectItem>
                  <SelectItem value="M">M</SelectItem>
                  <SelectItem value="L">L</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleModalCancel}>
              Cancel
            </Button>
            <Button
              onClick={handleModalSave}
              className="bg-blue-500 hover:bg-blue-600"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
