import { Link, useLocation } from "react-router";

interface Props {
  links: {
    name: string,
    to: string
  }[]
}

function NavBar(props: Props) {
  const location = useLocation();
  const pagePath = location.pathname;
  
  console.log(location);

  return (
    <div className="flex gap-4 pl-4 w-full fixed top-0 bg-black/50 backdrop-blur-xs shadow-md/20 h-8 z-1">
      {props.links.map((link, i) => (
        <Link
          key={i}
          to={link.to}
          className={`m-1 ${pagePath == link.to ? "font-black" : ""}`}
        >
          {link.name}
        </Link>
      ))}
    </div>
  )
}

export default NavBar;