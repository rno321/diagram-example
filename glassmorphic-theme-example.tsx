// Glassmorphic Pink Theme - Copy this to CustomNode.tsx
import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { PlayCircle, Zap, CheckCircle2 } from 'lucide-react';

// Flow Start Node
export function FlowNode({ data }: NodeProps) {
    return (
        <div
            className="px-6 py-6 rounded-2xl min-w-[220px]"
            style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '2px solid rgba(59, 130, 246, 0.5)',
                boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.25), inset 0 1px 0 0 rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                className="w-3 h-3"
                style={{ background: '#3b82f6' }}
            />

            <div className="flex flex-col items-center">
                <PlayCircle className="w-8 h-8 mb-2 text-blue-500" />
                <div className="font-bold text-2xl text-gray-900">{(data as any).label}</div>
                {(data as any).description && (
                    <div className="text-lg text-gray-700 mt-2 text-center">{(data as any).description}</div>
                )}
            </div>

            <Handle
                type="source"
                position={Position.Bottom}
                className="w-3 h-3"
                style={{ background: '#3b82f6' }}
            />
        </div>
    );
}

// Task Node
export function TaskNode({ data }: NodeProps) {
    return (
        <div
            className="px-6 py-6 rounded-2xl min-w-[220px]"
            style={{
                background: 'rgba(255, 255, 255, 0.9)',
                border: '2px solid rgba(59, 130, 246, 0.6)',
                boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.3)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                className="w-3 h-3"
                style={{ background: '#3b82f6' }}
            />

            <div className="flex flex-col items-center">
                <Zap className="w-7 h-7 mb-2 text-blue-500" />
                <div className="font-bold text-2xl text-gray-900">{(data as any).label}</div>
                {(data as any).description && (
                    <div className="text-lg text-gray-700 mt-2 text-center">{(data as any).description}</div>
                )}
            </div>

            <Handle
                type="source"
                position={Position.Bottom}
                className="w-3 h-3"
                style={{ background: '#3b82f6' }}
            />
        </div>
    );
}

// End Node
export function EndNode({ data }: NodeProps) {
    return (
        <div
            className="px-6 py-6 rounded-2xl min-w-[220px]"
            style={{
                background: 'rgba(255, 255, 255, 0.9)',
                border: '2px solid rgba(59, 130, 246, 0.6)',
                boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.25)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                className="w-3 h-3"
                style={{ background: '#3b82f6' }}
            />

            <div className="flex flex-col items-center">
                <CheckCircle2 className="w-8 h-8 mb-2 text-green-500" />
                <div className="font-bold text-2xl text-gray-900">{(data as any).label}</div>
                {(data as any).description && (
                    <div className="text-lg text-gray-700 mt-2 text-center">{(data as any).description}</div>
                )}
            </div>
        </div>
    );
}

// For backwards compatibility
export const ProcessNode = FlowNode;
export const CustomNode = TaskNode;

