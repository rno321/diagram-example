'use client';

import { useState } from 'react';
import DSLDiagram from '@/components/DSLDiagram';

const defaultDSL = {
    "nodes": [
        {
            "id": "flow-main",
            "type": "group",
            "data": {
                "label": "main (Flow)",
                "status": "Completed"
            },
            "position": { "x": 100, "y": 100 },
            "style": {
                "width": 300,
                "height": 200,
                "backgroundColor": "rgba(200, 200, 255, 0.6)",
                "borderRadius": "8px",
                "border": "2px solid #7777ff"
            }
        },
        {
            "id": "task-test-task",
            "type": "default",
            "data": {
                "label": "test_task (Task)",
                "status": "Completed"
            },
            "position": { "x": 50, "y": 80 },
            "parentNode": "flow-main",
            "extent": "parent"
        }
    ],
    "edges": []
};

export default function Home() {
    const [dslText, setDslText] = useState(JSON.stringify(defaultDSL, null, 2));
    const [showInput, setShowInput] = useState(true);

    return (
        <div className="flex flex-col h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">React Flow DSL Renderer</h1>
                            <p className="text-sm text-indigo-100 mt-1">
                                Paste your DSL JSON and visualize it as an interactive diagram
                            </p>
                        </div>
                        <button
                            onClick={() => setShowInput(!showInput)}
                            className="px-4 py-2 bg-white text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium shadow-md"
                        >
                            {showInput ? 'Hide Editor' : 'Show Editor'}
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* DSL Input Panel */}
                {showInput && (
                    <div className="w-2/5 border-r border-gray-200 bg-white shadow-lg flex flex-col">
                        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-gray-200">
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-lg font-semibold text-gray-800">DSL Editor</h2>
                                <span className="text-xs px-2 py-1 bg-indigo-100 text-indigo-700 rounded font-mono">
                                    JSON
                                </span>
                            </div>
                            <p className="text-xs text-gray-600">
                                Edit your React Flow DSL here. Changes update in real-time.
                            </p>
                        </div>
                        <div className="flex-1 p-4 overflow-hidden">
                            <textarea
                                value={dslText}
                                onChange={(e) => setDslText(e.target.value)}
                                className="w-full h-full p-3 border border-gray-300 rounded-lg font-mono text-xs resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-gray-900"
                                placeholder='{"nodes": [...], "edges": [...]}'
                                spellCheck={false}
                            />
                        </div>
                        <div className="p-4 bg-gray-50 border-t border-gray-200">
                            <div className="flex gap-2 mb-3">
                                <button
                                    onClick={() => setDslText(JSON.stringify(defaultDSL, null, 2))}
                                    className="flex-1 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors text-sm font-medium"
                                >
                                    Load Example
                                </button>
                                <button
                                    onClick={() => setDslText('')}
                                    className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
                                >
                                    Clear
                                </button>
                            </div>
                            <div className="text-xs text-gray-600 space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-green-600">✓</span>
                                    <span>Supports nodes, edges, groups</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-green-600">✓</span>
                                    <span>Parent-child relationships</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-green-600">✓</span>
                                    <span>Custom styles and data</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Flow Diagram Viewer */}
                <div className="flex-1 relative bg-gray-50">
                    {(() => {
                        try {
                            const dslData = dslText.trim() ? JSON.parse(dslText) : null;
                            return dslData ? (
                                <DSLDiagram dslData={dslData} />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="text-6xl mb-4">🎨</div>
                                        <h3 className="text-xl font-semibold text-gray-700 mb-2">
                                            Ready to visualize
                                        </h3>
                                        <p className="text-gray-500 mb-4">
                                            Paste your React Flow DSL JSON to see the diagram
                                        </p>
                                        <button
                                            onClick={() => {
                                                setShowInput(true);
                                                setDslText(JSON.stringify(defaultDSL, null, 2));
                                            }}
                                            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-lg"
                                        >
                                            Load Example DSL
                                        </button>
                                    </div>
                                </div>
                            );
                        } catch (error) {
                            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
                            return (
                                <div className="absolute inset-0 flex items-center justify-center bg-red-50/50">
                                    <div className="text-center max-w-md mx-4">
                                        <div className="text-6xl mb-4">⚠️</div>
                                        <h3 className="text-xl font-semibold text-red-700 mb-2">
                                            Invalid JSON
                                        </h3>
                                        <p className="text-gray-600 mb-2">
                                            Please check your DSL JSON syntax
                                        </p>
                                        <p className="text-xs text-red-600 mb-4 font-mono bg-red-100 p-2 rounded">
                                            {errorMessage}
                                        </p>
                                        <button
                                            onClick={() => {
                                                setShowInput(true);
                                                setDslText(JSON.stringify(defaultDSL, null, 2));
                                            }}
                                            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                                        >
                                            Load Valid Example
                                        </button>
                                    </div>
                                </div>
                            );
                        }
                    })()}
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 px-6 py-3">
                <div className="container mx-auto flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-4">
                        <span>🚀 Powered by <a href="https://reactflow.dev" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">React Flow</a></span>
                        <span className="text-gray-300">|</span>
                        <span>Built with Next.js 15</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-xs text-gray-500">
                            DSL Format: nodes + edges
                        </span>
                        <div className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span>Live</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

