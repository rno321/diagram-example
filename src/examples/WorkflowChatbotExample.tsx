'use client';

import React, { useState } from 'react';
import { useChat } from 'ai/react';
import WorkflowSidebar from '../components/WorkflowSidebar';
import { generateWorkflowDSL } from '../lib/generateDSLTool';
import { Node, Edge } from '@xyflow/react';

/**
 * Example integration: AI Chatbot with Workflow Diagram Sidebar
 * 
 * This example shows how to:
 * 1. Use Vercel AI SDK for chat
 * 2. Generate DSL from code using the tool
 * 3. Display the workflow in a sidebar
 */
export default function WorkflowChatbotExample() {
    const [dsl, setDsl] = useState<{ nodes: Node[]; edges: Edge[] } | null>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
        api: '/api/chat', // Your chat API endpoint
    });

    // Function to generate DSL from code
    const handleGenerateDSL = async (code: string) => {
        setIsGenerating(true);
        try {
            // Option 1: Use the tool directly (if you have model instance)
            // const result = await generateWorkflowDSL(code, yourModelInstance);

            // Option 2: Call your API endpoint
            const response = await fetch('/api/generate-dsl', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code }),
            });

            if (!response.ok) throw new Error('Failed to generate DSL');

            const result = await response.json();
            setDsl(result.dsl);
            setIsSidebarOpen(true);
        } catch (error) {
            console.error('Error generating DSL:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-gray-900">
                            AI Workflow Generator
                        </h1>
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            {isSidebarOpen ? 'Hide Diagram' : 'Show Diagram'}
                        </button>
                    </div>
                </header>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'
                                }`}
                        >
                            <div
                                className={`max-w-[70%] rounded-lg px-4 py-3 ${message.role === 'user'
                                        ? 'bg-blue-500 text-white'
                                        : 'bg-white text-gray-900 border border-gray-200'
                                    }`}
                            >
                                <p className="whitespace-pre-wrap">{message.content}</p>

                                {/* If message contains code, show "Generate Diagram" button */}
                                {message.role === 'assistant' && message.content.includes('```') && (
                                    <button
                                        onClick={() => {
                                            // Extract code from markdown code blocks
                                            const codeMatch = message.content.match(/```[\s\S]*?\n([\s\S]*?)```/);
                                            if (codeMatch) {
                                                handleGenerateDSL(codeMatch[1]);
                                            }
                                        }}
                                        disabled={isGenerating}
                                        className="mt-3 px-3 py-1.5 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200 transition-colors disabled:opacity-50"
                                    >
                                        {isGenerating ? 'Generating Diagram...' : '📊 Generate Diagram'}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div className="border-t border-gray-200 bg-white px-6 py-4">
                    <form onSubmit={handleSubmit} className="flex gap-3">
                        <input
                            value={input}
                            onChange={handleInputChange}
                            placeholder="Describe your workflow or paste code..."
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Send
                        </button>
                    </form>
                </div>
            </div>

            {/* Workflow Sidebar */}
            <WorkflowSidebar
                dsl={dsl}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                title="Generated Workflow"
                position="right"
            />
        </div>
    );
}

