'use client';

import React, { useState } from 'react';
import WorkflowSidebar from '@/components/WorkflowSidebar';
import { Loader2, Code, Eye, Sparkles, X } from 'lucide-react';
import { Node, Edge } from '@xyflow/react';

interface DSL {
    nodes: Node[];
    edges: Edge[];
}

export default function DemoPage() {
    const [code, setCode] = useState('');
    const [dsl, setDsl] = useState<DSL | null>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!code.trim()) {
            setError('Please enter some code');
            return;
        }

        setIsGenerating(true);
        setError(null);

        try {
            const response = await fetch('/api/generate-dsl', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, workflowType: 'generic' }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to generate DSL');
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Generation failed');
            }

            setDsl(result.dsl);
            setIsSidebarOpen(true);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error';
            setError(errorMessage);
            console.error('Error generating DSL:', err);
        } finally {
            setIsGenerating(false);
        }
    };

    const loadExample = () => {
        setCode(`@flow
def stock_market_bot():
    """Triggered by Telegram message from user"""
    # Extract stock ticker from user message
    ticker = extract_ticker_symbol()
    
    # Fetch stock data from Yahoo Finance
    stock_data = fetch_stock_data(ticker)
    
    # Format response for user
    response = format_stock_response(stock_data)
    
    # Send back to Telegram
    return send_telegram_message(response)`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                <Sparkles className="w-6 h-6 text-blue-500" />
                                Workflow Diagram Generator
                            </h1>
                            <p className="text-sm text-gray-600 mt-1">
                                Paste your workflow code and generate an interactive diagram
                            </p>
                        </div>

                        {dsl && (
                            <button
                                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
                            >
                                <Eye className="w-4 h-4" />
                                {isSidebarOpen ? 'Hide Diagram' : 'Show Diagram'}
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid gap-6">
                    {/* Code Input Card */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Code className="w-5 h-5 text-blue-600" />
                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900">
                                            Workflow Code
                                        </h2>
                                        <p className="text-sm text-gray-600">
                                            Paste Python workflow code, Prefect flows, or describe your workflow
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={loadExample}
                                    className="text-sm text-blue-600 hover:text-blue-700 font-medium px-3 py-1.5 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                    Load Example
                                </button>
                            </div>
                        </div>

                        <textarea
                            value={code}
                            onChange={(e) => {
                                setCode(e.target.value);
                                setError(null);
                            }}
                            placeholder="Paste your workflow code here...

Example:
@flow
def my_workflow():
    task1()
    task2()
    return task3()"
                            className="w-full h-96 p-6 font-mono text-sm focus:outline-none resize-none bg-gray-50 text-gray-900"
                        />

                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span>{code.length} characters</span>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => {
                                        setCode('');
                                        setError(null);
                                    }}
                                    disabled={!code.trim()}
                                    className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    <X className="w-4 h-4" />
                                    Clear
                                </button>

                                <button
                                    onClick={handleGenerate}
                                    disabled={isGenerating || !code.trim()}
                                    className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-4 h-4" />
                                            Generate Diagram
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Error Display */}
                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4 flex items-start gap-3">
                            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                                <span className="text-red-600 text-sm font-bold">!</span>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-sm font-semibold text-red-800">Error</h3>
                                <p className="text-sm text-red-700 mt-1">{error}</p>
                            </div>
                        </div>
                    )}

                    {/* Success Display */}
                    {dsl && !error && (
                        <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                                    <span className="text-green-600 text-sm font-bold">✓</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-sm font-semibold text-green-800">
                                        Diagram Generated Successfully
                                    </h3>
                                    <div className="flex items-center gap-4 mt-2 text-sm text-green-700">
                                        <span className="font-medium">{dsl.nodes.length} nodes</span>
                                        <span className="text-green-400">•</span>
                                        <span className="font-medium">{dsl.edges.length} connections</span>
                                        <span className="text-green-400">•</span>
                                        <span className="font-medium">
                                            {dsl.nodes.filter(n => n.type === 'task').length} tasks
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setIsSidebarOpen(true)}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 text-sm font-medium"
                                >
                                    <Eye className="w-4 h-4" />
                                    View Diagram
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Instructions */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                        <h3 className="text-sm font-semibold text-blue-900 mb-3 flex items-center gap-2">
                            <span className="text-lg">💡</span>
                            How to use
                        </h3>
                        <ul className="space-y-2 text-sm text-blue-800">
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">1.</span>
                                <span>Paste your workflow code or click "Load Example" to start</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">2.</span>
                                <span>Click "Generate Diagram" to create the visualization</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">3.</span>
                                <span>The interactive diagram will appear in the sidebar on the right</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">4.</span>
                                <span>Zoom, pan, and explore your workflow visually</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </main>

            {/* Workflow Sidebar */}
            <WorkflowSidebar
                dsl={dsl}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                title="Generated Workflow Diagram"
                position="right"
                width={520}
            />
        </div>
    );
}

