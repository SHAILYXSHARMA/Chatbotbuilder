/**
 * @file SaveBar.js
 * @description This component renders the "Save Flow" button and contains
 * the validation logic required by the task.
 */
export default function SaveBar() {
  /**
   * saveFlow (Handler)
   * This function is triggered when the "Save Flow" button is clicked.
   * It performs the validation check and, if successful, logs the flow
   * state to the console.
   */
  const saveFlow = () => {
    // --- STATE ACCESS ---
    
    // We are accessing the nodes and edges state from the `window` object.
    // In a real-world, larger application, this state would be managed
    // globally using a Context, Redux, or Zustand.
    // For this assignment, the FlowCanvas component exposes its state to
    // `window.__FLOW__`, and we are consuming it here.
    const { nodes, edges } = window.__FLOW__;

    // --- VALIDATION LOGIC ---
    
    // REQUIREMENT: "Save button... show an error if... more than one Node
    // has empty target handles"
    //
    // *My Approach*: The code below interprets this requirement as:
    // "There should be only one 'end node' in the flow."
    // An 'end node' is a node that does not have any outgoing connections.
    //
    // We filter the 'nodes' array to find all nodes that do NOT
    // appear as a 'source' in the 'edges' array.
    const nodesWithNoSourceConnection = nodes.filter(
      (node) => !edges.some((edge) => edge.source === node.id)
    );

    // This is the core validation check.
    // 1. We check if there's more than one node (a flow with 0 or 1 node
    //    is always valid).
    // 2. If so, we check if our list of 'end nodes'
    //    (nodesWithNoSourceConnection) contains more than one node.
    if (nodes.length > 1 && nodesWithNoSourceConnection.length > 1) {
      // If both are true, it means we have a "dangling" flow
      // (e.g., two or more separate nodes or branches that don't connect),
      // so we show an error.
      return alert("❌ Error: Cannot save flow. More than one node has no outgoing connection.");
    }

    // --- SUCCESS ---
    
    // If the validation passes, we log the current flow state.
    // In a real app, this is where we would POST this JSON to a backend API.
    console.log("Flow Saved:", { nodes, edges });
    alert("✔ Flow saved successfully! (Check console)");
  };

  // --- RENDER ---
  
  // This is the simple JSX for the bottom bar, containing the save button.
  return (
    <div className="p-3 border-t bg-gray-100 flex justify-end">
      <button
        onClick={saveFlow} // Wire the click event to our save function
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        💾 Save Flow
      </button>
    </div>
  );
}