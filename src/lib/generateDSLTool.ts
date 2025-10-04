import { generateText, generateObject } from 'ai';
import { z } from 'zod';

/**
 * Vercel AI SDK tool for generating workflow DSL from code
 */
export const generateWorkflowDSLTool = {
    description: 'Generate a React Flow DSL (JSON) from workflow code or description. Returns a clean, style-free JSON structure with nodes and edges.',
    parameters: z.object({
        workflowCode: z.string().describe('The workflow code or description to convert to DSL'),
        workflowType: z.enum(['prefect', 'generic']).optional().describe('Type of workflow (prefect for Prefect workflows, generic for others)'),
    }),
    execute: async ({ workflowCode, workflowType = 'generic' }: { workflowCode: string; workflowType?: 'prefect' | 'generic' }) => {
        // System prompt for DSL generation
        const systemPrompt = `You are a workflow DSL generator. Generate clean, style-free React Flow DSL JSON.

STRUCTURE:
{
  "nodes": [array of node objects],
  "edges": [array of edge objects]
}

NODE FORMAT:
{
  "id": "unique-id",
  "type": "flow|task|end",
  "data": {
    "label": "Human Readable Title",
    "description": "Brief description"
  },
  "position": {"x": 250, "y": <vertical_position>}
}

NODE TYPES:
- Flow start → type: "flow" (PlayCircle icon)
  ⚠️  ONLY include if there's a SPECIFIC TRIGGER (webhook, schedule, event, message, etc.)
  ❌ Skip if workflow just executes tasks with no trigger
- Tasks → type: "task" (Zap icon) - Always include
- Flow end → type: "end" (CheckCircle2 icon) - Always include

LAYOUT RULES:
- All nodes at x: 250 (vertical alignment)
- Start at y: 50
- Space nodes 170px apart vertically (y: 50, 220, 390, 560...)
- NEVER use parentNode or extent properties
- Use absolute positioning only

EDGE FORMAT:
{
  "id": "edge-source-target",
  "source": "source-id",
  "target": "target-id"
}

CRITICAL: NO STYLING IN DSL
- DO NOT include "type", "animated", or "style" on edges
- Edge styling is handled by components
- Keep edges minimal: only id, source, and target

WORKFLOW MAPPING:
1. Check for trigger/starting criteria
   - If webhook/schedule/event/message exists → create "Flow Start" node
   - If no trigger → skip, start with first task
2. Extract tasks/steps → create task nodes (one per task)
3. Map execution order → create edges
4. Final output → create "Flow Complete" node

TRIGGER EXAMPLES (include Flow Start):
✓ "Triggered by Telegram message"
✓ "Runs daily at 9am"
✓ "Webhook from Stripe"
✓ "On file upload to S3"
✓ "When user clicks button"

NO TRIGGER (skip Flow Start):
✗ Generic workflow with just tasks
✗ No specific starting event mentioned

CRITICAL RULES:
✓ Unique IDs for all nodes/edges
✓ Vertical center-aligned layout (x: 250 for all nodes)
✓ 170px spacing between nodes
✓ NO parent-child relationships
✓ NO style properties anywhere in DSL
✓ NO emojis in labels (use human-readable titles)
✓ Edges: ONLY id, source, target (nothing else)
✓ Labels should be clear titles for lay audience
✓ Extract descriptions from comments/docstrings

SEPARATION OF CONCERNS:
- DSL = Data only (structure, labels, positions)
- Styling = Component files (handled separately)
- Icons = Lucide React (rendered by components)

CRITICAL: Return ONLY valid JSON. Do NOT wrap in markdown code blocks. Do NOT include \`\`\`json or \`\`\`. Just the raw JSON object.`;

        const userPrompt = `Generate a workflow DSL from the following ${workflowType} workflow:\n\n${workflowCode}`;

        try {
            const result = await generateText({
                model: 'gpt-5-nano', // You can change this to your preferred model
                system: systemPrompt,
                prompt: userPrompt,
                temperature: 0.0, // Lower temperature for more consistent JSON
            });

            // Parse and validate the JSON
            const dslJson = JSON.parse(result.text);

            // Basic validation
            if (!dslJson.nodes || !dslJson.edges) {
                throw new Error('Invalid DSL: missing nodes or edges');
            }

            return {
                success: true,
                dsl: dslJson,
                nodeCount: dslJson.nodes.length,
                edgeCount: dslJson.edges.length,
            };
        } catch (error) {
            console.error('Error generating DSL:', error);
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
                dsl: null,
            };
        }
    },
};

/**
 * JSON Schema for DSL using Zod
 */
const dslSchema = z.object({
    nodes: z.array(
        z.object({
            id: z.string(),
            type: z.enum(['flow', 'task', 'end']),
            data: z.object({
                label: z.string(),
                description: z.string().optional(),
            }),
            position: z.object({
                x: z.number(),
                y: z.number(),
            }),
        })
    ),
    edges: z.array(
        z.object({
            id: z.string(),
            source: z.string(),
            target: z.string(),
        })
    ),
});

/**
 * Standalone function to generate DSL (can be used without tool system)
 */
export async function generateWorkflowDSL(
    workflowCode: string,
    model: any,
    workflowType: 'prefect' | 'generic' = 'generic'
) {
    const systemPrompt = `You are a workflow DSL generator. Generate clean, style-free React Flow DSL JSON following these rules:

- NO style properties in DSL
- Flow Start node ONLY if there's a specific trigger
- Human-readable labels (no emojis, no underscores)
- Vertical layout: x=250, y spacing of 170px
- Edges: only id, source, target

NODE TYPES:
- "flow" - Only if there's a trigger (webhook, message, schedule)
- "task" - For each task/step
- "end" - Final completion node

IMPORTANT:
- All nodes at x: 250
- Start at y: 50, increment by 170px
- Edges have ONLY: id, source, target (no style, type, or animated properties)`;

    const userPrompt = `Generate a workflow DSL from this ${workflowType} workflow:\n\n${workflowCode}`;

    try {
        const result = await generateObject({
            model,
            schema: dslSchema,
            system: systemPrompt,
            prompt: userPrompt,
            temperature: 0.3,
        });

        return result.object;
    } catch (error) {
        console.error('Error generating DSL:', error);
        throw error;
    }
}

