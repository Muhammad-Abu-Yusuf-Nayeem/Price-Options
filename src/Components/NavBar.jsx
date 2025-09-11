import PropTypes from "prop-types";
import { RiMenu2Fill } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";
import Link from "./Link";
import { useState } from "react";

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const routes = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Services", path: "/services" },
    { id: 4, name: "Contact", path: "/contact" },
    { id: 5, name: "Blog", path: "/blog" },
  ];
  return (
    <nav className={`text-black bg-yellow-200 p-6 shadow-lg`}>
      <div onClick={() => setOpen(!open)} className="text-2xl md:hidden">
        {open === true ? <IoMdClose /> : <RiMenu2Fill className="" />}
      </div>
      <ul
        className={`md:flex absolute md:static duration-1000 ${
          open ? "top-16" : "-top-60"
        }  bg-yellow-200 md:p-0 p-6`}
      >
        {routes.map((route) => (
          <Link key={route.id} route={route}></Link>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
