import { Outlet } from "react-router";
import NavBar from "./NavBar";

function Layout() {
  return (
    <div className="flex flex-col h-screen min-h-0 overflow-hidden">
      <NavBar links={[
        { name: "home", to: "/" },
        { name: "portfolio", to: "/portfolio" },
        { name: "evil", to: "/evil" }
      ]}/>
      <div className="flex-1 h-full min-h-0">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;