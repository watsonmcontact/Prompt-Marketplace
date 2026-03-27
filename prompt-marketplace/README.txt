# Prompt Marketplace — Deploy Instructions

## Step 1 — Sign up for Vercel
Go to https://vercel.com and create a free account.
Sign up with GitHub if you have it, otherwise email is fine.

## Step 2 — Get your Anthropic API key
Go to https://console.anthropic.com
Sign in → click "API Keys" → click "Create Key"
Copy the key (starts with sk-ant-...)
Keep it somewhere safe. You only see it once.

## Step 3 — Deploy to Vercel
1. On your Vercel dashboard, click "Add New Project"
2. Click "Deploy" under the option that says "drag and drop"
3. Drag the entire "prompt-marketplace" folder into the window
4. Click Deploy — wait about 30 seconds

## Step 4 — Add your API key to Vercel
This is the most important step. Without it the playground won't work.

1. On Vercel, go to your project → click "Settings"
2. Click "Environment Variables" in the left sidebar
3. Add a new variable:
   - Name:  ANTHROPIC_API_KEY
   - Value: your key (sk-ant-...)
4. Click Save
5. Go back to your project → click "Redeploy"

That's it. Your site is live.

---

---

## API Reference

The backend exposes a single endpoint that the site uses to run prompts through Claude.

### POST /api/run

Sends a prompt to Claude and returns the response.

**Request body (JSON):**
  - prompt  (string, required) — The text prompt to send. Max 2000 characters.
  - model   (string, optional) — Which Claude model to use. Defaults to claude-sonnet-4-20250514.

**Allowed model values:**
  - claude-sonnet-4-20250514   ← default, best balance of speed and quality
  - claude-haiku-4-5-20251001  ← fastest and cheapest
  - claude-opus-4-20250514     ← most powerful

**Example request:**
  POST https://your-project.vercel.app/api/run
  Content-Type: application/json

  {
    "prompt": "Write a product description for noise-cancelling headphones.",
    "model": "claude-haiku-4-5-20251001"
  }

**Success response (200):**
  {
    "text": "Experience silence like never before...",
    "usage": {
      "input_tokens": 12,
      "output_tokens": 87
    }
  }

**Error responses:**
  - 400 — Missing or invalid prompt, or prompt exceeds 2000 characters
  - 405 — Wrong HTTP method (only POST is allowed)
  - 500 — Internal server error (check that ANTHROPIC_API_KEY is set)

**Notes:**
  - Your API key is never exposed to the browser — it lives only in Vercel's environment variables.
  - Max response length is 1000 tokens per request.
  - Only POST requests are accepted; GET will return a 405 error.

---

## Your folder structure (do not rename anything)
prompt-marketplace/
  vercel.json        ← Vercel configuration
  api/
    run.js           ← Handles AI requests (your API key lives here securely)
  public/
    index.html       ← Your full website
