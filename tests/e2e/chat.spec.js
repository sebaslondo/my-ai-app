const { test, expect } = require("@playwright/test");
const fs = require("fs");

test("chatbot responds to question", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.fill('[data-testid="chat-input"]', "What is AI?");
  await page.click('[data-testid="send-button"]');

  const response = page.locator('[data-testid="chat-response"]').last();

  await expect(response).toBeVisible();

  const aiResponse = await response.textContent();

  fs.writeFileSync(
    "evals/outputs/last-response.json",
    JSON.stringify(
      {
        question: "What is AI?",
        answer: aiResponse,
      },
      null,
      2,
    ),
  );
});
