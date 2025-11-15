// Import necessary hooks from React
import React, { useState, useCallback } from "react";

// Import core components and utilities from React Flow
import ReactFlow, {
  addEdge,        // Helper function to add a new edge
  Background,     // Renders a grid background
  Controls,       // Renders zoom and pan controls
  MiniMap,        // Renders a minimap of the flow
  applyNodeChanges, // Helper for updating nodes state on change
  applyEdgeChanges, // Helper for updating edges state on change
} from "reactflow";

// Import React Flow's default styles
import "reactflow/dist/style.css";

// Import our custom node component
import TextNode from "./nodes/TextNode";

/**
 * @file FlowCanvas.js
 * @description This component renders the main interactive React Flow canvas.
 * It manages the state for nodes and edges, handles connections,
 * and communicates with the parent component to manage the settings panel.
 */

// Define the custom node types our flow builder will use.
// The key 'textNode' maps to the component that should be rendered.
// This approach makes it extensible; we can add new node types here.
const nodeTypes = {
  textNode: TextNode,
};

export default function FlowCanvas({ setSelectedNode }) {
  // --- STATE ---
  
  // 'nodes' holds an array of all node objects on the canvas.
  // 'setNodes' is the function to update this state.
  const [nodes, setNodes] = useState([]);

  // 'edges' holds an array of all connection (edge) objects on the canvas.
  // 'setEdges' is the function to update this state.
  const [edges, setEdges] = useState([]);

  // --- HANDLERS ---

  /**
   * onNodesChange (Handler)
   * This is a callback function required by React Flow for a controlled component.
   * It's triggered when nodes are moved, selected, or deleted.
   * We use 'applyNodeChanges' to compute the new nodes state.
   * 'useCallback' memoizes the function for performance.
   */
  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [] // Empty dependency array means this function is created once.
  );

  /**
   * onEdgesChange (Handler)
   * Similar to onNodesChange, this handles changes to edges (like deletion).
   * We use 'applyEdgeChanges' to compute the new edges state.
   */
  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  /**
   * onConnect (Handler)
   * This function is called when a user tries to connect two handles.
   * It implements the custom business logic from the task requirements.
   */
  const onConnect = (params) => {
    // REQUIREMENT: "Can only have one edge originating from a source handle"
    // We check if any existing edge already has the same source handle.
    const alreadyConnected = edges.some((e) => e.source === params.source);

    if (alreadyConnected) {
      // If a connection already exists, show an alert and do not create the new edge.
      alert("Source already has a connection!");
      return;
    }

    // If the connection is valid, add the new edge to the state.
    // 'addEdge' is a React Flow helper that creates the new edge object.
    setEdges((eds) => addEdge(params, eds));
  };

  /**
   * onNodeClick (Handler)
   * This function is called when a user clicks on any node.
   * Its purpose is to "lift state up" to the parent component.
   */
  const onNodeClick = (_, node) => {
    // We call the 'setSelectedNode' prop passed down from the parent.
    // This tells the parent component (e.g., App.js) which node is now active,
    // so it can display the correct Settings Panel.
    // We also pass 'setNodes' to allow the Settings Panel to update the node's data.
    setSelectedNode({ node, setNodes });
  };

  // --- DEBUGGING ---
  
  // Expose the nodes and edges state to the window object.
  // This is a common pattern for debugging, allowing us to inspect
  // the flow's state directly from the browser's console.
  window.__FLOW__ = { nodes, edges };

  // --- RENDER ---
  
  return (
    // The main ReactFlow component wrapper
    <ReactFlow
      nodes={nodes}             // Pass the controlled nodes state
      edges={edges}             // Pass the controlled edges state
      onNodesChange={onNodesChange} // Handle node changes
      onEdgesChange={onEdgesChange} // Handle edge changes
      onConnect={onConnect}       // Handle new connections
      onNodeClick={onNodeClick}   // Handle node selection
      nodeTypes={nodeTypes}     // Register our custom node types
      fitView                   // Automatically zoom/pan to fit the flow on load
    >
      {/* Adds the grid background */}
      <Background />
      {/* Adds zoom/pan controls */}
      <Controls />
      {/* Adds the minimap */}
      <MiniMap />
    </ReactFlow>
  );
}