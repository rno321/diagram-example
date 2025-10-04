# React Flow DSL Renderer

A simple, clean React Flow DSL renderer that lets you paste JSON and visualize it as an interactive diagram.

## Features

- 🎨 **Live DSL Rendering** - Paste your DSL JSON and see it instantly
- 📊 **Interactive Diagrams** - Zoom, pan, minimap controls
- 💅 **Theme-based Styling** - Glassmorphic blue theme with Lucide icons
- 🎯 **Clean DSL Format** - Pure data structure, styling in components
- 🔄 **Animated Connections** - Smooth animated edges between nodes
- 🚀 **Built with React Flow 12 & Next.js 15**

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

1. The app opens with an example DSL already loaded
2. Click the **DSL Editor** panel to edit the JSON
3. Changes update in real-time in the diagram viewer
4. Use the controls to zoom, pan, and navigate
5. Click "Load Example" to reset to the default DSL

## DSL Format

The DSL uses a **clean, style-free JSON format**. Styling is handled by theme components, not the DSL.

```json
{
  "nodes": [
    {
      "id": "flow-start",
      "type": "flow",
      "data": {
        "label": "Flow Start",
        "description": "Stock Market Assistant"
      },
      "position": { "x": 250, "y": 50 }
    },
    {
      "id": "task-1",
      "type": "task",
      "data": {
        "label": "Process Request",
        "description": "Handle incoming stock query"
      },
      "position": { "x": 250, "y": 220 }
    },
    {
      "id": "flow-complete",
      "type": "end",
      "data": {
        "label": "Flow Complete",
        "description": "Response sent to user"
      },
      "position": { "x": 250, "y": 390 }
    }
  ],
  "edges": [
    {
      "id": "edge-1",
      "source": "flow-start",
      "target": "task-1"
    },
    {
      "id": "edge-2",
      "source": "task-1",
      "target": "flow-complete"
    }
  ]
}
```

### Key Principles

**❌ DO NOT include in DSL:**

- Style properties (colors, borders, sizes)
- Edge types or animation flags
- Emojis in labels
- CSS or Tailwind classes

**✅ DSL should ONLY contain:**

- Node IDs, types (`flow`, `task`, `end`), and positions
- Human-readable labels and descriptions
- Edge connections (id, source, target)

**Styling is handled by:**

- `CustomNode.tsx` - Node appearance, icons, colors
- `DSLDiagram.tsx` - Edge styles, animations, layout

## Architecture

### Separation of Concerns

- **DSL (Data)** - Pure structure: nodes, edges, positions, labels
- **Components (Presentation)** - Styling, icons, colors, animations
- **Theme** - Consistent visual design across all diagrams

### Node Types

- `flow` - Flow start/entry points (blue PlayCircle icon)
- `task` - Task operations (blue Zap icon)
- `end` - Flow completion (green CheckCircle2 icon)

### Styling System

- **Glassmorphic Design** - Translucent backgrounds with blur effects
- **Blue Theme** - Professional blue borders and shadows
- **Lucide Icons** - Clean, modern SVG icons
- **Animated Edges** - Grey dashed connecting lines

## Technologies

- [Next.js 15](https://nextjs.org/) - React framework
- [React Flow](https://reactflow.dev/) - Flow diagram library
- [Lucide React](https://lucide.dev/) - Icon system
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## File Structure

```
src/components/
  ├── CustomNode.tsx         # Node components (FlowNode, TaskNode, EndNode)
  ├── DSLDiagram.tsx         # Main diagram renderer with edge styling
  └── CustomNode copy.tsx    # Alternative node styles

Root files:
  ├── PROMPT_TEMPLATE.md     # Detailed DSL generation guide
  ├── AGENT_PROMPT.txt       # Concise DSL generation rules
  ├── stock-market-bot-dsl.json  # Example workflow DSL
  └── prefect-workflow-dsl.json  # Simple test DSL
```

## License

MIT
