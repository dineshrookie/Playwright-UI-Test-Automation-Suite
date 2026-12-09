const { test, expect } = require('@playwright/test');
const tasks = require('../data/todoTasks');

async function addTask(page, taskName) {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill(taskName);
  await input.press('Enter');
}

function todoItem(page, taskName) {
  return page.locator('.todo-list li').filter({ hasText: taskName });
}

test.describe('Playwright TodoMVC', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  });

  test('adds a single task', async ({ page }) => {
    await addTask(page, tasks.single);

    await expect(todoItem(page, tasks.single)).toBeVisible();
    await expect(page.locator('.todo-count')).toContainText('1 item left');
  });

  test('adds multiple tasks', async ({ page }) => {
    await addTask(page, tasks.first);
    await addTask(page, tasks.second);

    await expect(page.locator('.todo-list li')).toHaveCount(2);
    await expect(page.locator('.todo-count')).toContainText('2 items left');
  });

  test('marks a task complete and verifies active and completed views', async ({ page }) => {
    await addTask(page, tasks.first);
    await addTask(page, tasks.second);
    await todoItem(page, tasks.first).getByRole('checkbox').check();

    await expect(todoItem(page, tasks.first)).toHaveClass(/completed/);
    await expect(page.locator('.todo-count')).toContainText('1 item left');

    await page.getByRole('link', { name: 'Active' }).click();
    await expect(todoItem(page, tasks.second)).toBeVisible();
    await expect(todoItem(page, tasks.first)).toHaveCount(0);

    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(todoItem(page, tasks.first)).toBeVisible();
    await expect(todoItem(page, tasks.second)).toHaveCount(0);
  });

  test('edits an existing task', async ({ page }) => {
    const updatedTask = 'Draft and review a test case';
    await addTask(page, tasks.editable);
    const item = todoItem(page, tasks.editable);
    await item.getByText(tasks.editable, { exact: true }).dblclick();

    const editInput = item.locator('input.edit');
    await editInput.fill(updatedTask);
    await editInput.press('Enter');

    await expect(todoItem(page, updatedTask)).toBeVisible();
    await expect(todoItem(page, tasks.editable)).toHaveCount(0);
  });

  test('deletes a task', async ({ page }) => {
    await addTask(page, tasks.single);
    const item = todoItem(page, tasks.single);
    await item.hover();
    await item.locator('button.destroy').click();

    await expect(page.locator('.todo-list li')).toHaveCount(0);
    await expect(page.locator('.todo-count')).toHaveCount(0);
  });

  test('clears completed tasks and verifies the remaining count', async ({ page }) => {
    await addTask(page, tasks.completedOne);
    await addTask(page, tasks.completedTwo);
    await addTask(page, tasks.remaining);
    await todoItem(page, tasks.completedOne).getByRole('checkbox').check();
    await todoItem(page, tasks.completedTwo).getByRole('checkbox').check();

    await page.getByRole('button', { name: 'Clear completed' }).click();

    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(todoItem(page, tasks.remaining)).toBeVisible();
    await expect(page.locator('.todo-count')).toContainText('1 item left');
    await expect(page.getByRole('button', { name: 'Clear completed' })).toHaveCount(0);
  });
});
