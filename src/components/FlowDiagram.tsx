'use client';

import React, { useCallback, useEffect, useMemo } from 'react';
import {
    ReactFlow,
    Controls,
    useNodesState,
    useEdgesState,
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
                <Controls />
            </ReactFlow>
        </div>
    );
}

