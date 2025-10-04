# Workflow Diagram Integration Guide

This guide shows how to integrate the workflow diagram generator into your AI automation chatbot.

## 📦 Components Created

### 1. **DSL Generation Tool** (`src/lib/generateDSLTool.ts`)

- Vercel AI SDK tool for generating workflow DSL
- Uses `generateText` to convert code/descriptions to clean DSL JSON
- Follows all DSL rules (no styling, human-readable labels, triggers, etc.)

### 2. **Workflow Sidebar Component** (`src/components/WorkflowSidebar.tsx`)

- Modular, reusable sidebar component
- Displays workflow diagrams with expand/collapse functionality
- Shows workflow stats (node count, edge count, tasks)
- Customizable position (left/right), width, and controls

### 3. **API Endpoint** (`src/app/api/generate-dsl/route.ts`)

- REST API for DSL generation
- POST endpoint accepts code and returns DSL JSON
- Error handling and validation included

### 4. **Example Integration** (`src/examples/WorkflowChatbotExample.tsx`)

- Full example of AI chatbot with workflow sidebar
- Shows how to connect chat, DSL generation, and visualization

---

## 🚀 Quick Start

### Step 1: Install Dependencies

Already installed:

- ✅ `ai` - Vercel AI SDK
- ✅ `lucide-react` - Icons
- ✅ `@xyflow/react` - Flow diagram library

You'll need to install your AI provider:

```bash
# For OpenAI
npm install @ai-sdk/openai

# Or for Anthropic
npm install @ai-sdk/anthropic

# Or for other providers - see https://sdk.vercel.ai/providers
```

### Step 2: Set Up Environment Variables

Create `.env.local`:

```env
# Your AI provider API key
OPENAI_API_KEY=sk-...
# or
ANTHROPIC_API_KEY=sk-...
```

### Step 3: Use in Your Chatbot

#### Option A: Using the API Endpoint

```tsx
import { useState } from "react";
import WorkflowSidebar from "@/components/WorkflowSidebar";

function YourChatbot() {
  const [dsl, setDsl] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const generateDiagram = async (code: string) => {
    const response = await fetch("/api/generate-dsl", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });

    const result = await response.json();
    if (result.success) {
      setDsl(result.dsl);
      setSidebarOpen(true);
    }
  };

  return (
    <div>
      {/* Your chatbot UI */}
      <button onClick={() => generateDiagram(codeFromChat)}>
        Generate Diagram
      </button>

      {/* Workflow Sidebar */}
      <WorkflowSidebar
        dsl={dsl}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        title="Your Workflow"
      />
    </div>
  );
}
```

#### Option B: Using the Tool Directly

```tsx
import { generateWorkflowDSL } from "@/lib/generateDSLTool";
import { openai } from "@ai-sdk/openai";

const model = openai("gpt-4o-mini");
const dsl = await generateWorkflowDSL(code, model);
setDsl(dsl);
```

#### Option C: Using with AI SDK `useChat`

````tsx
import { useChat } from "ai/react";
import WorkflowSidebar from "@/components/WorkflowSidebar";

function Chat() {
  const { messages, input, handleSubmit } = useChat();
  const [dsl, setDsl] = useState(null);

  // When AI generates code, extract and generate diagram
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.role === "assistant") {
      const codeMatch = lastMessage.content.match(/```[\s\S]*?\n([\s\S]*?)```/);
      if (codeMatch) {
        generateDiagram(codeMatch[1]);
      }
    }
  }, [messages]);

  return (
    <>
      {/* Chat UI */}
      <WorkflowSidebar dsl={dsl} isOpen={true} />
    </>
  );
}
````

---

## 🎨 Component Props

### `WorkflowSidebar`

