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
  Edit2,
  LogOut,
  User,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import ProjectTaskList from "@/components/ProjectTaskList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";

type Project = {
  id: number;
  name: string;
};

export default function Home() {
  const { user } = useAuth();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [isEditingProjectName, setIsEditingProjectName] = useState(false);
  const [editingProjectName, setEditingProjectName] = useState("");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Fetch all projects
  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  // Create new project mutation
  const createProjectMutation = useMutation({
    mutationFn: async (name: string) => {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      return response.json();
    },
    onSuccess: (newProject) => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      setSelectedProject(newProject);
      setIsCreatingProject(false);
      setNewProjectName("");
    },
  });

  // Update project mutation
  const updateProjectMutation = useMutation({
    mutationFn: async ({ id, name }: { id: number; name: string }) => {
      const response = await fetch(`/api/projects/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      return response.json();
    },
    onSuccess: (updatedProject) => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      setSelectedProject(updatedProject);
      setIsEditingProjectName(false);
      setEditingProjectName("");
    },
  });

  // Set first project as selected when projects are loaded
  useEffect(() => {
    if (projects.length > 0 && !selectedProject) {
      setSelectedProject(projects[0]);
    }
  }, [projects, selectedProject]);

  const handleCreateProject = () => {
    if (newProjectName.trim()) {
      createProjectMutation.mutate(newProjectName.trim());
    }
  };

  const handleStartEditingProject = () => {
    if (selectedProject) {
      setEditingProjectName(selectedProject.name);
      setIsEditingProjectName(true);
    }
  };

  const handleSaveProjectName = () => {
    if (selectedProject && editingProjectName.trim() && editingProjectName.trim() !== selectedProject.name) {
      updateProjectMutation.mutate({ id: selectedProject.id, name: editingProjectName.trim() });
    } else {
      setIsEditingProjectName(false);
      setEditingProjectName("");
    }
  };

  const handleCancelEditingProject = () => {
    setIsEditingProjectName(false);
    setEditingProjectName("");
  };
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* User Header */}
      {user && (
        <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
              className="md:hidden p-1 h-8 w-8"
            >
              {isMobileSidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
            <User className="h-5 w-5 text-gray-600" />
            <div>
              <span className="text-sm font-medium text-gray-900" data-testid="text-username">
                {user?.firstName && user?.lastName 
                  ? `${user.firstName} ${user.lastName}` 
                  : user?.email || 'User'
                }
              </span>
              {user?.email && user?.firstName && (
                <div className="text-xs text-gray-500 hidden sm:block">{user.email}</div>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.location.href = '/api/logout'}
            className="text-gray-600 hover:text-gray-900"
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Log Out</span>
          </Button>
        </div>
      )}
      
      {/* Main Layout */}
      <div className="flex flex-1 relative">
        {/* Mobile Sidebar Overlay */}
        {isMobileSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}
        
        {/* Sidebar */}
        <div className={`
          ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 transition-transform duration-300 ease-in-out
          fixed md:relative inset-y-0 left-0 z-50 md:z-0
          w-80 sm:w-80 bg-gray-50 border-r border-gray-200 flex flex-col
          ${user ? 'top-[60px] md:top-0' : 'top-0'}
        `}>
        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Add Task Button */}
        <div className="px-4 mb-4">
          <button className="w-full flex items-center space-x-2 px-3 py-2 text-orange-600 hover:bg-orange-50 rounded-md transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add task</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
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
            <div className="ml-6 mt-1 space-y-1">
              {projectsLoading ? (
                <div className="text-sm text-gray-500 px-2 py-1.5">Loading...</div>
              ) : projects.length > 0 ? (
                <>
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className={`group w-full flex items-center justify-between px-2 py-1.5 rounded-md cursor-pointer transition-colors ${
                        selectedProject?.id === project.id
                          ? "bg-orange-50 text-orange-700"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <div 
                        className="flex items-center space-x-2 flex-1"
                        onClick={() => {
                          setSelectedProject(project);
                          setIsMobileSidebarOpen(false); // Close mobile sidebar on selection
                        }}
                      >
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-left">{project.name}</span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                          handleStartEditingProject();
                        }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-200 rounded"
                      >
                        <Edit2 className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => setIsCreatingProject(true)}
                    className="w-full flex items-center space-x-2 px-2 py-1.5 text-gray-600 hover:bg-gray-100 rounded-md cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add new project</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsCreatingProject(true)}
                  className="w-full flex items-center space-x-2 px-2 py-1.5 text-gray-600 hover:bg-gray-100 rounded-md cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add new project</span>
                </button>
              )}
            </div>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white md:ml-0">
        {/* Header */}
        {selectedProject && (
          <header className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-2 min-w-0 flex-1">
              <span className="text-gray-500 text-sm hidden sm:inline">My Projects / </span>
              {isEditingProjectName ? (
                <div className="flex items-center space-x-2 flex-1">
                  <Input
                    value={editingProjectName}
                    onChange={(e) => setEditingProjectName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSaveProjectName();
                      if (e.key === "Escape") handleCancelEditingProject();
                    }}
                    onBlur={handleSaveProjectName}
                    className="h-6 px-2 text-sm sm:text-base border-gray-300 focus:border-orange-500 focus:ring-orange-500 flex-1"
                    autoFocus
                  />
                </div>
              ) : (
                <div 
                  className="group flex items-center space-x-1 cursor-pointer hover:bg-gray-50 px-1 py-0.5 rounded min-w-0"
                  onClick={handleStartEditingProject}
                >
                  <span className="text-base sm:text-lg font-semibold text-gray-900 truncate">{selectedProject.name}</span>
                  <Edit2 className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button className="text-gray-500 hover:text-gray-700 hidden sm:flex items-center space-x-1">
                <Share className="w-4 h-4" />
                <span>Share</span>
              </button>
              <button className="text-gray-500 hover:text-gray-700 hidden sm:flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>View: 1</span>
              </button>
              <button className="text-gray-500 hover:text-gray-700">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </header>
        )}

        {/* Main Content */}
        <main className="flex-1 px-4 sm:px-6 py-4 sm:py-6">
          {isCreatingProject ? (
            <div className="max-w-md mx-auto mt-8 sm:mt-20">
              <h2 className="text-lg sm:text-xl font-semibold mb-4">Create New Project</h2>
              <div className="space-y-4">
                <Input
                  placeholder="Project name"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreateProject()}
                  className="text-base"
                  autoFocus
                />
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleCreateProject}
                    disabled={!newProjectName.trim() || createProjectMutation.isPending}
                  >
                    {createProjectMutation.isPending ? "Creating..." : "Create Project"}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setIsCreatingProject(false);
                      setNewProjectName("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          ) : projects.length === 0 && !projectsLoading ? (
            <div className="max-w-md mx-auto mt-8 sm:mt-20 text-center">
              <h2 className="text-lg sm:text-xl font-semibold mb-4">Create your first project to start</h2>
              <Button onClick={() => setIsCreatingProject(true)} className="w-full sm:w-auto">
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </div>
          ) : selectedProject ? (
            <ProjectTaskList projectName={selectedProject.name} projectId={selectedProject.id} />
          ) : projectsLoading ? (
            <div className="text-center mt-8 sm:mt-20 text-sm sm:text-base">Loading projects...</div>
          ) : null}
        </main>
      </div>
      </div>
    </div>
  );
}