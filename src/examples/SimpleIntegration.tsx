'use client';

import React, { useState } from 'react';
import WorkflowSidebar from '../components/WorkflowSidebar';
import { useWorkflowSidebar } from '../hooks/useWorkflowDSL';
import { Loader2, Code, Eye } from 'lucide-react';

/**
 * Simple example showing the easiest way to integrate workflow diagrams
 * 
 * This uses the useWorkflowSidebar hook which handles all state management
 */
export default function SimpleIntegration() {
    const [code, setCode] = useState('');

    const {
        dsl,
        isGenerating,
        error,
        isSidebarOpen,
        generateAndShow,
        closeSidebar,
    } = useWorkflowSidebar();

    const handleGenerate = async () => {
        if (!code.trim()) return;
        await generateAndShow(code);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Workflow DSL Generator
                    </h1>
                    <p className="text-gray-600">
                        Paste your workflow code below and generate an interactive diagram
                    </p>
                </div>

                {/* Code Input */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center gap-2">
                        <Code className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">
                            Workflow Code
                        </span>
                    </div>

                    <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Paste your workflow code here..."
                        className="w-full h-96 p-4 font-mono text-sm focus:outline-none resize-none"
                    />
                </div>

                {/* Error Display */}
                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                        <p className="text-red-800 text-sm">
                            <strong>Error:</strong> {error}
                        </p>
                    </div>
                )}

                {/* Generate Button */}
                <div className="flex gap-3">
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating || !code.trim()}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Generating Diagram...
                            </>
                        ) : (
                            <>
                                <Eye className="w-5 h-5" />
                                Generate Workflow Diagram
                            </>
                        )}
                    </button>

                    <button
                        onClick={() => setCode('')}
                        disabled={!code.trim()}
                        className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Clear
                    </button>
                </div>

                {/* Example Code */}
                <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 className="text-sm font-semibold text-blue-900 mb-3">
                        💡 Example Workflow Code
                    </h3>
                    <pre className="text-xs text-blue-800 overflow-x-auto">
                        {`@flow
def telegram_bot_workflow():
    """Triggered by Telegram message"""
    query = extract_stock_ticker()
    data = fetch_stock_data(query)
    response = format_response(data)
    return send_to_user(response)`}
                    </pre>
                    <button
                        onClick={() => setCode(`@flow
def telegram_bot_workflow():
    """Triggered by Telegram message"""
    query = extract_stock_ticker()
    data = fetch_stock_data(query)
    response = format_response(data)
    return send_to_user(response)`)}
                        className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                        Use this example
                    </button>
                </div>

                {/* Stats (when DSL is generated) */}
                {dsl && (
                    <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="text-sm text-green-800 font-medium">
                                    Diagram Generated
                                </span>
                            </div>
                            <div className="text-sm text-green-700">
                                {dsl.nodes.length} nodes • {dsl.edges.length} connections
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Workflow Sidebar */}
            <WorkflowSidebar
                dsl={dsl}
                isOpen={isSidebarOpen}
                onClose={closeSidebar}
                title="Generated Workflow"
            />
        </div>
    );
}

