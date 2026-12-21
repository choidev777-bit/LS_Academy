// UI component adapted from the public Swarm AI demo.
export let SpringsUI;
let t = {
    out: [.2, .9, .25, 1],
    inOut: [.6, 0, .3, 1]
  },
  n = {
    exit: .12,
    hover: .15,
    enter: .2,
    swap: .24,
    panel: .34
  };
n.swap, t.out, n.exit, t.out, SpringsUI = {
  "q": n,
  "J": t,
  "X": {
    scale: .97
  },
  "y": {
    snappy: {
      type: "spring",
      stiffness: 560,
      damping: 42,
      mass: .6
    },
    smooth: {
      type: "spring",
      bounce: 0,
      duration: .36
    },
    soft: {
      type: "spring",
      bounce: .12,
      duration: .5
    },
    release: {
      type: "spring",
      stiffness: 320,
      damping: 32
    },
    move: {
      type: "spring",
      stiffness: 420,
      damping: 38
    },
    data: {
      type: "spring",
      stiffness: 170,
      damping: 26
    },
    pop: {
      type: "spring",
      bounce: .3,
      duration: .4
    }
  }
};
