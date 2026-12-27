export type LessonStep = {
  /** What is happening. Put code between backticks. */
  text: string
  /** All the code at this point. The animation shows what changed. */
  code: string
  /** The lines this step is about, from 1. The others are dimmed. */
  focus?: number[]
  /** How long the step shows before the next one starts. */
  seconds: number
}

export type Lesson = { title: string; language: string; steps: LessonStep[] }

/** One example lesson, until the roadmaps have real topics. */
export const lessons: Partial<Record<string, Lesson>> = {
  rust: {
    title: "Ownership",
    language: "rust",
    steps: [
      {
        text: "In Rust, every value has one owner. Here, `a` owns the text “hello”.",
        code: `fn main() {
    let a = String::from("hello");
}`,
        seconds: 6,
      },
      {
        text: "As long as `a` is the owner, you can use it like any other variable.",
        code: `fn main() {
    let a = String::from("hello");
    println!("{a}");
}`,
        focus: [3],
        seconds: 6,
      },
      {
        text: "Now we assign `a` to `b`. With a JavaScript object, both would point to the same thing. In Rust, the value moves: `b` is the owner now.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a;
    println!("{a}");
}`,
        focus: [3],
        seconds: 10,
      },
      {
        text: "So this line doesn't compile anymore. `a` gave its value away, and Rust won't let you use it again.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a;
    println!("{a}");
}`,
        focus: [4],
        seconds: 8,
      },
      {
        text: "One way to fix it is to use the new owner.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a;
    println!("{b}");
}`,
        focus: [4],
        seconds: 6,
      },
      {
        text: "Do you need both? Then make a copy with `clone`. Now there are two texts, and each has its own owner.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a.clone();
    println!("{a} {b}");
}`,
        focus: [3, 4],
        seconds: 9,
      },
      {
        text: "At the closing brace, `a` and `b` stop existing, and Rust frees their memory right away. That's why it doesn't need a garbage collector.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a.clone();
    println!("{a} {b}");
}`,
        focus: [5],
        seconds: 10,
      },
    ],
  },
}
