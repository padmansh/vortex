"use client";
import { useRef, useState } from "react";
import { DISK, makeConfig, PETAL, splitByBreakpoints } from "./utils";
import { PLAYER1, PLAYER2, initConfig } from "./constants";
import Disk from "./Disk";

const gameConfig = makeConfig(initConfig, {
  0: { color: PLAYER1, player: 1, goal: PLAYER2 },
  18: { color: PLAYER2, player: 2, goal: PLAYER1 },
});

const gameBoard = splitByBreakpoints(gameConfig);

export default function Home() {
  const boardRef = useRef<Array<DISK>>(gameConfig);
  const [board, setBoard] = useState<Array<Array<DISK>>>(gameBoard);

  const diskRotate = (wId: number) => {
    const nb = JSON.parse(JSON.stringify(boardRef.current));
    const rt = nb?.[wId];
    const { plates } = rt || {};
    const pc = JSON.parse(JSON.stringify(plates));

    for (let i = 0; i < plates.length; i++) {
      const ni = Math.floor((i + 1) % plates.length);
      const { color, player } = plates[i] || {};
      const { deps } = plates[ni] || {};

      pc[ni].color = color;
      pc[ni].player = player;

      deps?.forEach((d: PETAL) => {
        const { wId, pId } = d || {};

        nb[wId].plates[pId].color = color;
        nb[wId].plates[pId].player = player;
      });
    }

    rt.plates = pc;

    boardRef.current = nb;
    setBoard(() => splitByBreakpoints(nb));
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="flex flex-col justify-center items-center scale-[0.25]">
        {board?.map((diskRow, index: number) => {
          return (
            <div
              key={`disk-row-${index}`}
              className={`${index === 0 ? "" : "-mt-[385.3px]"} flex`}
            >
              {diskRow?.map((disk, id: number) => {
                return (
                  <Disk
                    diskRotate={diskRotate}
                    disk={disk}
                    key={`disk-item-${index}-${id}`}
                    className={`${id === 0 ? "" : "-ml-[321px]"}`}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
