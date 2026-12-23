import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import Portfolio from "./pages/portfolio/Portfolio";
import Landing from "./pages/landing/Landing";
import Evil from "./pages/evil/Evil";
import Layout from "./components/Layout";
import ToolsRoutes from "./pages/tools/ToolsRoutes";
import HDiminishedCompiler from "./pages/tools/h-diminished-compiler/HDiminishedCompiler";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/evil" element={<Evil />} />
          <Route path="/tools/*" element={<ToolsRoutes />} />

          {/* backwards compatibility with old github pages routes */}
          <Route path="/compiler" element={<HDiminishedCompiler />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
};

export default App;
