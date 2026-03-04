import { test, expect } from '@playwright/test';

test('Todo List E2E Test', async ({ page }) => {
  // Navigate to the app (assuming it is running on 5173 or similar during testing, but we'll run preview for this test)
  await page.goto('http://localhost:4173');

  // Verify the header
  await expect(page.locator('h1')).toHaveText('TODO List');

  // Add a new todo
  await page.fill('input[placeholder="Add a new todo"]', 'Buy groceries');
  await page.click('button[type="submit"]');

  // Verify the todo is added
  const todoItem = page.locator('.todo-item').filter({ hasText: 'Buy groceries' });
  await expect(todoItem).toBeVisible();

  // Mark the todo as completed
  await todoItem.locator('.todo-title').click();

  // Verify it has the line-through style
  await expect(todoItem.locator('.todo-title')).toHaveCSS('text-decoration-line', 'line-through');

  // Delete the todo
  await todoItem.locator('.delete-btn').click();

  // Verify the todo is removed
  await expect(todoItem).not.toBeVisible();
});
