import React from "react";

/**
 * @file SettingsPanel.js
 * @description This component renders the panel that allows editing a
 * selected node's properties. It replaces the 'NodesPanel' when
 * a node is clicked.
 */
export default function SettingsPanel({ selectedNode, setSelectedNode }) {
  // --- STATE & PROPS ---
  
  // Destructure the props.
  // 'selectedNode' is an object passed from the parent (App.js)
  // which contains:
  // 1. 'node': The full data object of the node that was clicked.
  // 2. 'setNodes': The state setter function for the global nodes array.
  const { node, setNodes } = selectedNode;

  // --- HANDLERS ---

  /**
   * updateText (Handler)
   * This function is called by the input's `onChange` event.
   * Its purpose is to update the 'text' property inside the
   * 'data' object of the correct node.
   */
  const updateText = (value) => {
    // We call 'setNodes' using the updater function pattern to ensure
    // we're working with the latest state.
    setNodes((all) =>
      // We map over the entire array of nodes to create a new array.
      // This is the correct immutable pattern for updating state in React.
      all.map((n) =>
        // We find the node that matches the ID of the node we're editing.
        n.id === node.id
          ? // If it's the correct node:
            // 1. Create a new node object by spreading the old node ('...n').
            // 2. Create a new 'data' object by spreading old data ('...n.data').
            // 3. Overwrite the 'text' property with the new 'value'.
            { ...n, data: { ...n.data, text: value } }
          : // If it's not the node we're editing, return it unchanged.
            n
      )
    );
  };

  // --- RENDER ---
  
  return (
    <>
      {/* "Back" Button */}
      <button
        // On click, we call 'setSelectedNode(null)'.
        // This 'lifts the state up' to the parent component,
        // telling it to clear the selection. The parent will
        // then hide this SettingsPanel and show the NodesPanel.
        onClick={() => setSelectedNode(null)}
        className="text-blue-600 underline mb-3"
      >
        ← Back
      </button>

      {/* Panel Header */}
      <h2 className="font-bold mb-3">Edit Node</h2>

      {/* Text Input Section */}
      <label className="block mb-1">Text</label>
      <input
        className="border p-2 w-full"
        // 'defaultValue' sets the initial text of the input
        // to match the selected node's current text.
        defaultValue={node.data.text}
        
        // 'onChange' is triggered on every keystroke.
        // It calls our 'updateText' handler, passing the
        // new value from the input event.
        onChange={(e) => updateText(e.target.value)}
      />
    </>
  );
}