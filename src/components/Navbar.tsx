"use client";

import React from "react";
import BlurOnIcon from "@mui/icons-material/BlurOn";
import Link from "next/link";

const Navbar = () => {
  const links = [
    { title: "About us", href: "#" },
    {
      title: "Contact us",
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
              <li
                key={index}
                className="hover:text-white transition-colors duration-200"
              >
                <a href={content.href}>{content.title}</a>
              </li>
            ))}
            <Link href="/signin"  className="p-1.5 bg-gray-600 rounded-md text-white font-light px-2 ">
              Sign in
            </Link>
            <Link href="/signup" className="p-1.5 bg-gray-600 rounded-md text-white font-light px-2 ">
              Sign up
            </Link>
          </div>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
