import { useEffect, useMemo, useState } from "react";
import ELK from "elkjs/lib/elk.bundled.js";
import {
  Background,
  Controls,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type { MachineSpec, OverlaySummary } from "@rules-bench/contracts";

type FlowNodeData = {
  label: string;
  visits: number;
  avgValueDelta: number;
  kind: string;
};

type FlowNode = Node<FlowNodeData>;

const elk = new ELK();

function overlayNode(summary: OverlaySummary, nodeId: string) {
  return summary.nodes.find((entry) => entry.nodeId === nodeId) ?? {
    nodeId,
    visits: 0,
    avgValueDelta: 0,
  };
}

function overlayEdge(summary: OverlaySummary, edgeId: string) {
  return summary.edges.find((entry) => entry.edgeId === edgeId) ?? {
    edgeId,
    traversals: 0,
  };
}

function FlowNodeCard({ data }: NodeProps<FlowNode>) {
  return (
    <div className={`flow-node ${data.kind}`}>
      <div className="flow-node-kind">{data.kind}</div>
      <div className="flow-node-title">{data.label}</div>
      <div className="flow-node-metrics">
        <span>Visits {data.visits}</span>
        <span>Avg Delta {data.avgValueDelta >= 0 ? "+" : ""}{data.avgValueDelta.toFixed(1)}</span>
      </div>
    </div>
  );
}

async function layoutMachine(
  machine: MachineSpec,
  summary: OverlaySummary,
): Promise<{ nodes: Node<FlowNodeData>[]; edges: Edge[] }> {
  const graph = {
    id: machine.id,
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "RIGHT",
      "elk.spacing.nodeNode": "42",
      "elk.layered.spacing.nodeNodeBetweenLayers": "72",
    },
    children: machine.nodes.map((node) => ({
      id: node.id,
      width: 240,
      height: 110,
    })),
    edges: machine.edges.map((edge) => ({
      id: edge.id,
      sources: [edge.source],
      targets: [edge.target],
    })),
  };

  const layout = await elk.layout(graph);
  const nodes: Node<FlowNodeData>[] = machine.nodes.map((node) => {
    const elkNode = layout.children?.find((entry) => entry.id === node.id);
    const metrics = overlayNode(summary, node.id);
    return {
      id: node.id,
      type: "flowNode",
      position: {
        x: elkNode?.x ?? 0,
        y: elkNode?.y ?? 0,
      },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
      data: {
        label: node.label,
        visits: metrics.visits,
        avgValueDelta: metrics.avgValueDelta,
        kind: node.kind ?? "phase",
      },
    };
  });

  const edges: Edge[] = machine.edges.map((edge) => {
    const metrics = overlayEdge(summary, edge.id);
    return {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: `${edge.label} | ${metrics.traversals}`,
      markerEnd: { type: MarkerType.ArrowClosed },
      animated: metrics.traversals > 0,
      className: "flow-edge",
      labelStyle: { fill: "#5d5a52", fontSize: 12, fontWeight: 600 },
    };
  });

  return { nodes, edges };
}

export function GraphCanvas({ machine, overlay }: { machine: MachineSpec; overlay: OverlaySummary }) {
  const [nodes, setNodes] = useState<Node<FlowNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const nodeTypes = useMemo(() => ({ flowNode: FlowNodeCard }), []);

  useEffect(() => {
    let mounted = true;
    layoutMachine(machine, overlay).then((result) => {
      if (!mounted) return;
      setNodes(result.nodes);
      setEdges(result.edges);
    });
    return () => {
      mounted = false;
    };
  }, [machine, overlay]);

  return (
    <div className="graph-shell">
      <ReactFlowProvider>
        <ReactFlow fitView nodes={nodes} edges={edges} nodeTypes={nodeTypes}>
          <Background gap={20} size={1} color="#d6ccb7" />
          <MiniMap pannable zoomable />
          <Controls />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
}
