// Import React and the 'useState' hook for managing component-level state.
import React, { useState } from "react";

// Import the Context Provider from React Flow.
// This is a crucial part of the approach: it wraps the entire app
// and allows any child component (like NodesPanel) to access the
// React Flow instance using the 'useReactFlow' hook.
import { ReactFlowProvider } from "reactflow";

// Import all the main child components.
import FlowCanvas from "./components/FlowCanvas";
import NodesPanel from "./components/NodesPanel";
import SettingsPanel from "./components/SettingsPanel";
import SaveBar from "./components/SaveBar";

/**
 * @file App.js
 * @description
 * This is the main component that orchestrates the entire application.
 * It's responsible for:
 * 1. Rendering the overall layout (Sidebar, Canvas, Save Bar).
 * 2. Managing the 'selectedNode' state, which is the single source of truth
 * for determining which sidebar panel is visible.
 * 3. Passing state and setters down to child components as props
 * (a "lifting state up" pattern).
 */
export default function App() {
  // --- STATE ---

  // 'selectedNode' is the most important piece of state in this component.
  // - When 'null', it indicates no node is selected, so we show the NodesPanel.
  // - When it holds a node object, we show the SettingsPanel for that node.
  const [selectedNode, setSelectedNode] = useState(null);

  // --- RENDER ---

  // The entire app is wrapped in <ReactFlowProvider>
  // to give all children access to the React Flow context.
  return (
    <ReactFlowProvider>
      {/* Main container: Full-screen height, flex-column layout. */}
      <div className="flex flex-col h-screen">
        
        {/* Main content area: Stretches to fill available space (flex-1)
            and lays out children in a row (flex). */}
        <div className="flex flex-1">
          
          {/* --- Sidebar (Left Panel) --- */}
          {/* This panel has a fixed width (w-1/4) and a border. */}
          <div className="w-1/4 border-r p-4 bg-gray-100">
            
            {/* --- Conditional Rendering Logic --- */}
            {/* This is the core logic for the sidebar.
                We use a ternary operator to check if 'selectedNode' has a value. */}
            {selectedNode ? (
              // If a node IS selected: Render the SettingsPanel.
              // We pass 'selectedNode' so it can read the data.
              // We pass 'setSelectedNode' so it can "go back" (set state to null).
              <SettingsPanel
                selectedNode={selectedNode}
                setSelectedNode={setSelectedNode}
              />
            ) : (
              // If a node is NOT selected: Render the NodesPanel.
              // This component doesn't need any props because it
              // uses the 'useReactFlow' hook to add new nodes.
              <NodesPanel />
            )}
          </div>

          {/* --- Canvas (Main Panel) --- */}
          {/* This panel takes up the remaining space (flex-1). */}
          <div className="flex-1">
            {/* We pass 'setSelectedNode' *down* to the canvas.
                The canvas will call this function (lifting state up)
                when its 'onNodeClick' event is triggered. */}
            <FlowCanvas setSelectedNode={setSelectedNode} />
          </div>
        </div>

        {/* --- Save Bar (Bottom Panel) --- */}
        {/* This component is rendered last, so it sits at the bottom
            of the 'flex-col' layout. */}
        <SaveBar />
        
      </div>
    </ReactFlowProvider>
  );
}