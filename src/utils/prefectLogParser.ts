import { Node, Edge } from '@xyflow/react';

export interface PrefectLogEntry {
    type: 'process' | 'step' | 'flow' | 'task' | 'state';
    message: string;
    status?: 'running' | 'completed' | 'failed';
    name?: string;
    timestamp?: Date;
}

export interface FlowData {
    nodes: Node[];
    edges: Edge[];
}

export function parsePrefectLogs(logText: string): FlowData {
    const lines = logText.split('\n').filter(line => line.trim());
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    let nodeId = 0;
    let previousNodeId: string | null = null;

    // Track IDs for connection
    let processNodeId: string | null = null;
    let flowNodeId: string | null = null;
    const taskNodes: string[] = [];

    lines.forEach((line, index) => {
        const currentId = `node-${nodeId++}`;
        let nodeType = 'default';
        let nodeData: any = { label: line.trim() };
        let nodeStyle: any = {};

        // Parse different log patterns
        if (line.includes('Opening process')) {
            nodeType = 'process';
            nodeData = {
                label: 'Process Started',
                description: 'Opening process...',
                status: 'running'
            };
            nodeStyle = {
                background: '#e3f2fd',
                border: '2px solid #2196f3',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px'
            };
            processNodeId = currentId;

        } else if (line.includes('Running') && line.includes('deployment pull step')) {
            nodeType = 'step';
            nodeData = {
                label: 'Deployment Steps',
                description: 'Pull & Setup',
                status: 'running'
            };
            nodeStyle = {
                background: '#f3e5f5',
                border: '2px solid #9c27b0',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px'
            };
            if (processNodeId) {
                edges.push({
                    id: `edge-${processNodeId}-${currentId}`,
                    source: processNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    animated: true,
                    style: { stroke: '#9c27b0' }
                });
            }

        } else if (line.includes('Running git_clone')) {
            nodeType = 'substep';
            nodeData = {
                label: 'Git Clone',
                description: 'Clone repository',
                status: 'completed'
            };
            nodeStyle = {
                background: '#fce4ec',
                border: '1px solid #e91e63',
                borderRadius: '6px',
                padding: '8px',
                minWidth: '140px',
                fontSize: '12px'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    style: { stroke: '#e91e63', strokeWidth: 1 }
                });
            }

        } else if (line.includes('Running pip_install_requirements')) {
            nodeType = 'substep';
            nodeData = {
                label: 'Install Requirements',
                description: 'pip install',
                status: 'completed'
            };
            nodeStyle = {
                background: '#fce4ec',
                border: '1px solid #e91e63',
                borderRadius: '6px',
                padding: '8px',
                minWidth: '140px',
                fontSize: '12px'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    style: { stroke: '#e91e63', strokeWidth: 1 }
                });
            }

        } else if (line.includes('Changing working directory')) {
            nodeType = 'info';
            const match = line.match(/'([^']+)'/);
            nodeData = {
                label: 'Set Working Dir',
                description: match ? match[1].substring(0, 15) + '...' : 'Directory set',
                status: 'completed'
            };
            nodeStyle = {
                background: '#fff3e0',
                border: '1px solid #ff9800',
                borderRadius: '6px',
                padding: '8px',
                minWidth: '140px',
                fontSize: '12px'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    style: { stroke: '#ff9800', strokeWidth: 1 }
                });
            }

        } else if (line.includes('Importing flow code')) {
            nodeType = 'info';
            const match = line.match(/'([^']+)'/);
            nodeData = {
                label: 'Import Flow Code',
                description: match ? match[1] : 'main.py:main',
                status: 'completed'
            };
            nodeStyle = {
                background: '#fff3e0',
                border: '1px solid #ff9800',
                borderRadius: '6px',
                padding: '8px',
                minWidth: '140px',
                fontSize: '12px'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    style: { stroke: '#ff9800', strokeWidth: 1 }
                });
            }

        } else if (line.includes('Beginning flow run')) {
            nodeType = 'flow';
            const flowNameMatch = line.match(/'([^']+)'/);
            const flowName = flowNameMatch ? flowNameMatch[0] : 'main';
            nodeData = {
                label: 'Flow Run Started',
                description: flowName,
                status: 'running'
            };
            nodeStyle = {
                background: '#e8f5e9',
                border: '2px solid #4caf50',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px'
            };
            flowNodeId = currentId;
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    animated: true,
                    style: { stroke: '#4caf50', strokeWidth: 2 }
                });
            }

        } else if (line.includes('Executing flow')) {
            nodeType = 'flow';
            const match = line.match(/'([^']+)'/);
            nodeData = {
                label: 'Execute Flow',
                description: match ? match[1] : 'main',
                status: 'running'
            };
            nodeStyle = {
                background: '#e8f5e9',
                border: '2px solid #4caf50',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    animated: true,
                    style: { stroke: '#4caf50', strokeWidth: 2 }
                });
            }

        } else if (line.includes('Starting main test flow')) {
            nodeType = 'flow-start';
            nodeData = {
                label: 'Main Test Flow',
                description: 'Flow execution started',
                status: 'running'
            };
            nodeStyle = {
                background: '#e1f5fe',
                border: '2px solid #03a9f4',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    animated: true,
                    style: { stroke: '#03a9f4', strokeWidth: 2 }
                });
            }

        } else if (line.includes('Created task run')) {
            nodeType = 'task';
            const taskMatch = line.match(/task run '([^']+)' for task '([^']+)'/);
            nodeData = {
                label: 'Task Created',
                description: taskMatch ? taskMatch[2] : 'test_task',
                status: 'created'
            };
            nodeStyle = {
                background: '#fff9c4',
                border: '2px solid #fdd835',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px'
            };
            taskNodes.push(currentId);
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    animated: true,
                    style: { stroke: '#fdd835', strokeWidth: 2 }
                });
            }

        } else if (line.includes('Executing task')) {
            nodeType = 'task-exec';
            const taskMatch = line.match(/task '([^']+)'/);
            nodeData = {
                label: 'Execute Task',
                description: taskMatch ? taskMatch[1] : 'test_task',
                status: 'running'
            };
            nodeStyle = {
                background: '#fff59d',
                border: '2px solid #fbc02d',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    animated: true,
                    style: { stroke: '#fbc02d', strokeWidth: 2 }
                });
            }

        } else if (line.includes('Starting test task')) {
            nodeType = 'task-start';
            nodeData = {
                label: 'Task Running',
                description: 'Test task started',
                status: 'running'
            };
            nodeStyle = {
                background: '#ffecb3',
                border: '1px solid #ffa726',
                borderRadius: '6px',
                padding: '8px',
                minWidth: '140px',
                fontSize: '12px'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    style: { stroke: '#ffa726', strokeWidth: 1 }
                });
            }

        } else if (line.includes('Completed test task')) {
            nodeType = 'task-complete';
            nodeData = {
                label: 'Task Completed',
                description: 'Test task finished',
                status: 'completed'
            };
            nodeStyle = {
                background: '#c8e6c9',
                border: '2px solid #66bb6a',
                borderRadius: '6px',
                padding: '8px',
                minWidth: '140px',
                fontSize: '12px'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    style: { stroke: '#66bb6a', strokeWidth: 2 }
                });
            }

        } else if (line.includes('Finished in state Completed')) {
            nodeType = 'state';
            nodeData = {
                label: 'Completed',
                description: 'State: Completed()',
                status: 'completed'
            };
            nodeStyle = {
                background: '#a5d6a7',
                border: '2px solid #4caf50',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px',
                fontWeight: 'bold'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    style: { stroke: '#4caf50', strokeWidth: 2 }
                });
            }

        } else if (line.includes('Flow result:')) {
            nodeType = 'result';
            const result = line.split('Flow result:')[1]?.trim();
            nodeData = {
                label: 'Flow Result',
                description: result || 'Success',
                status: 'completed'
            };
            nodeStyle = {
                background: '#81c784',
                border: '2px solid #388e3c',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px',
                fontWeight: 'bold'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    style: { stroke: '#388e3c', strokeWidth: 2 }
                });
            }

        } else if (line.includes('Process for flow run') && line.includes('exited cleanly')) {
            nodeType = 'end';
            nodeData = {
                label: 'Process Complete',
                description: 'Exited cleanly',
                status: 'completed'
            };
            nodeStyle = {
                background: '#66bb6a',
                border: '3px solid #2e7d32',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '180px',
                fontWeight: 'bold'
            };
            if (previousNodeId) {
                edges.push({
                    id: `edge-${previousNodeId}-${currentId}`,
                    source: previousNodeId,
                    target: currentId,
                    type: 'smoothstep',
                    style: { stroke: '#2e7d32', strokeWidth: 3 }
                });
            }

        } else {
            // Skip unknown lines
            return;
        }

        nodes.push({
            id: currentId,
            type: nodeType,
            data: nodeData,
            position: { x: 0, y: 0 }, // Will be set by layout
            style: nodeStyle,
        });

        previousNodeId = currentId;
    });

    return { nodes, edges };
}

