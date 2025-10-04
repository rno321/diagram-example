'use client';

import React, { useState, useEffect } from 'react';
import { Node, Edge } from '@xyflow/react';
import DSLDiagram from './DSLDiagram';
import { X, Maximize2, Minimize2, RefreshCw } from 'lucide-react';

interface WorkflowSidebarProps {
    /** The DSL data containing nodes and edges */
    dsl: {
        nodes: Node[];
        edges: Edge[];
    } | null;
    /** Whether the sidebar is open */
    isOpen?: boolean;
    /** Callback when sidebar is closed */
    onClose?: () => void;
    /** Title of the workflow */
    title?: string;
    /** Position of sidebar (left or right) */
    position?: 'left' | 'right';
    /** Width of sidebar in pixels */
    width?: number;
    /** Whether to show controls */
    showControls?: boolean;
}

/**
 * WorkflowSidebar - A modular component for rendering workflow DSL diagrams in a sidebar
 * 
 * @example
 * ```tsx
 * <WorkflowSidebar
 *   dsl={generatedDSL}
 *   isOpen={true}
 *   onClose={() => setIsOpen(false)}
 *   title="Stock Market Bot Workflow"
 * />
 * ```
 */
export default function WorkflowSidebar({
    dsl,
    isOpen = true,
    onClose,
    title = 'Workflow Diagram',
    position = 'right',
    width = 480,
    showControls = true,
}: WorkflowSidebarProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [key, setKey] = useState(0);

    // Reset diagram when DSL changes
    useEffect(() => {
        if (dsl) {
            setKey(prev => prev + 1);
        }
    }, [dsl]);

    if (!isOpen) return null;

    const sidebarWidth = isExpanded ? '100vw' : `${width}px`;
    const positionClass = position === 'left' ? 'left-0' : 'right-0';

    return (
        <>
            {/* Backdrop (only when expanded) */}
            {isExpanded && (
                <div
                    className="fixed inset-0 bg-black/20 z-40 backdrop-blur-sm"
                    onClick={() => setIsExpanded(false)}
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed top-0 ${positionClass} h-screen bg-white shadow-2xl z-50 flex flex-col transition-all duration-300 ease-in-out`}
                style={{ width: sidebarWidth }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
                    </div>

                    {showControls && (
                        <div className="flex items-center gap-2">
                            {/* Refresh Button */}
                            <button
                                onClick={() => setKey(prev => prev + 1)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                title="Refresh diagram"
                            >
                                <RefreshCw className="w-4 h-4 text-gray-600" />
                            </button>

                            {/* Expand/Collapse Button */}
                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                title={isExpanded ? 'Minimize' : 'Maximize'}
                            >
                                {isExpanded ? (
                                    <Minimize2 className="w-4 h-4 text-gray-600" />
                                ) : (
                                    <Maximize2 className="w-4 h-4 text-gray-600" />
                                )}
                            </button>

                            {/* Close Button */}
                            {onClose && (
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Close"
                                >
                                    <X className="w-4 h-4 text-gray-600 hover:text-red-600" />
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Stats Bar */}
                {dsl && (
                    <div className="px-6 py-3 bg-gray-50 border-b border-gray-200 flex items-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-700">{dsl.nodes.length}</span>
                            <span>nodes</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-700">{dsl.edges.length}</span>
                            <span>connections</span>
                        </div>
                        {dsl.nodes.filter(n => n.type === 'task').length > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="font-medium text-gray-700">
                                    {dsl.nodes.filter(n => n.type === 'task').length}
                                </span>
                                <span>tasks</span>
                            </div>
                        )}
                    </div>
                )}

                {/* Diagram Content */}
                <div className="flex-1 overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50/30">
                    {dsl ? (
                        <DSLDiagram key={key} dslData={dsl} />
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <div className="text-center space-y-4">
                                <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                                    <RefreshCw className="w-8 h-8 text-gray-400" />
                                </div>
                                <div className="space-y-2">
                                    <p className="text-gray-500 font-medium">No workflow to display</p>
                                    <p className="text-sm text-gray-400">Generate a workflow to see the diagram</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer (optional info) */}
                <div className="px-6 py-3 border-t border-gray-200 bg-white text-xs text-gray-500 flex items-center justify-between">
                    <span>Interactive workflow diagram</span>
                    <span className="text-blue-500">Scroll to zoom • Drag to pan</span>
                </div>
            </div>
        </>
    );
}

/**
 * Compact version of WorkflowSidebar for smaller screens
 */
export function CompactWorkflowSidebar({
    dsl,
    isOpen = true,
    onClose,
    title = 'Workflow',
}: Omit<WorkflowSidebarProps, 'width' | 'showControls'>) {
    return (
        <WorkflowSidebar
            dsl={dsl}
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            width={320}
            showControls={true}
        />
    );
}

