'use client';

import { useState } from 'react';
import FlowDiagram from '@/components/FlowDiagram';

const defaultLogs = `Opening process...
Running 2 deployment pull step(s)
 > Running git_clone step...
 > Running pip_install_requirements step...
Changing working directory to '182ed4da-8091-48db-84b0-6863177f5b59-main'
Importing flow code from 'main.py:main'
Beginning flow run 'original-hamster' for flow 'main'
Executing flow 'main' for flow run 'original-hamster'...
Starting main test flow
Created task run 'test_task-61f' for task 'test_task'
Executing task 'test_task' for task run 'test_task-61f'...
Starting test task
Completed test task
Finished in state Completed()
Flow result: Test completed successfully
Finished in state Completed()
Process for flow run 'original-hamster' exited cleanly.`;

export default function Home() {
    const [logText, setLogText] = useState(defaultLogs);
    const [showInput, setShowInput] = useState(false);

    return (
        <div className="flex flex-col h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">Prefect Flow Visualizer</h1>
                            <p className="text-sm text-blue-100 mt-1">
                                Interactive diagram visualization for Prefect flow logs
                            </p>
                        </div>
                        <button
                            onClick={() => setShowInput(!showInput)}
                            className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium shadow-md"
                        >
                            {showInput ? 'Hide Input' : 'Edit Logs'}
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Log Input Panel */}
                {showInput && (
                    <div className="w-1/3 border-r border-gray-200 bg-white shadow-lg flex flex-col">
                        <div className="p-4 bg-gray-100 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-800">Prefect Logs</h2>
                            <p className="text-xs text-gray-600 mt-1">
                                Paste your Prefect flow logs here
                            </p>
                        </div>
                        <div className="flex-1 p-4">
                            <textarea
                                value={logText}
                                onChange={(e) => setLogText(e.target.value)}
                                className="w-full h-full p-3 border border-gray-300 rounded-lg font-mono text-xs resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Paste Prefect logs here..."
                            />
                        </div>
                        <div className="p-4 bg-gray-50 border-t border-gray-200 flex gap-2">
                            <button
                                onClick={() => setLogText(defaultLogs)}
                                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
                            >
                                Reset to Example
                            </button>
                            <button
                                onClick={() => setLogText('')}
                                className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                )}

                {/* Flow Diagram */}
                <div className="flex-1 relative">
                    {logText.trim() ? (
                        <FlowDiagram logText={logText} />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-6xl mb-4">📊</div>
                                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                                    No logs to visualize
                                </h3>
                                <p className="text-gray-500 mb-4">
                                    Click "Edit Logs" to paste your Prefect flow logs
                                </p>
                                <button
                                    onClick={() => {
                                        setShowInput(true);
                                        setLogText(defaultLogs);
                                    }}
                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                >
                                    Load Example
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 px-6 py-3">
                <div className="container mx-auto flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-4">
                        <span>🚀 Powered by React Flow</span>
                        <span className="text-gray-300">|</span>
                        <span>Built with Next.js</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span>Ready</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

