import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

export function CustomNode({ data }: NodeProps) {
    const getStatusColor = (status?: string) => {
        switch (status) {
            case 'running':
                return 'bg-blue-100 border-blue-400';
            case 'completed':
                return 'bg-green-100 border-green-400';
            case 'failed':
                return 'bg-red-100 border-red-400';
            case 'created':
                return 'bg-yellow-100 border-yellow-400';
            default:
                return 'bg-gray-100 border-gray-400';
        }
    };

    const getStatusIcon = (status?: string) => {
        switch (status) {
            case 'running':
                return '⚙️';
            case 'completed':
                return '✅';
            case 'failed':
                return '❌';
            case 'created':
                return '📝';
            default:
                return '📋';
        }
    };

    return (
        <div className={`px-4 py-3 rounded-lg border-2 shadow-md min-w-[180px] ${getStatusColor(data.status)}`}>
            <Handle type="target" position={Position.Top} className="w-3 h-3" />

            <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">{getStatusIcon(data.status)}</span>
                    <div className="font-semibold text-sm text-gray-800">{data.label}</div>
                </div>
                {data.description && (
                    <div className="text-xs text-gray-600 mt-1">{data.description}</div>
                )}
            </div>

            <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
        </div>
    );
}

export function ProcessNode({ data }: NodeProps) {
    return (
        <div className="px-5 py-4 rounded-xl border-2 border-blue-500 bg-blue-50 shadow-lg min-w-[200px]">
            <Handle type="target" position={Position.Top} className="w-3 h-3" />

            <div className="flex flex-col items-center">
                <div className="text-2xl mb-2">🚀</div>
                <div className="font-bold text-base text-blue-900">{data.label}</div>
                {data.description && (
                    <div className="text-xs text-blue-700 mt-1">{data.description}</div>
                )}
            </div>

            <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
        </div>
    );
}

export function FlowNode({ data }: NodeProps) {
    return (
        <div className="px-5 py-4 rounded-xl border-2 border-green-500 bg-green-50 shadow-lg min-w-[200px]">
            <Handle type="target" position={Position.Top} className="w-3 h-3" />

            <div className="flex flex-col items-center">
                <div className="text-2xl mb-2">🌊</div>
                <div className="font-bold text-base text-green-900">{data.label}</div>
                {data.description && (
                    <div className="text-xs text-green-700 mt-1 text-center">{data.description}</div>
                )}
            </div>

            <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
        </div>
    );
}

export function TaskNode({ data }: NodeProps) {
    return (
        <div className="px-5 py-4 rounded-xl border-2 border-yellow-600 bg-yellow-50 shadow-lg min-w-[200px]">
            <Handle type="target" position={Position.Top} className="w-3 h-3" />

            <div className="flex flex-col items-center">
                <div className="text-2xl mb-2">⚡</div>
                <div className="font-bold text-base text-yellow-900">{data.label}</div>
                {data.description && (
                    <div className="text-xs text-yellow-700 mt-1 text-center">{data.description}</div>
                )}
            </div>

            <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
        </div>
    );
}

export function EndNode({ data }: NodeProps) {
    return (
        <div className="px-5 py-4 rounded-xl border-3 border-green-700 bg-green-100 shadow-xl min-w-[200px]">
            <Handle type="target" position={Position.Top} className="w-3 h-3" />

            <div className="flex flex-col items-center">
                <div className="text-2xl mb-2">🎉</div>
                <div className="font-bold text-base text-green-900">{data.label}</div>
                {data.description && (
                    <div className="text-xs text-green-800 mt-1 font-medium">{data.description}</div>
                )}
            </div>
        </div>
    );
}

