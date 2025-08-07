import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTaskSchema, insertProjectSchema, type InsertTask } from "@shared/schema";
import { z } from "zod";
import { getTaskPrioritizationAdvice } from "./ai-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // Project routes
  
  // GET /api/projects - Get all projects
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  // GET /api/projects/:id - Get a specific project
  app.get("/api/projects/:id", async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      if (isNaN(projectId)) {
        return res.status(400).json({ error: "Invalid project ID" });
      }
      
      const project = await storage.getProject(projectId);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      
      res.json(project);
    } catch (error) {
      console.error("Error fetching project:", error);
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  // POST /api/projects - Create a new project
  app.post("/api/projects", async (req, res) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid project data", details: error.errors });
      }
      console.error("Error creating project:", error);
      res.status(500).json({ error: "Failed to create project" });
    }
  });

  // PATCH /api/projects/:id - Update a project
  app.patch("/api/projects/:id", async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      if (isNaN(projectId)) {
        return res.status(400).json({ error: "Invalid project ID" });
      }

      // Validate partial update data
      const partialProjectSchema = insertProjectSchema.partial();
      const validatedData = partialProjectSchema.parse(req.body);
      
      const project = await storage.updateProject(projectId, validatedData);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      
      res.json(project);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid project data", details: error.errors });
      }
      console.error("Error updating project:", error);
      res.status(500).json({ error: "Failed to update project" });
    }
  });

  // GET /api/project_completeness - Get project completion statistics
  app.get("/api/project_completeness", async (req, res) => {
    try {
      const { project: projectName } = req.query;
      
      if (!projectName || typeof projectName !== "string") {
        return res.status(400).json({ error: "Project name parameter is required" });
      }

      // Find project by name
      const projects = await storage.getAllProjects();
      const project = projects.find(p => p.name === projectName);
      
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      // Get tasks for this project
      const tasks = await storage.getTasksByProject(project.id);
      const totalTasks = tasks.length;
      const completedTasks = tasks.filter(task => task.completedAt !== null).length;

      res.json({
        project: projectName,
        done: `${completedTasks}/${totalTasks}`
      });
    } catch (error) {
      console.error("Error fetching project completeness:", error);
      res.status(500).json({ error: "Failed to fetch project completeness" });
    }
  });

  // Task routes
  
  // GET /api/tasks - Get all tasks (optionally filtered by project)
  app.get("/api/tasks", async (req, res) => {
    try {
      const { projectId } = req.query;
      
      if (projectId) {
        const projectIdNum = parseInt(projectId as string);
        if (isNaN(projectIdNum)) {
          return res.status(400).json({ error: "Invalid project ID" });
        }
        const tasks = await storage.getTasksByProject(projectIdNum);
        res.json(tasks);
      } else {
        const tasks = await storage.getAllTasks();
        res.json(tasks);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  // GET /api/tasks/:id - Get a specific task
  app.get("/api/tasks/:id", async (req, res) => {
    try {
      const taskId = parseInt(req.params.id);
      if (isNaN(taskId)) {
        return res.status(400).json({ error: "Invalid task ID" });
      }
      
      const task = await storage.getTask(taskId);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      
      res.json(task);
    } catch (error) {
      console.error("Error fetching task:", error);
      res.status(500).json({ error: "Failed to fetch task" });
    }
  });

  // POST /api/tasks - Create a new task
  app.post("/api/tasks", async (req, res) => {
    try {
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(validatedData);
      res.status(201).json(task);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid task data", details: error.errors });
      }
      console.error("Error creating task:", error);
      res.status(500).json({ error: "Failed to create task" });
    }
  });

  // PATCH /api/tasks/:id - Update a task
  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const taskId = parseInt(req.params.id);
      if (isNaN(taskId)) {
        return res.status(400).json({ error: "Invalid task ID" });
      }

      // Validate partial update data
      const partialTaskSchema = insertTaskSchema.partial();
      const validatedData = partialTaskSchema.parse(req.body);
      
      const task = await storage.updateTask(taskId, validatedData);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      
      res.json(task);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid task data", details: error.errors });
      }
      console.error("Error updating task:", error);
      res.status(500).json({ error: "Failed to update task" });
    }
  });

  // PATCH /api/tasks/:id/completion - Toggle task completion status
  app.patch("/api/tasks/:id/completion", async (req, res) => {
    try {
      const taskId = parseInt(req.params.id);
      if (isNaN(taskId)) {
        return res.status(400).json({ error: "Invalid task ID" });
      }

      const { completed } = req.body;
      if (typeof completed !== "boolean") {
        return res.status(400).json({ error: "Completed field must be a boolean" });
      }
      
      const task = await storage.updateTaskCompletion(taskId, completed);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      
      res.json(task);
    } catch (error) {
      console.error("Error updating task completion:", error);
      res.status(500).json({ error: "Failed to update task completion" });
    }
  });

  // DELETE /api/tasks/:id - Delete a task
  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      const taskId = parseInt(req.params.id);
      if (isNaN(taskId)) {
        return res.status(400).json({ error: "Invalid task ID" });
      }
      
      const deleted = await storage.deleteTask(taskId);
      if (!deleted) {
        return res.status(404).json({ error: "Task not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting task:", error);
      res.status(500).json({ error: "Failed to delete task" });
    }
  });

  // POST /api/projects/:id/ai-advice - Get AI prioritization advice for project tasks
  app.post("/api/projects/:id/ai-advice", async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      if (isNaN(projectId)) {
        return res.status(400).json({ error: "Invalid project ID" });
      }

      // Get project to verify it exists
      const project = await storage.getProject(projectId);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      // Get tasks for the project
      const tasks = await storage.getTasksByProject(projectId);
      
      // Get AI recommendations
      const recommendations = await getTaskPrioritizationAdvice(tasks);
      
      // Store the recommendation in the project
      const recommendationString = JSON.stringify(recommendations);
      await storage.updateProjectRecommendation(projectId, recommendationString);

      res.json(recommendations);
    } catch (error) {
      console.error("Error getting AI advice:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to get AI recommendations";
      res.status(500).json({ error: errorMessage });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
