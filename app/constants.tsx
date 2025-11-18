export const PLAYER1 = "#4A8AF4";
export const PLAYER2 = "#E67368";

const DISK1 = {
  wId: 0,
  plates: [
    {
      pId: 0,
      deps: [],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 1,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 1,
          pId: 4,
        },
        {
          wId: 4,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 3,
          pId: 1,
        },
        {
          wId: 4,
          pId: 5,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 3,
          pId: 0,
        },
      ],
    },
    {
      pId: 5,
      deps: [],
    },
  ],
};

const DISK2 = {
  wId: 1,
  plates: [
    {
      pId: 0,
      deps: [],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 2,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 2,
          pId: 4,
        },
        {
          wId: 5,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 4,
          pId: 1,
        },
        {
          wId: 5,
          pId: 5,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 0,
          pId: 2,
        },
        {
          wId: 4,
          pId: 0,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 0,
          pId: 1,
        },
      ],
    },
  ],
};

const DISK3 = {
  wId: 2,
  plates: [
    {
      pId: 0,
      deps: [],
    },
    {
      pId: 1,
      deps: [],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 6,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 5,
          pId: 1,
        },
        {
          wId: 6,
          pId: 5,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 5,
          pId: 0,
        },
        {
          wId: 1,
          pId: 2,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 1,
          pId: 1,
        },
      ],
    },
  ],
};

const DISK4 = {
  wId: 3,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 0,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 0,
          pId: 3,
        },
        {
          wId: 4,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 4,
          pId: 4,
        },
        {
          wId: 8,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 8,
          pId: 5,
        },
        {
          wId: 7,
          pId: 1,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 7,
          pId: 0,
        },
      ],
    },
    {
      pId: 5,
      deps: [],
    },
  ],
};

const DISK5 = {
  wId: 4,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 0,
          pId: 2,
        },
        {
          wId: 1,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 1,
          pId: 3,
        },
        {
          wId: 5,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 5,
          pId: 4,
        },
        {
          wId: 9,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 9,
          pId: 5,
        },
        {
          wId: 8,
          pId: 1,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 8,
          pId: 0,
        },
        {
          wId: 3,
          pId: 2,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 3,
          pId: 1,
        },
        {
          wId: 0,
          pId: 3,
        },
      ],
    },
  ],
};

const DISK6 = {
  wId: 5,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 1,
          pId: 2,
        },
        {
          wId: 2,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 2,
          pId: 3,
        },
        {
          wId: 6,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 6,
          pId: 4,
        },
        {
          wId: 10,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 10,
          pId: 5,
        },
        {
          wId: 9,
          pId: 1,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 9,
          pId: 0,
        },
        {
          wId: 4,
          pId: 2,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 4,
          pId: 1,
        },
        {
          wId: 1,
          pId: 3,
        },
      ],
    },
  ],
};

const DISK7 = {
  wId: 6,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 2,
          pId: 2,
        },
      ],
    },
    {
      pId: 1,
      deps: [],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 11,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 11,
          pId: 5,
        },
        {
          wId: 10,
          pId: 1,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 10,
          pId: 0,
        },
        {
          wId: 5,
          pId: 2,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 5,
          pId: 1,
        },
        {
          wId: 2,
          pId: 3,
        },
      ],
    },
  ],
};

const DISK8 = {
  wId: 7,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 3,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 3,
          pId: 3,
        },
        {
          wId: 8,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 8,
          pId: 4,
        },
        {
          wId: 12,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 12,
          pId: 5,
        },
      ],
    },
    {
      pId: 4,
      deps: [],
    },
    {
      pId: 5,
      deps: [],
    },
  ],
};

const DISK9 = {
  wId: 8,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 4,
          pId: 4,
        },
        {
          wId: 3,
          pId: 2,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 4,
          pId: 3,
        },
        {
          wId: 9,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 9,
          pId: 4,
        },
        {
          wId: 13,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 13,
          pId: 5,
        },
        {
          wId: 12,
          pId: 1,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 7,
          pId: 2,
        },
        {
          wId: 12,
          pId: 0,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 3,
          pId: 3,
        },
        {
          wId: 7,
          pId: 1,
        },
      ],
    },
  ],
};

const DISK10 = {
  wId: 9,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 5,
          pId: 4,
        },
        {
          wId: 4,
          pId: 2,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 5,
          pId: 3,
        },
        {
          wId: 10,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 10,
          pId: 4,
        },
        {
          wId: 14,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 14,
          pId: 5,
        },
        {
          wId: 13,
          pId: 1,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 8,
          pId: 2,
        },
        {
          wId: 13,
          pId: 0,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 4,
          pId: 3,
        },
        {
          wId: 8,
          pId: 1,
        },
      ],
    },
  ],
};

