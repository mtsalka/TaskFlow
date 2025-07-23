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
import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import ProjectTaskList from "@/components/ProjectTaskList";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

type Project = {
  id: number;
  name: string;
};

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");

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
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col">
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
            <div className="ml-6 mt-1">
              {projects.length > 0 ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="w-full justify-start px-2 py-1.5 h-auto font-normal text-gray-700 hover:bg-gray-100"
                    >
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                      <span>{selectedProject?.name || "My projects"}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    {projects.map((project) => (
                      <DropdownMenuItem
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        className="cursor-pointer"
                      >
                        <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                        {project.name}
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => setIsCreatingProject(true)}
                      className="cursor-pointer"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add new project
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="text-sm text-gray-500 px-2 py-1.5">
                  {projectsLoading ? "Loading..." : "My projects"}
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        {selectedProject && (
          <header className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-gray-500">My Projects / {selectedProject.name}</span>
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
        )}

        {/* Main Content */}
        <main className="flex-1 px-6 py-6">
          {isCreatingProject ? (
            <div className="max-w-md mx-auto mt-20">
              <h2 className="text-xl font-semibold mb-4">Create New Project</h2>
              <div className="space-y-4">
                <Input
                  placeholder="Project name"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreateProject()}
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
            <div className="max-w-md mx-auto mt-20 text-center">
              <h2 className="text-xl font-semibold mb-4">Create your first project to start</h2>
              <Button onClick={() => setIsCreatingProject(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </div>
          ) : selectedProject ? (
            <ProjectTaskList projectName={selectedProject.name} projectId={selectedProject.id} />
          ) : projectsLoading ? (
            <div className="text-center mt-20">Loading projects...</div>
          ) : null}
        </main>
      </div>
    </div>
  );
}