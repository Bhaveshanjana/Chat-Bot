"use client"

import React from "react";
import BlurOnIcon from "@mui/icons-material/BlurOn";

const Navbar = () => {
  const links = [
    { title: "About us", href: "#" },
    {
      title: "Contact us",
      href: "#",
    },
    {
      title: "Login",
      href: "#",
    },
    {
      title: "Logout",
      href: "#",
    },
  ];
  return (
    <div className="py-5">
      <div className="max-w-xs md:max-w-lg mx-auto bg-white/10 backdrop-blur-md text-gray-300 rounded-xl py-2">
        <ul className="flex justify-between mx-4">
          <div>
            <BlurOnIcon />
          </div>
          <div className="flex gap-4 text-xs items-center">
            {links.map((content, index) => (
              <li key={index} className="hover:text-white transition-colors duration-200">
                <a href={content.href}>{content.title}</a>
              </li>
            ))}
          </div>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
