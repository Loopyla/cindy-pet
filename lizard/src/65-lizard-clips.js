// What a lizard does that a cat does not. Everything not listed here keeps Cindy Pet's timing (60-clips.js).
// Rows are [ms, ...values]. head: x, y down, roll, yaw, pitch. back: x, -, roll, width, height. paw: x, y down, -, -, forward.
// curl: 16 unrolls the tail completely when negative, positive rolls it tighter. flick: tongue length, angle (0 down, 140 to the eye).
var flicks = (at, angle = 10, times = 2, gap = 230) => [
    [at, 0, angle],
    ...w0(times).flatMap((i) => [
      [at + i * gap + 80, 1, angle + (i % 2 ? -22 : 0)],
      [at + i * gap + 135, 0.86, angle + (i % 2 ? 6 : 22)],
      [at + i * gap + 205, 0, angle],
    ]),
  ],
  // Up on its arms and down again, head bobbing: how a lizard says hello.
  pushUps = (times, beat = 330, power = 1) => ({
    back: [
      [0, 0, 0],
      ...w0(times).flatMap((i) => [
        [i * beat + beat * 0.45, 0, 0, 0, 1 - 0.05 * power, 1 + 0.17 * power],
        [i * beat + beat * 0.95, 0, 0, 0, 1 + 0.05 * power, 1 - 0.12 * power],
      ]),
      [times * beat + 260, 0, 0],
    ],
    head: [
      [0, 0, 0],
      ...w0(times).flatMap((i) => [
        [i * beat + beat * 0.5, 0, -3.4 * power, 0, 0, 7 * power],
        [i * beat + beat, 0, 2.6 * power, 0, 0, -6 * power],
      ]),
      [times * beat + 320, 0, 0],
    ],
  }),
  // The tongue comes round and wipes one eye.
  wipeEye = (at = 420) => ({
    ms: 1750,
    own: [0, 1450],
    face: [
      [0, "soft"],
      [at + 120, "squint"],
      [at + 760, "soft"],
    ],
    near: [
      [at, "rest"],
      [at + 700, "wide"],
      [at + 1050, "soft"],
    ],
    flick: [
      [at - 120, 0, 24],
      [at + 60, 0.8, 70],
      [at + 210, 1.34, 128],
      [at + 330, 1.42, 146],
      [at + 450, 1.32, 130],
      [at + 570, 1.4, 148],
      [at + 700, 0.7, 90],
      [at + 800, 0, 40],
    ],
    head: [
      [at - 160, 0, 0],
      [at + 220, 2, 1, 8, 0, 3],
      [at + 650, 2, 0, 9, 0, 4],
      [at + 1050, 0, 0],
    ],
    curl: [
      [at + 300, 0],
      [at + 620, 4],
      [at + 1200, 0],
    ],
  }),
  // The tail lets go and springs back into its roll.
  tailSpring = (at = 0, far = -15) => ({
    curl: [
      [at, 0],
      [at + 130, 4],
      [at + 430, far],
      [at + 640, far * 0.9],
      [at + 1050, 6],
      [at + 1290, -2.5],
      [at + 1520, 0],
    ],
    tail: [
      [at + 130, 0],
      [at + 430, 16],
      [at + 680, 12],
      [at + 1050, -5],
      [at + 1500, 0],
    ],
  }),
  // The tail opens all the way out and rolls itself up again.
  unroll = {
    ms: 3000,
    curl: [
      [0, 0],
      [900, -13],
      [1450, -13],
      [2350, 3],
      [3000, 0],
    ],
    tail: [
      [0, 0],
      [900, 9],
      [1500, 9],
      [2500, 0],
    ],
  },
  // Each eye goes its own way, then both come back. stray: near eye x, y; far eye x, y.
  wander = {
    ms: 3300,
    stray: [
      [0, 0, 0, 0, 0],
      [240, -3.6, 2.6, 0, 0],
      [620, -3.6, 2.6, 0, 0],
      [820, -3.6, 2.6, 3.4, -2.6],
      [1500, -3.4, 2.4, 3.4, -2.6],
      [1760, 3, -2.8, -1.6, 3.2],
      [2600, 3, -2.8, -1.6, 3.2],
      [2850, 0, 0, 0, 0],
    ],
    head: [
      [0, 0, 0],
      [900, 0, 0, 4],
      [1900, 0, 0, -3],
      [3000, 0, 0],
    ],
  },
  lizardMoves = {
    reactions: {
      ...qn,
      // Chosen from the right-click menu.
      tongue: () => ({ ms: 1500, face: [[0, "wide"], [1150, "open"]], flick: flicks(140, 14, 4), head: [[0, 0, 0], [200, 0, -1, 4], [1050, 0, -1, 4], [1450, 0, 0]] }),
      unroll: () => ({ ...unroll, face: [[0, "wide"], [1500, "soft"], [2300, "smile"], [2900, "open"]] }),
      wander: () => wander,
      nod: () => ({ ms: 1500, ...pushUps(3), face: [[0, "soft"], [180, "smile"], [1150, "soft"]] }),
      lick: () => wipeEye(),
      groom: () => wipeEye(300),
      nest: () => ({
        ms: 1900,
        curl: [
          [0, 0],
          [420, -7],
          [1150, 7],
          [1900, 0],
        ],
        face: [
          [0, "sleepy"],
          [900, "rest"],
          [1500, "sleepy"],
        ],
        back: [
          [300, 0, 0, 0, 0.97, 1.05],
          [900, 0, 0, 0, 1.05, 0.93],
          [1700, 0, 0],
        ],
      }),
      curious: () => ({
        ms: 1500,
        head: [
          [160, 1, 0, 5],
          [420, 4, -1, 13, 0, 3],
          [1050, 4, -1, 12, 0, 3],
          [1450, 0, 0],
        ],
        face: [
          [0, "track"],
          [260, "wide"],
          [1150, "soft"],
        ],
        flick: flicks(520, 14, 2),
      }),
      search: () => ({
        ...qn.search(),
        flick: flicks(360, 16, 2),
      }),
      tail: () => ({
        ms: 1650,
        own: [0, 1300],
        ...tailSpring(60),
        face: [
          [0, "wide"],
          [700, "smile"],
          [1400, "soft"],
        ],
        head: [
          [160, 2, -1, 8, 14],
          [900, 2, 0, 6, 12],
          [1500, 0, 0],
        ],
      }),
      // Lunges and lets the tongue go at whatever moved.
      spring: () => ({ ...qn.spring(), flick: [[90, 0, 18], [190, 1.35, 18], [270, 1.2, 14], [380, 0, 10]] }),
      caught: () => ({ ...qn.caught(), flick: flicks(520, 30, 1) }),
      pause: () => ({ ...qn.pause(), flick: flicks(260, 8, 1) }),
      begin: (...a) => {
        let base = qn.begin(...a);
        return { ...base, curl: [[0, 0], [260, -6], [700, 5], [1200, 0]] };
      },
    },
    greetings: {
      ...Hn,
      playful: {
        ...Hn.playful,
        flick: [
          [170, 0, 40],
          [265, 1.3, 46],
          [350, 1.15, 38],
          [470, 0, 30],
        ],
      },
      sniff: { ...Hn.sniff, ms: 1250, flick: flicks(240, 12, 3, 235) },
      knead: { ms: 1500, own: [0, 1300], ...pushUps(3, 340, 1.05), face: [[0, "soft"], [150, "smile"], [1250, "soft"]] },
    },
    pulses: {
      ...Un,
      breathe: {
        ms: 3400,
        back: [
          [0, 0, 0],
          [1300, 0, 0, 0, 1.035, 1.045],
          [1700, 0, 0, 0, 1.035, 1.045],
          [3300, 0, 0],
        ],
        head: [
          [0, 0, 0],
          [1350, 0, -0.9],
          [3300, 0, 0],
        ],
        curl: [
          [0, 0],
          [1500, 1.6],
          [3400, 0],
        ],
      },
      taste: { ms: 900, flick: flicks(120, 10, 2), head: [[0, 0, 0], [180, 0, -1, 2], [620, 0, -1, 2], [900, 0, 0]] },
      unroll,
      wander,
      work: {
        ...Un.work,
        curl: [
          [0, 0],
          [500, -6],
          [1100, 4],
          [1640, 0],
        ],
      },
    },
    stance: (state, knocks = 0, again = !1) => {
      if (state === "running")
        // Eyes on the work; now and then it rolls its tail and tastes the air.
        return {
          ms: 1 / 0,
          face: [[0, "focus"]],
          ear: [
            [0, 0],
            [300, -9],
          ],
          otherEar: [
            [60, 0],
            [360, -9],
          ],
          raise: [
            [0, 0],
            [480, 1],
          ],
          back: [
            [0, 0, 0],
            [420, 0, 0, 0, 0.97, 1.06],
          ],
          curl: again
            ? [
                [0, 0],
                [500, -9],
                [1100, 4],
                [1700, 0],
              ]
            : [
                [0, 0],
                [420, 5],
                [900, 0],
              ],
          ...(again ? { flick: flicks(700, 8, 2) } : {}),
        };
      if (state === "waiting") {
        // Stands up with its hands together and waves one at you.
        let t = again ? 0 : 420,
          waves = w0(knocks).map((i) => t + 140 + i * 330);
        return {
          ms: 1 / 0,
          own: [0, 1 / 0],
          oneWay: !0,
          pose: [[0, "ask"]],
          turn: [[0, -20]],
          face: [[0, "alert"]],
          eyes: [[t, 0, 1.6]],
          head: [
            [t, 0, 0, 4, 0, 3],
            ...waves.flatMap((l) => [
              [l + 130, 0, -1, 8, 0, 5],
              [l + 300, 0, 0, 4, 0, 3],
            ]),
          ],
          otherPaw: [
            [t, 0, 0],
            ...waves.flatMap((l) => [
              [l + 110, 11, -17, 0, 0, 4],
              [l + 230, 4, -12, 0, 0, 5],
              [l + 325, 8, -15, 0, 0, 4],
            ]),
            ...(knocks ? [[waves.at(-1) + 640, 0, 0]] : []),
          ],
          curl: [
            [t, 0],
            [t + 500, 2],
          ],
        };
      }
      if (state === "failed") {
        // Flat on the ground, tail unrolled.
        let t = again ? 0 : 620;
        return {
          ms: 1 / 0,
          own: [0, 1 / 0],
          oneWay: !0,
          pose: [[0, "mope"]],
          turn: [[0, -34]],
          face: [
            [0, "droopy"],
            [t, "sorry"],
          ],
          worry: [
            [t * 0.4, 0],
            [t, 1],
          ],
          eyes: [[t, 0, -1.2]],
          ...Z([
            [t * 0.4, 0],
            [t, 74, 0.5],
          ]),
          head: [[t, 0, 0, 5, 0, -4]],
        };
      }
      // Done, while motion is reduced: a still smile.
      return {
        ms: 1 / 0,
        own: [0, 1 / 0],
        oneWay: !0,
        turn: [[0, -30]],
        face: [[0, "smile"]],
        tongue: [[0, 0.8]],
        head: [[0, 0, -1, 5, 0, 4]],
      };
    },
    recover: () => ({
      ms: 2200,
      own: [0, 1500],
      oneWay: !0,
      pose: [
        [0, "mope"],
        [460, "sit"],
      ],
      turn: [
        [0, -34],
        [900, null],
      ],
      worry: [
        [0, 1],
        [700, 0],
      ],
      face: [
        [0, "sorry"],
        [320, "rest"],
        [620, "sleepy"],
        [1250, "soft"],
      ],
      ...Z([
        [0, 74, 0.5],
        [1100, 0, 0],
      ]),
      curl: [
        [500, -4],
        [1100, 5],
        [1700, 0],
      ],
      flick: flicks(1300, 8, 1),
    }),
    patience: (state, knocks) => (state === "running" ? be(9e3, 14e3) : ia(state, knocks)),
    party: (size) => {
      // Cindy Pet's celebrations, with the tail flung open on top.
      let party = Gn(size),
        at = 160;
      return { ...party, clip: { ...party.clip, ...(size === "small" ? { curl: tailSpring(at, -11).curl } : tailSpring(at)), tongue: [[at + 120, 1], [party.clip.ms - 380, 0]] } };
    },
  };
