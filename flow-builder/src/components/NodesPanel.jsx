// Import React and the 'useReactFlow' hook
import React from "react";
import { useReactFlow } from "reactflow";

/**
 * @file NodesPanel.js
 * @description This component renders the panel on the side from which users
 * can add new nodes to the canvas. It's designed to be extensible,
 * allowing more node types to be added easily in the future.
 */
export default function NodesPanel() {
  // --- HOOKS ---
  
  // 'useReactFlow' is a convenient hook provided by React Flow.
  // It gives us access to the React Flow instance, including methods
  // to manipulate the flow (like 'setNodes').
  // This is a cleaner approach than passing 'setNodes' down as a prop
  // from the main App component, especially if components are deeply nested.
  // Note: This requires the component to be a child of the <ReactFlowProvider>.
  const { setNodes } = useReactFlow();

  // --- HANDLERS ---

  /**
   * addTextNode (Handler)
   * This function is triggered when the "Add Text Node" button is clicked.
   * It programmatically adds a new node to the React Flow state.
   */
  const addTextNode = () => {
    // We update the nodes state using the 'setNodes' updater function.
    setNodes((prev) => [
      // We spread the previous nodes to ensure we don't lose the existing flow.
      ...prev,
      
      // This is the new node object we are adding.
      {
        // 'crypto.randomUUID()' creates a unique ID for the new node.
        // This is crucial for React Flow to differentiate nodes.
        id: crypto.randomUUID(),
        
        // 'type: "textNode"' must match one of the keys in the 'nodeTypes'
        // object defined in the main flow component. This tells React Flow
        // which component to render for this node.
        type: "textNode",
        
        // We assign a random position for the new node to appear on the canvas
        // so they don't all stack on top of each other.
        position: { x: Math.random() * 300, y: Math.random() * 300 },
        
        // 'data' is the object where all custom properties for a node live.
        // Our 'TextNode' component will read 'data.text' to display its content.
        data: { text: "New Message" }, // Default text for the new node.
      },
    ]);
  };

  // --- RENDER ---
  
  // The 'NodesPanel' is just a simple sidebar. The task requirement
  // for extensibility is met by how 'addTextNode' is implemented.
  // To add a new node type (e.g., "Image Node"), we would simply
  // add another button and a corresponding 'addImageNode' function.
  return (
    <>
      <h2 className="font-bold mb-3">Nodes Panel</h2>
      <button
        onClick={addTextNode} // Trigger the node-adding function on click.
        className="bg-blue-600 text-white px-3 py-2 rounded"
      >
        ➕ Add Text Node
      </button>
      
      {/* * EXTENSIBILITY NOTE:
        * To add more node types, we would add new buttons here.
        * For example:
        * <button onClick={addImageNode}>➕ Add Image Node</button>
        * ...and then define the 'addImageNode' function above.
        */}
    </>
  );
}