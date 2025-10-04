import { NextRequest, NextResponse } from 'next/server';
import { generateWorkflowDSL } from '@/lib/generateDSLTool';
import { openai } from '@ai-sdk/openai'; // or your preferred provider

/**
 * API Route: Generate Workflow DSL
 * 
 * POST /api/generate-dsl
 * Body: { code: string, workflowType?: 'prefect' | 'generic' }
 * 
 * Returns: { success: boolean, dsl: object, nodeCount: number, edgeCount: number }
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { code, workflowType = 'generic' } = body;

        if (!code || typeof code !== 'string') {
            return NextResponse.json(
                { success: false, error: 'Invalid code provided' },
                { status: 400 }
            );
        }

        // Generate DSL using OpenAI (or your preferred model)
        const model = openai('gpt-4o-mini'); // Change to your model
        const dsl = await generateWorkflowDSL(code, model, workflowType);

        return NextResponse.json({
            success: true,
            dsl,
            nodeCount: dsl.nodes.length,
            edgeCount: dsl.edges.length,
        });
    } catch (error) {
        console.error('Error in generate-dsl API:', error);

        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 }
        );
    }
}

/**
 * GET endpoint to check API health
 */
export async function GET() {
    return NextResponse.json({
        status: 'ok',
        message: 'DSL Generation API is running',
    });
}

