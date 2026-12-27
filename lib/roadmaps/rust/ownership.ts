import type { Item } from "@/lib/roadmaps/types"

export const ownership: Item[] = [
  {
    kind: "lesson",
    slug: "one-owner",
    title: "One owner",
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
        fails: true,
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
        fails: true,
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
  {
    kind: "challenge",
    slug: "fix-the-move",
    title: "Fix the move",
    assignment:
      "This program should say hello and goodbye to Ada, but it doesn't compile.\n\nRun it, read the error, and fix it. Leave the two `println!` lines as they are.",
    starter: `fn main() {
    let name = String::from("Ada");
    let greeting = name;
    println!("Hello, {greeting}!");
    println!("Goodbye, {name}!");
}
`,
    solution: `fn main() {
    let name = String::from("Ada");
    let greeting = name.clone();
    println!("Hello, {greeting}!");
    println!("Goodbye, {name}!");
}
`,
    checks: { output: "Hello, Ada!\nGoodbye, Ada!" },
  },
  {
    kind: "lesson",
    slug: "ownership-and-functions",
    title: "Ownership and functions",
    steps: [
      {
        text: "This function takes a `String`. Its parameter `name` becomes the owner of the text you pass in.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(name);
}

fn greet(name: String) {
    println!("Hello, {name}!");
}`,
        focus: [6, 7, 8],
        seconds: 8,
      },
      {
        text: "So this call moves the text out of `main` and into `greet`. When `greet` ends, the text is freed.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(name);
}

fn greet(name: String) {
    println!("Hello, {name}!");
}`,
        focus: [3],
        seconds: 8,
      },
      {
        text: "That means you can't use `name` after the call. This doesn't compile.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(name);
    println!("Bye, {name}!");
}

fn greet(name: String) {
    println!("Hello, {name}!");
}`,
        focus: [4],
        seconds: 7,
        fails: true,
      },
      {
        text: "A function can give a value back by returning it. The last line, without a semicolon, is what it returns.",
        code: `fn main() {
    let name = String::from("Ada");
    let name = greet(name);
    println!("Bye, {name}!");
}

fn greet(name: String) -> String {
    println!("Hello, {name}!");
    name
}`,
        focus: [3, 7, 9],
        seconds: 10,
      },
      {
        text: "Small, simple values like numbers and booleans don't move. Rust copies them, so you can keep using `age` after the call.",
        code: `fn main() {
    let age = 36;
    let next = birthday(age);
    println!("{age}, then {next}");
}

fn birthday(age: u32) -> u32 {
    age + 1
}`,
        focus: [3, 4],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "give-it-back",
    title: "Give it back",
    assignment:
      "Finish `shout`. It takes ownership of a text, always puts an exclamation mark behind it, and gives the result back.\n\n`format!` works like `println!`, but it returns the text instead of printing it.",
    starter: `fn main() {
    let text = String::from("hello");
    let text = shout(text);
    println!("{text}");
}

fn shout(text: String) -> String {
    todo!()
}
`,
    solution: `fn main() {
    let text = String::from("hello");
    let text = shout(text);
    println!("{text}");
}

fn shout(text: String) -> String {
    format!("{text}!")
}
`,
    checks: {
      tests: [
        {
          label: "Adds an exclamation mark",
          code: `assert_eq!(shout(String::from("hello")), "hello!");`,
        },
        {
          label: "Adds one more if the text already has one",
          code: `assert_eq!(shout(String::from("wow!")), "wow!!");`,
        },
        {
          label: "Works with an empty text",
          code: `assert_eq!(shout(String::new()), "!");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "count-the-guests",
    title: "Count the guests",
    assignment:
      "`welcome` should greet every guest, and end with how many there are. It doesn't compile.\n\nFind out what happens to `guests`, and fix it. Can you do it without `clone`?",
    starter: `fn main() {
    let guests = vec![String::from("Ada"), String::from("Linus")];
    println!("{}", welcome(guests));
}

fn welcome(guests: Vec<String>) -> String {
    let mut text = String::new();
    for guest in guests {
        text = format!("{text}Welcome, {guest}!\\n");
    }
    format!("{text}Guests: {}", guests.len())
}
`,
    solution: `fn main() {
    let guests = vec![String::from("Ada"), String::from("Linus")];
    println!("{}", welcome(guests));
}

fn welcome(guests: Vec<String>) -> String {
    let count = guests.len();
    let mut text = String::new();
    for guest in guests {
        text = format!("{text}Welcome, {guest}!\\n");
    }
    format!("{text}Guests: {count}")
}
`,
    checks: {
      tests: [
        {
          label: "Welcomes every guest, and counts them",
          code: `let guests = vec![String::from("Ada"), String::from("Linus")];
    assert_eq!(welcome(guests), "Welcome, Ada!\\nWelcome, Linus!\\nGuests: 2");`,
        },
        {
          label: "Works without guests",
          code: `assert_eq!(welcome(vec![]), "Guests: 0");`,
        },
      ],
    },
  },
]
