import { describe, it, expect, beforeAll, afterEach } from 'vitest'
import { db } from '../server/db'
import { tasks } from '../shared/schema'
import { eq, like } from 'drizzle-orm'
import { TEST_USER_ID, TEST_PROJECT_ID, TEST_TASK_PREFIX } from './setup'
import express from 'express'
import { registerRoutes } from '../server/routes'
import request from 'supertest'

// Create test app
let app: express.Express
let server: any

beforeAll(async () => {
  app = express()
  app.use(express.json())
  
  // Mock authentication middleware for tests - this needs to run before routes
  app.use((req: any, res, next) => {
    req.user = {
      claims: {
        sub: TEST_USER_ID
      }
    }
    req.isAuthenticated = () => true
    next()
  })
  
  // Setup mock auth routes to replace real ones
  app.get('/api/auth/user', (req: any, res) => {
    res.json({
      id: TEST_USER_ID,
      email: 'test@example.com',
      firstName: 'Test',
      lastName: 'User'
    })
  })
  
  // Add task routes manually to bypass auth setup
  const { storage } = await import('../server/storage')
  
  app.get('/api/tasks', async (req: any, res) => {
    try {
      const userId = req.user.claims.sub
      const projectId = parseInt(req.query.projectId as string)
      const tasks = await storage.getTasksByProject(projectId)
      res.json(tasks)
    } catch (error) {
      console.error('Error fetching tasks:', error)
      res.status(500).json({ message: 'Failed to fetch tasks' })
    }
  })
  
  app.post('/api/tasks', async (req: any, res) => {
    try {
      const userId = req.user.claims.sub
      const task = await storage.createTask(req.body)
      res.status(201).json(task)
    } catch (error) {
      console.error('Error creating task:', error)
      res.status(400).json({ message: 'Failed to create task' })
    }
  })
  
  app.patch('/api/tasks/:id', async (req: any, res) => {
    try {
      const userId = req.user.claims.sub
      const taskId = parseInt(req.params.id)
      const task = await storage.updateTask(taskId, req.body)
      if (!task) {
        return res.status(404).json({ message: 'Task not found' })
      }
      res.json(task)
    } catch (error) {
      console.error('Error updating task:', error)
      res.status(500).json({ message: 'Failed to update task' })
    }
  })
  
  app.delete('/api/tasks/:id', async (req: any, res) => {
    try {
      const userId = req.user.claims.sub
      const taskId = parseInt(req.params.id)
      const deleted = await storage.deleteTask(taskId)
      if (!deleted) {
        return res.status(404).json({ message: 'Task not found' })
      }
      res.json({ message: 'Task deleted successfully' })
    } catch (error) {
      console.error('Error deleting task:', error)
      res.status(500).json({ message: 'Failed to delete task' })
    }
  })
})

// Clean up test tasks after each test
afterEach(async () => {
  await db.delete(tasks).where(like(tasks.name, `${TEST_TASK_PREFIX}%`))
})

