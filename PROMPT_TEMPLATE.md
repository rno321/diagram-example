# React Flow DSL Generator Prompt for Prefect Workflows

## Objective

Generate a React Flow DSL (JSON format) from Prefect workflow Python code that creates an interactive, visually appealing diagram with proper layout and connections.

## Input

Prefect workflow code containing:

- `@flow` decorated functions (workflow containers)
- `@task` decorated functions (individual tasks)
- Task execution calls within flows
- Return values and data flow

## Output Requirements

### 1. JSON Structure

Generate a JSON object with two main arrays:

```json
{
    "nodes": [...],
    "edges": [...]
}
```

### 2. Node Types & Mapping

Map Prefect concepts to React Flow node types:

| Prefect Element | Node Type | Description                      | Icon Suggestion |
| --------------- | --------- | -------------------------------- | --------------- |
| Flow start      | `"flow"`  | Entry point, flow initialization | 🌊              |
| Task execution  | `"task"`  | Individual task operations       | ⚡              |
| Flow completion | `"end"`   | Final result/output              | 🎉              |
| Subflow         | `"flow"`  | Nested flow execution            | 🌊              |

### 3. Node Structure

Each node must have:

```json
{
    "id": "unique-identifier",
    "type": "flow|task|end",
    "data": {
        "label": "Display Name",
        "description": "Brief description from docstring or comments"
    },
    "position": {
        "x": number,
        "y": number
    }
}
```

### 4. Layout Rules

**CRITICAL**: Do NOT use parent-child relationships (`parentNode`, `extent: "parent"`) as they prevent edges from rendering.

**Positioning Guidelines:**

- Use absolute positioning for all nodes
- Vertical layout (top-to-bottom flow)
- Center-align nodes horizontally (same x coordinate)
- Vertical spacing: 170px between nodes
- Starting position: `x: 250, y: 50`
- Subsequent nodes: increment y by 170px

**Example positioning:**

```
Flow Start:     x: 250, y: 50
Task 1:         x: 250, y: 220
Task 2:         x: 250, y: 390
Flow Complete:  x: 250, y: 560
```

### 5. Edge Structure

Create edges for each execution flow:

```json
{
  "id": "edge-source-to-target",
  "source": "source-node-id",
  "target": "target-node-id",
  "type": "straight",
  "animated": true,
  "style": {
    "stroke": "#10b981",
    "strokeWidth": 3
  }
}
```

**Edge Configuration:**

- Always use `"type": "straight"` for clean vertical connections
- Flow → Task: Green (`#10b981`)
- Task → Task: Green (`#22c55e`)
- Task → Result: Green (`#22c55e`)

### 6. Styling Theme

**DO NOT** include inline styles on nodes. The custom node components handle styling with:

- Glassmorphic effects (backdrop-filter, semi-transparent backgrounds)
- Color-coded borders (green for flows, yellow for tasks)
- Rounded corners and shadows
- Tailwind CSS classes

**Color Palette:**

- Flow nodes: Green tones (#10b981, emerald)
- Task nodes: Yellow/amber tones (#fbbf24)
- End nodes: Dark green (#2e7d32)
- Edges: Green gradient (#10b981 → #22c55e)

### 7. Workflow Analysis Steps

1. **Identify flow entry point**: `@flow` decorator → create "Flow Start" node
2. **Extract tasks**: Each `@task` function → create task node
3. **Determine execution order**: Follow function calls within flow → create edges
4. **Capture returns**: Flow return statement → create "Flow Complete" node
5. **Add descriptions**: Use docstrings, comments, or function names

### 8. Example Mapping

Given this Prefect code:

```python
@task
def process_data():
    """Process the input data"""
    return processed_data

@flow
def main_flow():
    """Main workflow"""
    result = process_data()
    return result
```

Generate:

```json
{
  "nodes": [
    {
      "id": "flow-start",
      "type": "flow",
      "data": {
        "label": "🌊 Flow Start",
        "description": "Main workflow"
      },
      "position": { "x": 250, "y": 50 }
    },
    {
      "id": "task-process-data",
      "type": "task",
      "data": {
        "label": "⚡ process_data",
        "description": "Process the input data"
      },
      "position": { "x": 250, "y": 220 }
    },
    {
      "id": "flow-result",
      "type": "end",
      "data": {
        "label": "🎉 Flow Complete",
        "description": "Workflow completed"
      },
      "position": { "x": 250, "y": 390 }
    }
  ],
  "edges": [
    {
      "id": "edge-start-to-task",
      "source": "flow-start",
      "target": "task-process-data",
      "type": "straight",
      "animated": true,
      "style": { "stroke": "#10b981", "strokeWidth": 3 }
    },
    {
      "id": "edge-task-to-result",
      "source": "task-process-data",
      "target": "flow-result",
      "type": "straight",
      "animated": true,
      "style": { "stroke": "#22c55e", "strokeWidth": 3 }
    }
  ]
}
```

## Key Requirements Checklist

- [ ] All nodes have unique IDs
- [ ] Nodes use absolute positioning (no parent-child relationships)
- [ ] Vertical spacing of 170px between nodes
- [ ] All nodes centered horizontally (same x value)
- [ ] Edges connect in execution order
- [ ] All edges use `type: "straight"` for clean lines
- [ ] Animated edges with green color scheme
- [ ] Flow starts with type "flow"
- [ ] Flow ends with type "end"
- [ ] Tasks use type "task"
- [ ] Labels include emojis (🌊 for flow, ⚡ for task, 🎉 for end)
- [ ] Descriptions extracted from docstrings or inferred
- [ ] Valid JSON format

## Common Pitfalls to Avoid

❌ **DO NOT** use `parentNode` or `extent: "parent"` - breaks edge rendering
❌ **DO NOT** include inline style objects on nodes - custom components handle this
❌ **DO NOT** use `type: "group"` - not needed without parent-child relationships
❌ **DO NOT** overlap nodes - ensure adequate vertical spacing (170px)
❌ **DO NOT** use different x coordinates - keep nodes aligned vertically
❌ **DO NOT** forget edge IDs - must be unique
❌ **DO NOT** use curved edge types - always use `type: "straight"` for vertical layouts

## Success Criteria

✅ Nodes render in clean vertical layout
✅ Edges connect and animate between all nodes
✅ Proper color coding and visual hierarchy
✅ Accurate representation of Prefect workflow execution flow
✅ Clean, minimal JSON that's easy to parse and modify
✅ Glassmorphic visual theme applied via custom components

## Output Format

Return only the JSON object, properly formatted with 2-space indentation. No additional commentary or markdown formatting around the JSON.
