export interface PETAL {
  pId: number;
  wId: number;
}

export interface PLATE {
  pId: number;
  deps: Array<PETAL>;
  player?: number;
  color?: string;
}

export interface DISK {
  wId: number;
  plates: Array<PLATE>;
  color?: string;
}

export interface PD {
  color: string;
  player: number;
  goal: string;
}

export interface MAP {
  [pos: number]: PD;
}

export const splitByBreakpoints = (
  arr: Array<DISK>,
  breakpoints: Array<number> = [3, 4, 5, 4, 3]
) => {
  const result = [];
  let index = 0;

  for (const size of breakpoints) {
    result.push(arr.slice(index, index + size));
    index += size;
  }

  return result;
};

export const makeConfig = (config: Array<DISK>, pMap: MAP) => {
  for (const b of config) {
    const { wId, plates } = b || {};
    const { player = 0, color = "", goal = "" } = pMap?.[wId] || {};
    b.color = goal;

    for (const c of plates) {
      const { deps } = c || {};

      if (typeof c.player === "number" && c.player !== 0) continue;

      c.color = color;
      c.player = player;

      if (player === 0) continue;

      if (deps?.length > 0) {
        for (const d of deps) {
          const { wId, pId } = d || {};

          config[wId].plates[pId].player = player;
          config[wId].plates[pId].color = color;
        }
      }
    }
  }

  return config;
};