describe('Task API Tests', () => {
  describe('GET /api/tasks', () => {
    it('should retrieve tasks for a project successfully', async () => {
      // Create a test task first
      const testTask = await db.insert(tasks).values({
        projectId: TEST_PROJECT_ID,
        name: `${TEST_TASK_PREFIX}Get_Test_Task`,
        description: 'Test task for GET endpoint',
        status: 'pending',
        priority: '2',
        size: 'M',
      }).returning()

      const response = await request(app)
        .get(`/api/tasks?projectId=${TEST_PROJECT_ID}`)
        .expect(200)

      expect(response.body).toBeInstanceOf(Array)
      expect(response.body.length).toBeGreaterThan(0)
      
      const task = response.body.find((t: any) => t.name === `${TEST_TASK_PREFIX}Get_Test_Task`)
      expect(task).toBeDefined()
      expect(task.name).toBe(`${TEST_TASK_PREFIX}Get_Test_Task`)
      expect(task.description).toBe('Test task for GET endpoint')
      expect(task.status).toBe('pending')
      expect(task.priority).toBe('2')
      expect(task.size).toBe('M')
      expect(task.projectId).toBe(TEST_PROJECT_ID)
    })

    it('should return empty array when no tasks exist for project', async () => {
      const response = await request(app)
        .get('/api/tasks?projectId=999998')
        .expect(200)

      expect(response.body).toBeInstanceOf(Array)
      expect(response.body.length).toBe(0)
    })
  })

  describe('POST /api/tasks', () => {
    it('should create a new task successfully', async () => {
      const newTask = {
        projectId: TEST_PROJECT_ID,
        name: `${TEST_TASK_PREFIX}Post_Test_Task`,
        description: 'Test task for POST endpoint',
        priority: '1',
        size: 'L',
        status: 'pending'
      }

      const response = await request(app)
        .post('/api/tasks')
        .send(newTask)
        .expect(201)

      expect(response.body).toMatchObject({
        name: newTask.name,
        description: newTask.description,
        projectId: TEST_PROJECT_ID,
        status: 'pending',
        priority: '1',
        size: 'L'
      })
      expect(response.body.id).toBeDefined()
      expect(response.body.createdAt).toBeDefined()
      // Note: updatedAt might not be in response, that's ok

      // Verify task was actually created in database
      const dbTask = await db.select().from(tasks).where(eq(tasks.id, response.body.id))
      expect(dbTask.length).toBe(1)
      expect(dbTask[0].name).toBe(newTask.name)
    })

    it('should reject task creation with missing required fields', async () => {
      const invalidTask = {
        description: 'Task without name or projectId',
        priority: '1',
        size: 'M'
      }

      await request(app)
        .post('/api/tasks')
        .send(invalidTask)
        .expect(400)
    })
  })

  describe('PATCH /api/tasks/:id', () => {
    it('should update an existing task successfully', async () => {
      // Create a test task first
      const testTask = await db.insert(tasks).values({
        projectId: TEST_PROJECT_ID,
        name: `${TEST_TASK_PREFIX}Patch_Test_Task`,
        description: 'Original description',
        status: 'pending',
        priority: '2',
        size: 'M',
      }).returning()

      const updateData = {
        name: `${TEST_TASK_PREFIX}Updated_Task_Name`,
        description: 'Updated description',
        status: 'completed',
        priority: '1',
        size: 'L'
      }

      const response = await request(app)
        .patch(`/api/tasks/${testTask[0].id}`)
        .send(updateData)
        .expect(200)

      expect(response.body).toMatchObject({
        id: testTask[0].id,
        name: updateData.name,
        description: updateData.description,
        status: 'completed',
        priority: '1',
        size: 'L',
        projectId: TEST_PROJECT_ID
      })

      // Verify task was actually updated in database
      const dbTask = await db.select().from(tasks).where(eq(tasks.id, testTask[0].id))
      expect(dbTask.length).toBe(1)
      expect(dbTask[0].name).toBe(updateData.name)
      expect(dbTask[0].status).toBe('completed')
    })

    it('should return 404 when updating non-existent task', async () => {
      const updateData = {
        name: `${TEST_TASK_PREFIX}Non_Existent_Task`,
        description: 'This should fail'
      }

      await request(app)
        .patch('/api/tasks/999999')
        .send(updateData)
        .expect(404)
    })
  })

  describe('DELETE /api/tasks/:id', () => {
    it('should delete an existing task successfully', async () => {
      // Create a test task first
      const testTask = await db.insert(tasks).values({
        projectId: TEST_PROJECT_ID,
        name: `${TEST_TASK_PREFIX}Delete_Test_Task`,
        description: 'Task to be deleted',
        status: 'pending',
        priority: '3',
        size: 'S',
      }).returning()

      const response = await request(app)
        .delete(`/api/tasks/${testTask[0].id}`)
        .expect(200)

      expect(response.body).toMatchObject({
        message: 'Task deleted successfully'
      })

      // Verify task was actually deleted from database
      const dbTask = await db.select().from(tasks).where(eq(tasks.id, testTask[0].id))
      expect(dbTask.length).toBe(0)
    })

    it('should return 404 when deleting non-existent task', async () => {
      await request(app)
        .delete('/api/tasks/999999')
        .expect(404)
    })
  })
})