import { useState } from 'react';
import { Search, Inbox, Calendar, ChevronRight, ChevronDown, Plus, Share, Eye, MoreHorizontal, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

export default function Home() {
  const [tasks, setTasks] = useState([
    'Finalise yearly strategy slides',
    'Write a PRD for Smart selection feature',
    'Read and comment Kate\'s PRD on analytics dashboard',
    'Prepare speaking notes for the monday\'s internal conference',
    'Prepare sprint planning',
    'Set up the A/B experiment for new map widget',
    'Clean up notes after the AI training'
  ]);
  
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');

  const handleAddTask = () => {
    if (newTaskText.trim()) {
      setTasks([...tasks, newTaskText.trim()]);
      setNewTaskText('');
      setIsAddingTask(false);
    }
  };

  const handleCancelTask = () => {
    setNewTaskText('');
    setIsAddingTask(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTask();
    } else if (e.key === 'Escape') {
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
          <button className="w-full text-left text-red-500 hover:text-red-600 font-medium flex items-center space-x-2">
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
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Filters & Labels</span>
            </div>
          </div>

          {/* My Projects */}
          <div className="pt-4">
            <div className="flex items-center space-x-2 px-2 py-1.5 text-gray-600">
              <ChevronDown className="w-4 h-4" />
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">My Projects</span>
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
          
          {/* Task List */}
          <div className="space-y-3">
            {tasks.map((task, index) => (
              <div key={index} className="flex items-center space-x-3 group">
                <Checkbox className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 focus:ring-2" />
                <span className="text-gray-700 group-hover:text-gray-900">{task}</span>
              </div>
            ))}
          </div>

          {/* Add Task Form */}
          <div className="mt-6">
            {isAddingTask ? (
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <Checkbox disabled className="w-4 h-4 text-blue-600 rounded border-gray-300 opacity-50" />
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
                onClick={() => setIsAddingTask(true)}
                className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add task</span>
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
