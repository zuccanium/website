import { Outlet } from "react-router";
import NavBar from "./NavBar";

function Layout() {
  return (
    <div>
      <NavBar links={[
        { name: "home", to: "/" },
        { name: "portfolio", to: "/portfolio" },
        { name: "evil", to: "/evil" }
      ]}/>
      <Outlet />
    </div>
  )
}

export default Layout;