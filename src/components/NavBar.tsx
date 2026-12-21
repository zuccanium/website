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
  
  return (
    <div className="flex gap-4 pl-4 border-b-2 border-border w-full bg-black/50 backdrop-blur-xs">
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