| Prop           | Type                                       | Default              | Description                 |
| -------------- | ------------------------------------------ | -------------------- | --------------------------- |
| `dsl`          | `{ nodes: Node[]; edges: Edge[] } \| null` | `null`               | The DSL data to render      |
| `isOpen`       | `boolean`                                  | `true`               | Whether sidebar is visible  |
| `onClose`      | `() => void`                               | `undefined`          | Callback when closed        |
| `title`        | `string`                                   | `"Workflow Diagram"` | Sidebar title               |
| `position`     | `'left' \| 'right'`                        | `'right'`            | Sidebar position            |
| `width`        | `number`                                   | `480`                | Width in pixels             |
| `showControls` | `boolean`                                  | `true`               | Show expand/refresh buttons |

### `CompactWorkflowSidebar`

Smaller version (320px width) with all controls enabled.

```tsx
<CompactWorkflowSidebar dsl={dsl} isOpen={true} title="Workflow" />
```

---

## 🔧 Customization

### Change Model

In `src/app/api/generate-dsl/route.ts`:

```ts
import { anthropic } from "@ai-sdk/anthropic";

const model = anthropic("claude-3-5-sonnet-20241022");
```

### Customize Sidebar Styling

Edit `src/components/WorkflowSidebar.tsx`:

```tsx
// Change colors
className="bg-gradient-to-r from-purple-50 to-white"

// Change size
width={600}

// Remove footer
// Comment out the footer div
```

### Customize Node Appearance

Edit `src/components/CustomNode.tsx` to change colors, icons, sizes, etc.

---

## 📋 DSL Generation Rules

The tool automatically follows these rules:

✅ **What's Included:**

- Clean structure with nodes and edges
- Human-readable labels (no emojis, no underscores)
- Vertical layout (x: 250, y spacing: 170px)
- Flow Start node ONLY if there's a trigger
- Task and End nodes for all workflows

❌ **What's Excluded:**

- NO style properties
- NO emojis in labels
- NO edge types or animation flags
- NO color values

**Triggers that justify Flow Start node:**

- "Triggered by webhook"
- "Scheduled at 9am"
- "When message received"
- "On file upload"
- "User clicks button"

---

## 🐛 Troubleshooting

### "Module not found: @ai-sdk/openai"

Install the provider:

```bash
npm install @ai-sdk/openai
```

### "Invalid API key"

Check your `.env.local` file has the correct key.

### Diagram not showing

1. Check console for errors
2. Verify DSL structure has `nodes` and `edges`
3. Ensure `isOpen={true}` on WorkflowSidebar

### Empty diagram

The DSL might be valid but empty. Check that code generation succeeded.

---

## 📖 Examples

See `src/examples/WorkflowChatbotExample.tsx` for a complete working example.

### Example DSL Output

```json
{
  "nodes": [
    {
      "id": "trigger-1",
      "type": "flow",
      "data": {
        "label": "Telegram Message Received",
        "description": "User sends stock query"
      },
      "position": { "x": 250, "y": 50 }
    },
    {
      "id": "task-1",
      "type": "task",
      "data": {
        "label": "Analyze Request",
        "description": "Process stock query"
      },
      "position": { "x": 250, "y": 220 }
    },
    {
      "id": "end-1",
      "type": "end",
      "data": {
        "label": "Flow Complete",
        "description": "Response sent"
      },
      "position": { "x": 250, "y": 390 }
    }
  ],
  "edges": [
    {
      "id": "edge-1",
      "source": "trigger-1",
      "target": "task-1"
    },
    {
      "id": "edge-2",
      "source": "task-1",
      "target": "end-1"
    }
  ]
}
```

---

## 🎯 Next Steps

1. **Add to your chat UI** - Use the WorkflowSidebar component
2. **Connect to your AI agent** - Use the API endpoint or tool directly
3. **Customize appearance** - Edit CustomNode.tsx for your brand
4. **Add features** - Export diagrams, save workflows, etc.

For questions or issues, refer to the prompt templates:

- `PROMPT_TEMPLATE.md` - Detailed DSL generation rules
- `AGENT_PROMPT.txt` - Concise rules for AI agents
