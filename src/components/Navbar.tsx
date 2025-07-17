"use client";

import React from "react";
import BlurOnIcon from "@mui/icons-material/BlurOn";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";

interface NavbarProps {
  isLoggedIn: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isLoggedIn }) => {
  const router = useRouter();
  const links = [
    { title: "About us", href: "#" },
    { title: "Contact us", href: "#" },
  ];

  const logoutFun = async () => {
    try {
      await axios.post("/api/signout");
       window.location.reload();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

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
            {isLoggedIn ? (
              <button onClick={logoutFun} className="text-red-500">
                Logout
              </button>
            ) : (
              <Link
                href="/signup"
                className="p-1.5 bg-gray-600 rounded-md text-white font-light px-2 "
              >
                Sign up
              </Link>
            )}
          </div>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
