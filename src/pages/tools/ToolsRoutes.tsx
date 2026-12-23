import { Route, Routes } from "react-router";
import HDiminishedCompiler from "./h-diminished-compiler/HDiminishedCompiler";

function ToolsRoutes() {
  return (
    <Routes>
      <Route path="/h-diminished-compiler" element={<HDiminishedCompiler />} />
    </Routes>
  )
};

export default ToolsRoutes;
