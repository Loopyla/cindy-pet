// Keeps this lizard's outfit, name, landing spot and last morning stretch in the plugin's own /kv store.
// Storage and message shape follow Cindy Pet 0.4.0 (Apache-2.0, see NOTICE).
let queue = Promise.resolve();
function withStore(use) {
  let run = queue.then(async () => {
    let response = await fetch("/kv", { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw Error("Read failed");
    let stored = await response.json();
    if (!stored || typeof stored != "object" || Array.isArray(stored)) throw Error("Invalid settings");
    return use(stored);
  });
  queue = run.then(
    () => {},
    () => {},
  );
  return run;
}
async function save(next) {
  let response = await fetch("/kv", { method: "PUT", body: JSON.stringify(next), signal: AbortSignal.timeout(8000) });
  if (response.status !== 204) throw Error("Write failed");
}
function checkedPatch(patch) {
  let clean = normalizeProfile(patch),
    out = {};
  for (let [key, value] of Object.entries(patch)) {
    if (!Object.hasOwn(DEFAULTS, key) || typeof value != "string" || clean[key] !== value) throw Error("Invalid field");
    out[key] = value;
  }
  return out;
}
let operations = {
  get: () => withStore((kv) => ({ value: normalizeProfile(kv), perch: gn(kv.petPerch), morning: kv.petMorning })),
  update: ({ patch }) => {
    let change = checkedPatch(patch);
    return withStore(async (kv) => {
      let next = { ...kv, ...change };
      await save(next);
      return { value: normalizeProfile(next) };
    });
  },
  morning: () =>
    withStore(async (kv) => {
      await save({ ...kv, petMorning: new Date().toDateString() });
      return { value: normalizeProfile(kv) };
    }),
  land: (args) => {
    let perch = gn(args);
    if (!perch || perch.at > Date.now() + 60000) throw Error("Invalid perch");
    return withStore(async (kv) => {
      let last = gn(kv.petPerch);
      if (!last || last.at < perch.at) await save({ ...kv, petPerch: perch });
      return { value: normalizeProfile(kv) };
    });
  },
};
cindy.onHostMessage(async ({ type, callId, tool, args }) => {
  if (type !== "tool-call") return;
  let reply = { type: "tool-result", callId };
  try {
    if (tool !== "lizard_profile" || !args || !Object.hasOwn(operations, args.operation)) throw Error("Invalid request");
    cindy.send({ ...reply, ok: true, result: { structuredContent: { state: await operations[args.operation](args) }, content: [] } });
  } catch {
    cindy.send({ ...reply, ok: false, error: "Unable to read or save the lizard's settings" });
  }
});
