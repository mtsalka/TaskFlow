import { beforeAll, afterAll } from 'vitest'
import { db } from '../server/db'
import { tasks, projects, users } from '../shared/schema'
import { eq, like } from 'drizzle-orm'

// Test user ID for all test operations
export const TEST_USER_ID = 'test-user-12345'
export const TEST_TASK_PREFIX = 'TEST_TASK_'

// We'll get the actual test project ID after creating it
export let TEST_PROJECT_ID: number

// Clean up test data after all tests complete
afterAll(async () => {
  try {
    console.log('🧹 Cleaning up test data...')
    
    // Delete test tasks (those with TEST_TASK_ prefix in name)
    const deletedTasks = await db
      .delete(tasks)
      .where(like(tasks.name, `${TEST_TASK_PREFIX}%`))
      .returning({ id: tasks.id })
    
    // Delete test projects (those with TEST_ prefix in name)
    const deletedProjects = await db
      .delete(projects)
      .where(like(projects.name, 'TEST_%'))
      .returning({ id: projects.id })
    
    // Delete test user
    await db
      .delete(users)
      .where(eq(users.id, TEST_USER_ID))
    
    console.log(`✅ Cleaned up ${deletedTasks.length} test tasks, ${deletedProjects.length} test projects, and test user`)
  } catch (error) {
    console.error('❌ Error cleaning up test data:', error)
  }
})

// Ensure we have a test user and project for our tests
beforeAll(async () => {
  try {
    console.log('🔧 Setting up test environment...')
    
    // Check if test user exists, create if not
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.id, TEST_USER_ID))
      .limit(1)
    
    if (existingUser.length === 0) {
      await db.insert(users).values({
        id: TEST_USER_ID,
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
      })
      console.log('✅ Created test user')
    } else {
      console.log('✅ Test user already exists')
    }
    
    // Check if test project exists, create if not
    const existingProject = await db
      .select()
      .from(projects)
      .where(like(projects.name, 'TEST_Project_for_API_Tests'))
      .limit(1)
    
    if (existingProject.length === 0) {
      const newProject = await db.insert(projects).values({
        userId: TEST_USER_ID,
        name: 'TEST_Project_for_API_Tests',
      }).returning()
      TEST_PROJECT_ID = newProject[0].id
      console.log(`✅ Created test project with ID: ${TEST_PROJECT_ID}`)
    } else {
      TEST_PROJECT_ID = existingProject[0].id
      console.log(`✅ Test project already exists with ID: ${TEST_PROJECT_ID}`)
    }
  } catch (error) {
    console.error('❌ Error setting up test environment:', error)
    throw error
  }
})