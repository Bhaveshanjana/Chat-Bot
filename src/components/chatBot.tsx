"use client";

import React, { useState } from "react";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ClearIcon from "@mui/icons-material/Clear";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const chatBot = () => {
  const [ischatOpen, setIsChatOpen] = useState(false);
  const [ischatbotVisible, setIsChatbotVisible] = useState(true);
  const [tipsOpen, setTipsOpen] = useState(false);

  return (
    <div className=" flex justify-end relative">
      {ischatbotVisible && (
        <div className="mt-[500px] absolute">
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
        <div className="bg-gray-400 h-[300px] w-[300px] mt-44 mr-9 rounded-md">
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
          <h3
            onClick={() => setTipsOpen(!tipsOpen)}
            className="hover:bg-[#393838] transition-colors duration-200 flex justify-between"
          >
            Tips for better search
            <span>
              <KeyboardArrowDownIcon className="mx-3" />
            </span>
          </h3>
          {tipsOpen && (
            <ul className="mx-5 list-disc text-sm ">
              <li> Be specific about your fitness goals</li>
              <li>Mention any limitations or injuries</li>
              <li>Ask about proper form to avoid injuries</li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default chatBot;
