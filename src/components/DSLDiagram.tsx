'use client';

import React, { useEffect, useMemo } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    Panel,
    BackgroundVariant,
    Node,
    Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { CustomNode, ProcessNode, FlowNode, TaskNode, EndNode } from './CustomNode';

interface DSLDiagramProps {
    dslData: {
        nodes: Node[];
        edges: Edge[];
    };
}

// Custom Group Node for flows
function GroupNode({ data }: any) {
    return (
        <div className="px-4 py-3">
            <div className="flex flex-col">
                <div className="font-bold text-sm text-gray-800 mb-1">{data.label}</div>
                {data.status && (
                    <div className="text-xs text-gray-600">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${data.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            data.status === 'Running' ? 'bg-blue-100 text-blue-800' :
                                data.status === 'Failed' ? 'bg-red-100 text-red-800' :
                                    'bg-gray-100 text-gray-800'
                            }`}>
                            {data.status}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

// Custom Task Node
function DSLTaskNode({ data }: any) {
    return (
        <div className="px-4 py-2 rounded-lg border-2 shadow-md min-w-[160px] bg-white">
            <div className="flex flex-col">
                <div className="font-semibold text-sm text-gray-800">{data.label}</div>
                {data.status && (
                    <div className="text-xs mt-1">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${data.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            data.status === 'Running' ? 'bg-blue-100 text-blue-800' :
                                data.status === 'Failed' ? 'bg-red-100 text-red-800' :
                                    'bg-gray-100 text-gray-800'
                            }`}>
                            ✓ {data.status}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function DSLDiagram({ dslData }: DSLDiagramProps) {
    const nodeTypes = useMemo(
        () => ({
            default: DSLTaskNode,
            group: GroupNode,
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

    const [nodes, setNodes, onNodesChange] = useNodesState(dslData?.nodes || []);
    const [edges, setEdges, onEdgesChange] = useEdgesState(dslData?.edges || []);

    useEffect(() => {
        if (dslData && dslData.nodes) {
            console.log('DSL Data changed, setting nodes:', dslData.nodes.length);
            setNodes(dslData.nodes);
            setEdges(dslData.edges || []);
        }
    }, [dslData, setNodes, setEdges]);

    console.log('DSLDiagram render - nodes:', nodes.length, 'edges:', edges.length);

    return (
        <div className="w-full h-full">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.3, maxZoom: 1.5 }}
                minZoom={0.1}
                maxZoom={2}
                defaultEdgeOptions={{
                    type: 'smoothstep',
                    animated: true,
                }}
                proOptions={{ hideAttribution: false }}
            >
                <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
                <Controls />
                <MiniMap
                    nodeColor={(node) => {
                        if (node.type === 'group') return '#b8b8ff';
                        if (node.type === 'process') return '#2196f3';
                        if (node.type === 'flow' || node.type === 'flow-start') return '#4caf50';
                        if (node.type === 'task' || node.type === 'task-exec') return '#fbc02d';
                        if (node.type === 'end') return '#2e7d32';
                        return '#9e9e9e';
                    }}
                    maskColor="rgb(240, 240, 240, 0.6)"
                />
                <Panel position="top-left" className="bg-white rounded-lg shadow-md p-3 m-2">
                    <div className="text-sm font-semibold text-gray-800 mb-2">Flow Visualization</div>
                    <div className="flex flex-col gap-1 text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-purple-300"></div>
                            <span>Flow (Group)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                            <span>Task</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-green-600 font-semibold">✓</span>
                            <span>Completed</span>
                        </div>
                    </div>
                </Panel>
            </ReactFlow>
        </div>
    );
}

