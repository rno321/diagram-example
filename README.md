# Prefect Flow Visualizer

An interactive React Flow diagram visualizer for Prefect flow logs built with Next.js.

## Features

- 🎨 Beautiful, color-coded node visualization
- 🔄 Real-time log parsing and diagram generation
- 📊 Interactive flow diagrams with zoom, pan, and minimap
- 🎯 Automatic layout using Dagre algorithm
- 💅 Modern UI with Tailwind CSS
- 🚀 Built with Next.js 15 and React Flow 12

## Getting Started

1. Install dependencies:

```bash
npm install
# or
pnpm install
# or
yarn install
```

2. Run the development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

1. Click "Edit Logs" to open the log input panel
2. Paste your Prefect flow logs into the text area
3. The diagram will automatically update to visualize your flow
4. Use the controls to zoom, pan, and navigate the diagram
5. Click "Reset to Example" to load the default example logs

## Log Format

The visualizer parses standard Prefect flow logs and recognizes:

- Process start/completion
- Deployment steps (git clone, pip install)
- Flow runs and execution
- Task creation and execution
- State changes and results

## Node Types

- 🚀 **Process** - Blue nodes for process lifecycle
- 🌊 **Flow** - Green nodes for flow execution
- ⚡ **Task** - Yellow nodes for task execution
- ✅ **Completed** - Green nodes for successful completion
- 🎉 **End** - Dark green node for process completion

## Technologies

- [Next.js](https://nextjs.org/) - React framework
- [React Flow](https://reactflow.dev/) - Flow diagram library
- [Dagre](https://github.com/dagrejs/dagre) - Graph layout algorithm
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## License

MIT
