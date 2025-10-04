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

| Prefect Element | Node Type | Description                       | When to Include                 |
| --------------- | --------- | --------------------------------- | ------------------------------- |
| Flow start      | `"flow"`  | Entry point with specific trigger | Only if there's a trigger/event |
| Task execution  | `"task"`  | Individual task operations        | Always                          |
| Flow completion | `"end"`   | Final result/output               | Always                          |
| Subflow         | `"flow"`  | Nested flow execution             | If applicable                   |

**Note**: Icons are handled by Lucide React in the CustomNode components, not in the DSL.

**Important**: The Flow Start node is **optional**. Only include it when the workflow has a specific trigger or starting criteria (webhook, schedule, event, etc.). If the workflow simply executes tasks sequentially without a trigger, start with the first task directly.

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
  "target": "target-node-id"
}
```

**Edge Configuration:**

- **CRITICAL**: DO NOT include `type`, `animated`, or `style` properties in edges
- Edge styling is handled by the `defaultEdgeOptions` in DSLDiagram.tsx
- Keep edges minimal with only `id`, `source`, and `target`

### 6. Styling Theme

**CRITICAL: NO STYLE INFORMATION IN DSL**

The DSL JSON should contain **ZERO styling information**:

❌ **DO NOT** include:

- `style` properties on edges
- `type` properties on edges (handled by defaults)
- `animated` properties (handled by defaults)
- Color values anywhere
- Stroke width values
- Any CSS or styling properties

✅ **DSL should ONLY contain**:

- Node IDs, types, and positions
- Node labels and descriptions (human-readable text)
- Edge source and target connections

**Styling is handled by theme components:**

- Node styling: CustomNode.tsx components (FlowNode, TaskNode, EndNode)
- Edge styling: DSLDiagram.tsx `defaultEdgeOptions`
- Theme colors: Configured in component files, not DSL
- Icons: Lucide React icons rendered by components

### 7. Workflow Analysis Steps

1. **Identify flow entry point**:
   - **ONLY** create a "Flow Start" node if there's a specific trigger/starting criteria
   - Valid triggers: webhook, scheduled event, message received, file upload, API call, manual trigger
   - If no explicit trigger exists, start directly with the first task
2. **Extract tasks**: Each `@task` function → create task node

3. **Determine execution order**: Follow function calls within flow → create edges

4. **Capture returns**: Flow return statement → create "Flow Complete" node

5. **Add descriptions**: Use docstrings, comments, or function names

**Flow Start Node Guidelines:**

- ✅ Include if: "Triggered by webhook", "Scheduled daily at 9am", "When message received", "On file upload"
- ❌ Skip if: Generic workflow with no specific trigger, just sequential task execution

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
        "label": "Flow Start",
        "description": "Main workflow"
      },
      "position": { "x": 250, "y": 50 }
    },
    {
      "id": "task-process-data",
      "type": "task",
      "data": {
        "label": "Process Data",
        "description": "Process the input data"
      },
      "position": { "x": 250, "y": 220 }
    },
    {
      "id": "flow-result",
      "type": "end",
      "data": {
        "label": "Flow Complete",
        "description": "Workflow completed"
      },
      "position": { "x": 250, "y": 390 }
    }
  ],
  "edges": [
    {
      "id": "edge-start-to-task",
      "source": "flow-start",
      "target": "task-process-data"
    },
    {
      "id": "edge-task-to-result",
      "source": "task-process-data",
      "target": "flow-result"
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
- [ ] Edges have ONLY id, source, and target (no style properties)
- [ ] Flow start node only included if there's a specific trigger
- [ ] Flow ends with type "end"
- [ ] Tasks use type "task"
- [ ] Labels are human-readable titles (no emojis, no underscores)
- [ ] Descriptions extracted from docstrings or inferred
- [ ] Valid JSON format

## Common Pitfalls to Avoid

❌ **DO NOT** use `parentNode` or `extent: "parent"` - breaks edge rendering
❌ **DO NOT** include ANY style properties in the DSL - styling is handled by components
❌ **DO NOT** include `type`, `animated`, or `style` on edges - defaults handle this
❌ **DO NOT** use `type: "group"` - not needed without parent-child relationships
❌ **DO NOT** overlap nodes - ensure adequate vertical spacing (170px)
❌ **DO NOT** use different x coordinates - keep nodes aligned vertically
❌ **DO NOT** forget edge IDs - must be unique
❌ **DO NOT** include emojis in labels - icons are rendered by Lucide React components

## Success Criteria

✅ Nodes render in clean vertical layout
✅ Edges connect and animate between all nodes
✅ Proper color coding and visual hierarchy
✅ Accurate representation of Prefect workflow execution flow
✅ Clean, minimal JSON that's easy to parse and modify
✅ Glassmorphic visual theme applied via custom components

## Output Format

Return only the JSON object, properly formatted with 2-space indentation. No additional commentary or markdown formatting around the JSON.
