# React Flow DSL Renderer

A simple, clean React Flow DSL renderer that lets you paste JSON and visualize it as an interactive diagram.

## Features

- 🎨 **Live DSL Rendering** - Paste your DSL JSON and see it instantly
- 📊 **Interactive Diagrams** - Zoom, pan, minimap controls
- 🎯 **Group Nodes** - Supports parent-child node relationships
- 💅 **Custom Styling** - Apply custom styles directly in the DSL
- ✅ **Status Indicators** - Color-coded status badges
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

The DSL is standard React Flow JSON format:

```json
{
  "nodes": [
    {
      "id": "node-1",
      "type": "group",
      "data": {
        "label": "My Flow",
        "status": "Completed"
      },
      "position": { "x": 0, "y": 0 },
      "style": {
        "width": 250,
        "height": 150,
        "backgroundColor": "rgba(200, 200, 255, 0.6)",
        "borderRadius": "5px"
      }
    },
    {
      "id": "node-2",
      "data": {
        "label": "My Task",
        "status": "Running"
      },
      "position": { "x": 25, "y": 70 },
      "parentNode": "node-1",
      "extent": "parent"
    }
  ],
  "edges": [
    {
      "id": "e1-2",
      "source": "node-1",
      "target": "node-2",
      "animated": true
    }
  ]
}
```

## Supported Features

- ✅ **Nodes** - All React Flow node types
- ✅ **Edges** - All edge types (animated, custom styles)
- ✅ **Groups** - Parent-child relationships with `parentNode`
- ✅ **Custom Styles** - Apply styles directly to nodes/edges
- ✅ **Data Attributes** - Custom data like status, labels, etc.
- ✅ **Positioning** - Absolute positioning with x/y coordinates

## Technologies

- [Next.js 15](https://nextjs.org/) - React framework
- [React Flow](https://reactflow.dev/) - Flow diagram library
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## License

MIT
