import type { Options } from "k6/options";
import sample_1, { sample_1_options } from "./sample_1.ts";
import sample_2, { sample_2_options } from "./sample_2.ts";

export const options: Options = {
  scenarios: {
    sample_1: {
      executor: "per-vu-iterations",
      exec: "runSample_1",
      ...sample_1_options
    },
    sample_2: {
      executor: "per-vu-iterations",
      exec: "runSample_2",
      ...sample_2_options
    }
  }
}

export function runSample_1() {
  sample_1();
}

export function runSample_2() {
  sample_2();
}
