export interface EngineeringPrinciple {
  number: string;
  title: string;
  summary: string;
  elaboration: string;
  tag: string;
}

export const engineeringApproachData: EngineeringPrinciple[] = [
  {
    number: "01",
    title: "SIMPLICITY FIRST (THE DECISION LADDER)",
    summary: "The shortest, cleanest readable solution wins. Never add abstractions nobody asked for.",
    elaboration: "Before writing a line of code, ask: Does this feature need to exist? Can platform APIs solve it? Is it already solved in the codebase? Writing 200 lines where 40 suffice is architectural debt.",
    tag: "YAGNI & LEAN CORE",
  },
  {
    number: "02",
    title: "SURGICAL CHANGES & ZERO CHURN",
    summary: "Touch only what must change. Match surrounding style and keep diffs atomic.",
    elaboration: "Never reformat adjacent files or touch unrelated code during a feature change. Clean up only your own orphans. Every commit must trace directly to a verifiable requirement.",
    tag: "DISCIPLINED DIFFS",
  },
  {
    number: "03",
    title: "TEST BACKPRESSURE & CONTINUOUS VERIFICATION",
    summary: "Immediate test feedback. A broken test halts expansion until fixed.",
    elaboration: "Reliability is non-negotiable at trust boundaries. Validate inputs ruthlessly, secure state transitions, and verify performance under realistic network constraints.",
    tag: "QUALITY GATES",
  },
  {
    number: "04",
    title: "STRATEGIC SYSTEMS THINKING",
    summary: "Like chess, anticipate three moves ahead before executing the first.",
    elaboration: "Software engineering is strategic orchestration: decoupling components, predicting edge cases, preventing race conditions, and designing for failure resilience from day one.",
    tag: "CHESS MINDSET",
  },
];
