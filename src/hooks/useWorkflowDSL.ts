import { useState, useCallback } from 'react';
import { Node, Edge } from '@xyflow/react';

interface DSL {
    nodes: Node[];
    edges: Edge[];
}

interface UseWorkflowDSLReturn {
    /** The current DSL data */
    dsl: DSL | null;
    /** Whether DSL is being generated */
    isGenerating: boolean;
    /** Error message if generation failed */
    error: string | null;
    /** Generate DSL from code */
    generateFromCode: (code: string, workflowType?: 'prefect' | 'generic') => Promise<void>;
    /** Manually set DSL */
    setDsl: (dsl: DSL | null) => void;
    /** Clear DSL and errors */
    clear: () => void;
    /** Refresh/re-render the diagram */
    refresh: () => void;
}

/**
 * React hook for managing workflow DSL generation and state
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { dsl, isGenerating, generateFromCode } = useWorkflowDSL();
 * 
 *   return (
 *     <div>
 *       <button onClick={() => generateFromCode(code)}>
 *         Generate Workflow
 *       </button>
 *       <WorkflowSidebar dsl={dsl} isOpen={!!dsl} />
 *     </div>
 *   );
 * }
 * ```
 */
export function useWorkflowDSL(): UseWorkflowDSLReturn {
    const [dsl, setDsl] = useState<DSL | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const generateFromCode = useCallback(async (
        code: string,
        workflowType: 'prefect' | 'generic' = 'generic'
    ) => {
        if (!code.trim()) {
            setError('Code cannot be empty');
            return;
        }

        setIsGenerating(true);
        setError(null);

        try {
            const response = await fetch('/api/generate-dsl', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, workflowType }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to generate DSL');
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Generation failed');
            }

            setDsl(result.dsl);
            setRefreshKey(prev => prev + 1);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error';
            setError(errorMessage);
            console.error('Error generating DSL:', err);
        } finally {
            setIsGenerating(false);
        }
    }, []);

    const clear = useCallback(() => {
        setDsl(null);
        setError(null);
        setIsGenerating(false);
    }, []);

    const refresh = useCallback(() => {
        setRefreshKey(prev => prev + 1);
    }, []);

    return {
        dsl,
        isGenerating,
        error,
        generateFromCode,
        setDsl,
        clear,
        refresh,
    };
}

/**
 * Hook for managing sidebar visibility with DSL
 * 
 * @example
 * ```tsx
 * const { dsl, isSidebarOpen, openSidebar, closeSidebar, generateAndShow } = useWorkflowSidebar();
 * ```
 */
export function useWorkflowSidebar() {
    const dslHook = useWorkflowDSL();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const openSidebar = useCallback(() => setIsSidebarOpen(true), []);
    const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);
    const toggleSidebar = useCallback(() => setIsSidebarOpen(prev => !prev), []);

    const generateAndShow = useCallback(async (
        code: string,
        workflowType?: 'prefect' | 'generic'
    ) => {
        await dslHook.generateFromCode(code, workflowType);
        setIsSidebarOpen(true);
    }, [dslHook]);

    return {
        ...dslHook,
        isSidebarOpen,
        openSidebar,
        closeSidebar,
        toggleSidebar,
        generateAndShow,
    };
}

