"use client";

import React, { useState } from "react";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ClearIcon from "@mui/icons-material/Clear";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Chat from "./Chat";

const chatBot = () => {
  const [ischatOpen, setIsChatOpen] = useState(true);
  const [ischatbotVisible, setIsChatbotVisible] = useState(true);
  const [tipsOpen, setTipsOpen] = useState(false);

  return (
    <div className=" flex justify-end relative">
      {ischatbotVisible && (
        <div className="mt-[540px] absolute">
          <h3
            onClick={() => {
              setIsChatOpen(!ischatOpen);
            }}
            className="mr-9 p-2 bg-gray-500 rounded-full text-white cursor-pointer hover:scale-105"
          >
            {ischatOpen ? <ClearIcon /> : <SmartToyIcon />}
          </h3>
        </div>
      )}
      {ischatOpen && (
        <div className="bg-gray-400 max-h-[400px] w-[400px] mr-9 rounded-md">
          <div className="bg-[#262626] text-white flex justify-between rounded-t-md px-2 py-1 -mt-1">
            <h2>Ai bot</h2>
            <span
              onClick={() => {
                setIsChatOpen(false), setIsChatbotVisible(true);
              }}
              className="cursor-pointer hover:text-white transition-colors duration-300 "
            >
              <ClearIcon />
            </span>
          </div>
          <div className="border-b border-gray-500 shadow-xl cursor-pointer">
            <h3
              onClick={() => setTipsOpen(!tipsOpen)}
              className="hover:bg-[#54515162] transition-colors duration-200 flex justify-between px-2"
            >
              Tips for better search
              <span>
                <KeyboardArrowDownIcon
                  className={` transition-transform duration-200 ${
                    tipsOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </h3>
            {tipsOpen && (
              <ul className="mx-5 list-disc text-sm my-2">
                <li> Be specific about your fitness goals</li>
                <li>Mention any limitations or injuries</li>
                <li>Ask about proper form to avoid injuries</li>
              </ul>
            )}
          </div>
          <Chat />
        </div>
      )}
    </div>
  );
};

export default chatBot;
