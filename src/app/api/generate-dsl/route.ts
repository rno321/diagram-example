import { NextRequest, NextResponse } from 'next/server';
import { generateWorkflowDSL } from '@/lib/generateDSLTool';
import { openai } from '@ai-sdk/openai';

/**
 * API Route: Generate Workflow DSL using OpenAI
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

        // Check if OpenAI API key is configured
        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to your .env.local file.'
                },
                { status: 500 }
            );
        }

        // Generate DSL using OpenAI
        const model = openai('gpt-5');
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
                error: error instanceof Error ? error.message : 'Failed to generate DSL',
            },
            { status: 500 }
        );
    }
}

/**
 * GET endpoint to check API health
 */
export async function GET() {
    const hasApiKey = !!process.env.OPENAI_API_KEY;

    return NextResponse.json({
        status: hasApiKey ? 'ok' : 'not_configured',
        message: hasApiKey
            ? 'DSL Generation API is ready'
            : 'OpenAI API key not configured',
        configured: hasApiKey,
    });
}

