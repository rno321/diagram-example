// Glassmorphic Pink Theme - Copy this to CustomNode.tsx
import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

// 🌊 Flow Start Node - Glassmorphic Pink
export function FlowNode({ data }: NodeProps) {
    return (
        <div
            className="px-5 py-4 rounded-2xl min-w-[200px]"
            style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '2px solid rgba(236, 72, 153, 0.4)',
                boxShadow: '0 8px 32px 0 rgba(236, 72, 153, 0.2), inset 0 1px 0 0 rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                className="w-3 h-3"
                style={{ background: '#ec4899' }}
            />

            <div className="flex flex-col items-center">
                <div className="text-2xl mb-2">🌊</div>
                <div className="font-bold text-base text-gray-900">{(data as any).label}</div>
                {(data as any).description && (
                    <div className="text-xs text-gray-700 mt-1 text-center">{(data as any).description}</div>
                )}
            </div>

            <Handle
                type="source"
                position={Position.Bottom}
                className="w-3 h-3"
                style={{ background: '#ec4899' }}
            />
        </div>
    );
}

// ⚡ Task Node - Glassmorphic Purple
export function TaskNode({ data }: NodeProps) {
    return (
        <div
            className="px-5 py-4 rounded-2xl min-w-[200px]"
            style={{
                background: 'rgba(168, 85, 247, 0.15)',
                border: '2px solid rgba(168, 85, 247, 0.5)',
                boxShadow: '0 8px 32px 0 rgba(168, 85, 247, 0.25)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                className="w-3 h-3"
                style={{ background: '#a855f7' }}
            />

            <div className="flex flex-col items-center">
                <div className="text-2xl mb-2">⚡</div>
                <div className="font-bold text-base text-purple-900">{(data as any).label}</div>
                {(data as any).description && (
                    <div className="text-xs text-purple-700 mt-1 text-center">{(data as any).description}</div>
                )}
            </div>

            <Handle
                type="source"
                position={Position.Bottom}
                className="w-3 h-3"
                style={{ background: '#a855f7' }}
            />
        </div>
    );
}

// 🎉 End Node - Glassmorphic Green
export function EndNode({ data }: NodeProps) {
    return (
        <div
            className="px-5 py-4 rounded-2xl min-w-[200px]"
            style={{
                background: 'rgba(16, 185, 129, 0.12)',
                border: '2px solid rgba(16, 185, 129, 0.5)',
                boxShadow: '0 8px 32px 0 rgba(16, 185, 129, 0.2)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                className="w-3 h-3"
                style={{ background: '#10b981' }}
            />

            <div className="flex flex-col items-center">
                <div className="text-2xl mb-2">🎉</div>
                <div className="font-bold text-base text-green-900">{(data as any).label}</div>
                {(data as any).description && (
                    <div className="text-xs text-green-800 mt-1 text-center">{(data as any).description}</div>
                )}
            </div>
        </div>
    );
}

// For backwards compatibility
export const ProcessNode = FlowNode;
export const CustomNode = TaskNode;

