import React from "react";
import { FiHome, FiBox, FiCpu, FiFilePlus, FiSearch, FiShield } from "react-icons/fi";

export default function Sidebar() {
  return (
    <div className="fixed top-0 left-0 h-full w-16 md:w-20 bg-[#fafbfc] flex flex-col items-center py-6 shadow-sm z-30">
      <div className="flex flex-col gap-8 w-full items-center">
        {/* Home icon - highlighted */}
        <div className="bg-red-50 rounded-xl p-3 mb-2 mt-8 md:mt-16">
          <FiHome size="1.4em" className="text-[#e5735c]" />
        </div>
        <FiBox size="1.4em" className="text-gray-500" />
        <FiCpu size="1.4em" className="text-gray-500" />
        <FiFilePlus size="1.4em" className="text-gray-500" />
        <FiSearch size="1.4em" className="text-gray-500" />
        <div className="mt-auto mb-2">
          <FiShield size="1.4em" className="text-gray-500" />
        </div>
      </div>
    </div>
  );
}
