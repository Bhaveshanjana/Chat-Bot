"use client";

import React, { useState } from "react";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ClearIcon from "@mui/icons-material/Clear";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Chat from "./Chat";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

const chatBot = () => {
  const [ischatOpen, setIsChatOpen] = useState(false);
  const [ischatbotVisible, setIsChatbotVisible] = useState(true);
  const [tipsOpen, setTipsOpen] = useState(false);

  return (
    <div className=" flex justify-end relative">
      {ischatbotVisible && (
        <div className="mt-[550px] md:mt-[540px] absolute">
          <h3
            onClick={() => {
              setIsChatOpen(!ischatOpen);
            }}
            className="mr-4 md:mr-9 p-2 bg-gray-500 rounded-full text-white cursor-pointer hover:scale-105"
          >
            {ischatOpen ? <ClearIcon /> : <SmartToyIcon />}
          </h3>
        </div>
      )}
      {ischatOpen && (
        <div className="absolute top-[85px]  bg-gray-500 max-h-[400px] md:w-[400px] mx-4 md:mr-9 rounded-md">
          <div className="bg-[#262626] text-white flex justify-between rounded-t-md px-2 py-1 -mt-1">
            <h2>Ai bot</h2>
            <div>
              <span
                onClick={() => {
                  setIsChatOpen(false), setIsChatbotVisible(true);
                }}
                className="cursor-pointer hover:text-white transition-colors duration-300 "
              >
                <ClearIcon />
              </span>
              <span className="p-2">
                <DeleteForeverIcon />
              </span>
            </div>
          </div>
          <div className="border-b border-gray-500 shadow-xl cursor-pointer">
            <h3
              onClick={() => setTipsOpen(!tipsOpen)}
              className="hover:bg-[#54515162] transition-colors duration-200 flex justify-between px-2 text-gray-50"
            >
              Tips for better search
              <span>
                <KeyboardArrowDownIcon
                  className={` transition-transform duration-200 mr-2 ${
                    tipsOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </h3>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                tipsOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <ul className="mx-5 list-disc text-sm my-2 text-gray-200">
                <li> Be specific about your fitness goals</li>
                <li>Mention any limitations or injuries</li>
                <li>Ask about proper form to avoid injuries</li>
              </ul>
            </div>
          </div>
          <Chat />
        </div>
      )}
    </div>
  );
};

export default chatBot;
