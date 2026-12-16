// main.ts — entrypoint for the Dec 16 Pump.fun paper sprint bot.
//
// The grader runs `node main.ts`. The vendored shim owns the wire
// protocol on stdin/stdout; SprintStrategy owns every trading call.

import { runBot } from "./vendor/makefun-bot.ts";
import { SprintStrategy } from "./strategy.ts";

const strategy = new SprintStrategy();

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
  onDone: () => strategy.finish(),
});
