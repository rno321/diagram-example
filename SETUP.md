# Setup Instructions

## Required: OpenAI API Key

This project uses OpenAI's API to generate workflow diagrams from code. You need to configure your API key.

### Step 1: Get an OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Copy the key (starts with `sk-`)

### Step 2: Add to Environment Variables

Create a `.env.local` file in the root directory:

```bash
# .env.local
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### Step 3: Start the Development Server

```bash
npm run dev
```

### Step 4: Test the Demo

Visit `http://localhost:3000/demo` and try generating a workflow diagram!

---

## Alternative: Use Anthropic Claude

If you prefer to use Anthropic's Claude, you can modify `src/app/api/generate-dsl/route.ts`:

1. Get an Anthropic API key from https://console.anthropic.com/
2. Add to `.env.local`:
   ```bash
   ANTHROPIC_API_KEY=sk-ant-your-key-here
   ```
3. Update the import and model in the API route:
   ```ts
   import { anthropic } from "@ai-sdk/anthropic";
   const model = anthropic("claude-3-5-sonnet-20241022");
   ```

---

## Troubleshooting

**Error: "OpenAI API key not configured"**

- Make sure `.env.local` exists in the root directory
- Restart the dev server after adding the file
- Check that the key starts with `sk-`

**Error: "Invalid API key"**

- Verify your API key is correct
- Check your OpenAI account has credits
- Make sure there are no extra spaces in `.env.local`

**Diagram not generating**

- Check the browser console for errors
- Verify the `/api/generate-dsl` endpoint is working
- Try visiting `http://localhost:3000/api/generate-dsl` (should show status)
