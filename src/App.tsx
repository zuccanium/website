import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import Portfolio from "./pages/portfolio/Portfolio";
import Landing from "./pages/landing/Landing";
import Layout from "./components/Layout";
import ToolsRoutes from "./pages/tools/ToolsRoutes";
import HDiminishedCompiler from "./pages/tools/h-diminished-compiler/HDiminishedCompiler";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/tools/*" element={<ToolsRoutes />} />

          {/* backwards compatibility with old github pages routes */}
          <Route path="/compiler" element={<HDiminishedCompiler />} />
          
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
};

export default App;
