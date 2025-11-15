
import { Handle, Position } from "reactflow";

export default function TextNode({ data }) {
  return (
    <div className="p-3 bg-white border shadow rounded w-40">
      <div>{data.text}</div>

      <Handle type="source" position={Position.Right} id="source" />
      <Handle type="target" position={Position.Left} id="target" />
    </div>
  );
}
