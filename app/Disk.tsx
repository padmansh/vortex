"use client";
import { useRef, useState } from "react";
import Plate from "./Plate";
import { DISK, PLATE } from "./utils";

interface DiskProps {
  className?: string;
  disk?: DISK;
  diskRotate: (wId: number) => void;
}

const Disk = ({ className = "", disk, diskRotate }: DiskProps) => {
  const { wId = 0, plates, color = "" } = disk || {};

  const diskRef = useRef<HTMLDivElement>(null);

  const [rotation, setRotation] = useState(0);
  const [rev, setRev] = useState(0);

  const handleClick = () => {
    if (diskRef.current) {
      diskRef.current.style.zIndex = "100";
    }
    setRotation((prev) => prev + 60);

    setTimeout(() => {
      setRev((prev) => prev + 60);
      diskRotate(wId);
    }, 300);

    setTimeout(() => {
      if (diskRef.current) {
        diskRef.current.style.zIndex = "50";
      }
    }, 350);
  };

  return (
    <div
      ref={diskRef}
      className={`${className} ease-in-out duration-300 transition-all rounded-[400px]`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <div className="w-[800px] h-[800px] rounded-[400px] relative rounded-[400px] bg-[#fff] flex items-center justify-center">
        <div
          onClick={handleClick}
          style={{ backgroundColor: color || "#e4e4e4" }}
          className={`w-[160px] h-[160px] rounded-[80px] z-[99] flex-shrink-0 cursor-pointer relative ${
            color ? "opacity-[0.8]" : "opacity-[0.6]"
          }`}
        />
        {plates?.map((p: PLATE, index: number) => {
          const { color, pId, deps } = p || {};
          const rotate = index * 60 - 180;
          const key = pId + JSON.stringify(deps);

          return (
            <Plate
              key={key}
              style={{ transform: `rotate(${rotate - rev}deg)` }}
              color={color}
              className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[340px] origin-[50%_-60px] ${
                color ? "" : "opacity-[0.8]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Disk;
