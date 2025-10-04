'use client';

import React, { useCallback, useEffect, useMemo } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    Panel,
    BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { CustomNode, ProcessNode, FlowNode, TaskNode, EndNode } from './CustomNode';
import { parsePrefectLogs } from '@/utils/prefectLogParser';
import { getLayoutedElements } from '@/utils/layoutNodes';

interface FlowDiagramProps {
    logText: string;
}

export default function FlowDiagram({ logText }: FlowDiagramProps) {
    const nodeTypes = useMemo(
        () => ({
            default: CustomNode,
            process: ProcessNode,
            flow: FlowNode,
            'flow-start': FlowNode,
            'flow-exec': FlowNode,
            task: TaskNode,
            'task-exec': TaskNode,
            'task-start': CustomNode,
            'task-complete': CustomNode,
            step: CustomNode,
            substep: CustomNode,
            info: CustomNode,
            state: CustomNode,
            result: FlowNode,
            end: EndNode,
        }),
        []
    );

    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    useEffect(() => {
        if (logText.trim()) {
            const { nodes: parsedNodes, edges: parsedEdges } = parsePrefectLogs(logText);
            const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
                parsedNodes,
                parsedEdges
            );

            setNodes(layoutedNodes);
            setEdges(layoutedEdges);
        }
    }, [logText, setNodes, setEdges]);

    return (
        <div className="w-full h-full">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.2 }}
                minZoom={0.1}
                maxZoom={1.5}
                defaultEdgeOptions={{
                    type: 'smoothstep',
                    animated: true,
                }}
            >
                <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
                <Controls />
                <MiniMap
                    nodeColor={(node) => {
                        if (node.type === 'process') return '#2196f3';
                        if (node.type === 'flow' || node.type === 'flow-start') return '#4caf50';
                        if (node.type === 'task' || node.type === 'task-exec') return '#fbc02d';
                        if (node.type === 'end') return '#2e7d32';
                        return '#9e9e9e';
                    }}
                    maskColor="rgb(240, 240, 240, 0.6)"
                />
                <Panel position="top-left" className="bg-white rounded-lg shadow-md p-3 m-2">
                    <div className="text-sm font-semibold text-gray-800 mb-2">Prefect Flow Visualization</div>
                    <div className="flex flex-col gap-1 text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                            <span>Process</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            <span>Flow</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <span>Task</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-700"></div>
                            <span>Completed</span>
                        </div>
                    </div>
                </Panel>
            </ReactFlow>
        </div>
    );
}