const DISK11 = {
  wId: 10,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 6,
          pId: 4,
        },
        {
          wId: 5,
          pId: 2,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 6,
          pId: 3,
        },
        {
          wId: 11,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 11,
          pId: 4,
        },
        {
          wId: 15,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 15,
          pId: 5,
        },
        {
          wId: 14,
          pId: 1,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 9,
          pId: 2,
        },
        {
          wId: 14,
          pId: 0,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 5,
          pId: 3,
        },
        {
          wId: 9,
          pId: 1,
        },
      ],
    },
  ],
};

const DISK12 = {
  wId: 11,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 6,
          pId: 2,
        },
      ],
    },
    {
      pId: 1,
      deps: [],
    },
    {
      pId: 2,
      deps: [],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 15,
          pId: 1,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 10,
          pId: 2,
        },
        {
          wId: 15,
          pId: 0,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 6,
          pId: 3,
        },
        {
          wId: 10,
          pId: 1,
        },
      ],
    },
  ],
};

const DISK13 = {
  wId: 12,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 7,
          pId: 2,
        },
        {
          wId: 8,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 8,
          pId: 3,
        },
        {
          wId: 13,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 13,
          pId: 4,
        },
        {
          wId: 16,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 16,
          pId: 5,
        },
      ],
    },
    {
      pId: 4,
      deps: [],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 7,
          pId: 3,
        },
      ],
    },
  ],
};

const DISK14 = {
  wId: 13,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 8,
          pId: 2,
        },
        {
          wId: 9,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 9,
          pId: 3,
        },
        {
          wId: 14,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 14,
          pId: 4,
        },
        {
          wId: 17,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 16,
          pId: 1,
        },
        {
          wId: 17,
          pId: 5,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 16,
          pId: 0,
        },
        {
          wId: 12,
          pId: 2,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 12,
          pId: 1,
        },
        {
          wId: 8,
          pId: 3,
        },
      ],
    },
  ],
};

const DISK15 = {
  wId: 14,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 9,
          pId: 2,
        },
        {
          wId: 10,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 10,
          pId: 3,
        },
        {
          wId: 15,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 15,
          pId: 4,
        },
        {
          wId: 18,
          pId: 0,
        },
      ],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 17,
          pId: 1,
        },
        {
          wId: 18,
          pId: 5,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 17,
          pId: 0,
        },
        {
          wId: 13,
          pId: 2,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 13,
          pId: 1,
        },
        {
          wId: 9,
          pId: 3,
        },
      ],
    },
  ],
};

const DISK16 = {
  wId: 15,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 10,
          pId: 2,
        },
        {
          wId: 11,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 11,
          pId: 3,
        },
      ],
    },
    {
      pId: 2,
      deps: [],
    },
    {
      pId: 3,
      deps: [
        {
          wId: 18,
          pId: 1,
        },
      ],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 18,
          pId: 0,
        },
        {
          wId: 14,
          pId: 2,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 14,
          pId: 1,
        },
        {
          wId: 10,
          pId: 3,
        },
      ],
    },
  ],
};

const DISK17 = {
  wId: 16,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 12,
          pId: 2,
        },
        {
          wId: 13,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 13,
          pId: 3,
        },
        {
          wId: 17,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 17,
          pId: 4,
        },
      ],
    },
    {
      pId: 3,
      deps: [],
    },
    {
      pId: 4,
      deps: [],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 12,
          pId: 3,
        },
      ],
    },
  ],
};

const DISK18 = {
  wId: 17,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 13,
          pId: 2,
        },
        {
          wId: 14,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 14,
          pId: 3,
        },
        {
          wId: 18,
          pId: 5,
        },
      ],
    },
    {
      pId: 2,
      deps: [
        {
          wId: 18,
          pId: 4,
        },
      ],
    },
    {
      pId: 3,
      deps: [],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 16,
          pId: 2,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 13,
          pId: 3,
        },
        {
          wId: 16,
          pId: 1,
        },
      ],
    },
  ],
};

const DISK19 = {
  wId: 18,
  plates: [
    {
      pId: 0,
      deps: [
        {
          wId: 14,
          pId: 2,
        },
        {
          wId: 15,
          pId: 4,
        },
      ],
    },
    {
      pId: 1,
      deps: [
        {
          wId: 15,
          pId: 3,
        },
      ],
    },
    {
      pId: 2,
      deps: [],
    },
    {
      pId: 3,
      deps: [],
    },
    {
      pId: 4,
      deps: [
        {
          wId: 17,
          pId: 2,
        },
      ],
    },
    {
      pId: 5,
      deps: [
        {
          wId: 14,
          pId: 3,
        },
        {
          wId: 17,
          pId: 1,
        },
      ],
    },
  ],
};

export const initConfig = [
  DISK1,
  DISK2,
  DISK3,
  DISK4,
  DISK5,
  DISK6,
  DISK7,
  DISK8,
  DISK9,
  DISK10,
  DISK11,
  DISK12,
  DISK13,
  DISK14,
  DISK15,
  DISK16,
  DISK17,
  DISK18,
  DISK19,
];
