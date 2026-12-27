import type { Item } from "@/lib/roadmaps/types"

export const basics: Item[] = [
  {
    kind: "lesson",
    slug: "your-first-program",
    title: "Your first program",
    steps: [
      {
        text: "Every Rust program starts in `main`. `fn` is short for function. This one is still empty, so it does nothing.",
        code: `fn main() {
}`,
        focus: [1, 2],
        seconds: 8,
      },
      {
        text: "`println!` prints a line, like `console.log`. Text always goes between double quotes.",
        code: `fn main() {
    println!("Good morning!");
}`,
        focus: [2],
        seconds: 7,
      },
      {
        text: "The exclamation mark means that `println!` is a macro: it writes some code for you. For now, just remember that it belongs there.",
        code: `fn main() {
    println!("Good morning!");
}`,
        focus: [2],
        seconds: 9,
      },
      {
        text: "The lines run from top to bottom. In JavaScript you can often leave out the semicolon. In Rust, you need it.",
        code: `fn main() {
    println!("Good morning!");
    println!("Coffee?");
}`,
        focus: [2, 3],
        seconds: 9,
      },
      {
        text: "Without it, the program doesn't compile. Rust checks all your code first, and only runs it if everything is right.",
        code: `fn main() {
    println!("Good morning!")
    println!("Coffee?");
}`,
        focus: [2],
        seconds: 9,
        fails: true,
      },
      {
        text: "Anything after two slashes is a comment, just like in JavaScript and PHP.",
        code: `fn main() {
    // Be polite first.
    println!("Good morning!");
    println!("Coffee?");
}`,
        focus: [2],
        seconds: 7,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "three-mistakes",
    title: "Three mistakes",
    assignment:
      "This program should print two lines:\n\n```\nHello, world!\nI am learning Rust.\n```\n\nThere are three small mistakes in it. Run it, read what the compiler says, and fix them one by one. You may only see some of them at first.",
    starter: `fn main() {
    println("Hello, world!")
    println!('I am learning Rust.');
}
`,
    solution: `fn main() {
    println!("Hello, world!");
    println!("I am learning Rust.");
}
`,
    checks: { output: "Hello, world!\nI am learning Rust." },
  },
  {
    kind: "lesson",
    slug: "variables",
    title: "Variables",
    steps: [
      {
        text: "You make a variable with `let`. Rust sees that 3 is a number, so you don't have to write a type.",
        code: `fn main() {
    let lives = 3;
}`,
        focus: [2],
        seconds: 7,
      },
      {
        text: "To print it, put its name between curly braces inside the text.",
        code: `fn main() {
    let lives = 3;
    println!("You have {lives} lives");
}`,
        focus: [3],
        seconds: 7,
      },
      {
        text: "Now we try to change it. This doesn't compile, because a variable can't change unless you say so. `let` in Rust is more like `const` in JavaScript.",
        code: `fn main() {
    let lives = 3;
    lives = 2;
    println!("You have {lives} lives");
}`,
        focus: [3],
        seconds: 11,
        fails: true,
      },
      {
        text: "With `mut`, short for mutable, it can change. Anyone reading your code sees right away which variables do.",
        code: `fn main() {
    let mut lives = 3;
    lives = 2;
    println!("You have {lives} lives");
}`,
        focus: [2, 3],
        seconds: 9,
      },
      {
        text: "`+=` and `-=` work as you know them. `++` and `--` don't exist in Rust.",
        code: `fn main() {
    let mut lives = 3;
    lives -= 1;
    println!("You have {lives} lives");
}`,
        focus: [3],
        seconds: 8,
      },
      {
        text: "Only a name can go inside the braces. For a calculation, leave them empty and put it after the text.",
        code: `fn main() {
    let mut lives = 3;
    lives -= 1;
    println!("You have {lives} lives");
    println!("With a bonus: {}", lives + 1);
}`,
        focus: [5],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "keep-the-score",
    title: "Keep the score",
    assignment:
      "This program should print `Score: 15`, but it doesn't compile. Two things are wrong.\n\nOne of them would even run in JavaScript, and give you `105`. Rust never turns a text into a number, or a number into a text, by itself.",
    starter: `fn main() {
    let score = 10;
    let bonus = "5";
    score += bonus;
    println!("Score: {score}");
}
`,
    solution: `fn main() {
    let mut score = 10;
    let bonus = 5;
    score += bonus;
    println!("Score: {score}");
}
`,
    checks: { output: "Score: 15" },
  },
  {
    kind: "challenge",
    slug: "trade-places",
    title: "Trade places",
    assignment:
      "Ada and Linus want to trade places. Make the program print:\n\n```\nLeft: Linus\nRight: Ada\n```\n\nAdd your code below the comment. Leave the rest as it is, and don't type the names again: use the variables.",
    starter: `fn main() {
    let mut left = "Ada";
    let mut right = "Linus";

    // Trade them here.

    println!("Left: {left}");
    println!("Right: {right}");
}
`,
    solution: `fn main() {
    let mut left = "Ada";
    let mut right = "Linus";

    // Trade them here.
    let old_left = left;
    left = right;
    right = old_left;

    println!("Left: {left}");
    println!("Right: {right}");
}
`,
    checks: { output: "Left: Linus\nRight: Ada" },
  },
  {
    kind: "lesson",
    slug: "numbers",
    title: "Numbers",
    steps: [
      {
        text: "JavaScript has one type for almost all numbers. Rust has many. A whole number is an `i32`, unless you choose something else.",
        code: `fn main() {
    let apples: i32 = 7;
    println!("{apples}");
}`,
        focus: [2],
        seconds: 9,
      },
      {
        text: "The `i` means it can be negative, and 32 is how many bits it uses. A `u32` can't be negative, which is good for counting things.",
        code: `fn main() {
    let apples: u32 = 7;
    println!("{apples}");
}`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "The number has to fit. A `u8` goes from 0 to 255, so this doesn't compile.",
        code: `fn main() {
    let apples: u8 = 256;
    println!("{apples}");
}`,
        focus: [2],
        seconds: 8,
        fails: true,
      },
      {
        text: "If a calculation gets too big while the program runs, it stops with an error. Here that happens above 255. In the lab, you'll always notice.",
        code: `fn main() {
    let mut apples: u8 = 250;
    apples += 5;
    println!("{apples}");
}`,
        focus: [2, 3],
        seconds: 10,
      },
      {
        text: "Dividing whole numbers gives a whole number. 7 divided by 2 is 3 here, not 3.5. The rest is thrown away.",
        code: `fn main() {
    let apples: u32 = 7;
    println!("{}", apples / 2);
}`,
        focus: [3],
        seconds: 9,
      },
      {
        text: "`%` gives you that rest. 7 apples for 2 people: 3 each, and 1 left over.",
        code: `fn main() {
    let apples: u32 = 7;
    println!("{} each", apples / 2);
    println!("{} left", apples % 2);
}`,
        focus: [3, 4],
        seconds: 9,
      },
      {
        text: "Numbers with a decimal point are `f64`. If you write 7.0 instead of 7, dividing does give 3.5.",
        code: `fn main() {
    let kilos: f64 = 7.0;
    println!("{}", kilos / 2.0);
}`,
        focus: [2, 3],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "boxes-of-eggs",
    title: "Boxes of eggs",
    assignment:
      "Ten eggs go in a box. How many boxes do you need for all of them? The last box doesn't have to be full, so 21 eggs need 3 boxes.\n\nFunctions come in the next topic, so this one is ready for you to fill in. `eggs` is the number you get. Replace `todo!()` with a calculation, **without a semicolon** at the end: that makes it the answer.\n\nYou only need whole numbers, and no `if`.",
    starter: `fn main() {
    println!("{} boxes", boxes(21));
}

fn boxes(eggs: u32) -> u32 {
    todo!()
}
`,
    solution: `fn main() {
    println!("{} boxes", boxes(21));
}

fn boxes(eggs: u32) -> u32 {
    (eggs + 9) / 10
}
`,
    checks: {
      tests: [
        {
          label: "Adds a box for the last few eggs",
          code: `assert_eq!(boxes(21), 3);
    assert_eq!(boxes(29), 3);`,
        },
        {
          label: "Adds no box if they fit exactly",
          code: `assert_eq!(boxes(10), 1);
    assert_eq!(boxes(30), 3);`,
        },
        {
          label: "Needs no boxes without eggs",
          code: `assert_eq!(boxes(0), 0);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "from-one-number-to-another",
    title: "From one number to another",
    steps: [
      {
        text: "Rust never mixes number types by itself. `apples` is a whole number and `price` isn't, so this doesn't compile.",
        code: `fn main() {
    let apples: i32 = 3;
    let price = 0.5;
    println!("{}", apples * price);
}`,
        focus: [4],
        seconds: 9,
        fails: true,
      },
      {
        text: "With `as` you turn one type into another. Now both sides are an `f64`, and you get 1.5.",
        code: `fn main() {
    let apples: i32 = 3;
    let price = 0.5;
    println!("{}", apples as f64 * price);
}`,
        focus: [4],
        seconds: 8,
      },
      {
        text: "The other way around works too, but everything after the decimal point is cut off. So this prints 2, not 3.",
        code: `fn main() {
    let grade = 2.9;
    println!("{}", grade as i32);
}`,
        focus: [3],
        seconds: 9,
      },
      {
        text: "Do you want the nearest whole number? Then use `round` first. This prints 3.",
        code: `fn main() {
    let grade: f64 = 2.9;
    println!("{}", grade.round() as i32);
}`,
        focus: [2, 3],
        seconds: 8,
      },
      {
        text: "Watch where you put `as`. Here, 7 / 2 is calculated first, with whole numbers. The half is already gone, so you get 3.",
        code: `fn main() {
    let total: i32 = 7;
    let half = (total / 2) as f64;
    println!("{half}");
}`,
        focus: [3],
        seconds: 10,
      },
      {
        text: "Turn it into an `f64` before you divide, and the answer is 3.5.",
        code: `fn main() {
    let total: i32 = 7;
    let half = total as f64 / 2.0;
    println!("{half}");
}`,
        focus: [3],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-average",
    title: "The average",
    assignment:
      "Fill in `average`. It gets three whole numbers and gives back their average, including what comes after the decimal point.\n\nThe average of 1, 2 and 2 is 1.666…, not 1.",
    starter: `fn main() {
    println!("{}", average(1, 2, 2));
}

fn average(a: i32, b: i32, c: i32) -> f64 {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", average(1, 2, 2));
}

fn average(a: i32, b: i32, c: i32) -> f64 {
    (a + b + c) as f64 / 3.0
}
`,
    checks: {
      tests: [
        {
          label: "Works if the average is a whole number",
          code: `assert!((average(1, 2, 3) - 2.0).abs() < 0.001);`,
        },
        {
          label: "Keeps what comes after the decimal point",
          code: `let answer = average(1, 2, 2);
    assert!((answer - 1.6667).abs() < 0.001, "average(1, 2, 2) gave {answer}");`,
        },
        {
          label: "Works with negative numbers",
          code: `let answer = average(-5, 1, 2);
    assert!((answer + 0.6667).abs() < 0.001, "average(-5, 1, 2) gave {answer}");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "fahrenheit",
    title: "Fahrenheit",
    assignment:
      "Fill in `to_fahrenheit`. It turns degrees Celsius into Fahrenheit: multiply by 9, divide by 5, and add 32.\n\nBoth are whole numbers, but the answer has to be **rounded to the nearest one**. 37 degrees is 98.6 in Fahrenheit, so you return 99.\n\nYou can write more than one line. Use `let` for the steps in between, and put the answer on the last line without a semicolon.",
    starter: `fn main() {
    println!("{}", to_fahrenheit(37));
}

fn to_fahrenheit(celsius: i32) -> i32 {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", to_fahrenheit(37));
}

fn to_fahrenheit(celsius: i32) -> i32 {
    let exact = celsius as f64 * 9.0 / 5.0 + 32.0;
    exact.round() as i32
}
`,
    checks: {
      tests: [
        {
          label: "Works without rounding",
          code: `assert_eq!(to_fahrenheit(0), 32);
    assert_eq!(to_fahrenheit(100), 212);`,
        },
        {
          label: "Rounds up",
          code: `assert_eq!(to_fahrenheit(37), 99);
    assert_eq!(to_fahrenheit(21), 70);`,
        },
        {
          label: "Rounds down",
          code: `assert_eq!(to_fahrenheit(18), 64);`,
        },
        {
          label: "Works below zero",
          code: `assert_eq!(to_fahrenheit(-40), -40);
    assert_eq!(to_fahrenheit(-19), -2);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-same-name-again",
    title: "The same name again",
    steps: [
      {
        text: "In JavaScript, you can't use `let` twice for the same name. In Rust you can. The second `price` is a new variable that hides the first.",
        code: `fn main() {
    let price = 20;
    let price = price + 5;
    println!("{price}");
}`,
        focus: [2, 3],
        seconds: 10,
      },
      {
        text: "This is called shadowing. It isn't the same as `mut`: nothing changes, you just reuse the name. So the new one can also have another type.",
        code: `fn main() {
    let price = 19.95;
    let price = price as i32;
    println!("{price}");
}`,
        focus: [2, 3],
        seconds: 11,
      },
      {
        text: "With `mut` that isn't possible. The value can change, but its type can't. This doesn't compile.",
        code: `fn main() {
    let mut price = 19.95;
    price = price as i32;
    println!("{price}");
}`,
        focus: [2, 3],
        seconds: 9,
        fails: true,
      },
      {
        text: "For a value that's always the same, there is `const`. It's written in capitals, always needs a type, and can be outside `main`.",
        code: `const SHIPPING: i32 = 5;

fn main() {
    let price = 20;
    let price = price + SHIPPING;
    println!("{price}");
}`,
        focus: [1, 5],
        seconds: 10,
      },
    ],
  },
  {
    kind: "lesson",
    slug: "printing-it-nicely",
    title: "Printing it nicely",
    steps: [
      {
        text: "Prices look strange if you just print them. This shows 3.5.",
        code: `fn main() {
    let price = 3.5;
    println!("{price}");
}`,
        focus: [3],
        seconds: 6,
      },
      {
        text: "After a colon, you say how you want it. `.2` means two digits after the decimal point, so now it's 3.50.",
        code: `fn main() {
    let price = 3.5;
    println!("{price:.2}");
}`,
        focus: [3],
        seconds: 9,
      },
      {
        text: "`>8` makes it 8 characters wide, with the value on the right. That lines up your numbers below each other. `<8` puts it on the left.",
        code: `fn main() {
    let price = 3.5;
    let total = 12.25;
    println!("{price:>8.2}");
    println!("{total:>8.2}");
}`,
        focus: [4, 5],
        seconds: 11,
      },
      {
        text: "`02` fills up with zeros until there are two digits. This prints 9:05.",
        code: `fn main() {
    let hour = 9;
    let minute = 5;
    println!("{hour}:{minute:02}");
}`,
        focus: [4],
        seconds: 8,
      },
      {
        text: "It also works with empty braces, if the value comes after the text.",
        code: `fn main() {
    let minutes = 545;
    println!("{}:{:02}", minutes / 60, minutes % 60);
}`,
        focus: [3],
        seconds: 8,
      },
      {
        text: "`format!` works the same, but doesn't print anything. It gives you the text, which has the type `String`.",
        code: `fn main() {
    let minutes = 545;
    let time: String = format!("{}:{:02}", minutes / 60, minutes % 60);
    println!("It is {time}");
}`,
        focus: [3, 4],
        seconds: 10,
      },
      {
        text: "`\\n` starts a new line inside a text, just like in JavaScript.",
        code: `fn main() {
    let minutes = 545;
    let time: String = format!("{}:{:02}", minutes / 60, minutes % 60);
    println!("It is {time}\\nTime for coffee");
}`,
        focus: [4],
        seconds: 7,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "digital-clock",
    title: "Digital clock",
    assignment:
      "Fill in `clock`. It gets a number of seconds and gives back a text with hours, minutes and seconds, each with two digits.\n\n3725 seconds is 1 hour, 2 minutes and 5 seconds, so that becomes `01:02:05`.",
    starter: `fn main() {
    println!("{}", clock(3725));
}

fn clock(total: u32) -> String {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", clock(3725));
}

fn clock(total: u32) -> String {
    let hours = total / 3600;
    let minutes = total % 3600 / 60;
    let seconds = total % 60;
    format!("{hours:02}:{minutes:02}:{seconds:02}")
}
`,
    checks: {
      tests: [
        {
          label: "Shows hours, minutes and seconds",
          code: `assert_eq!(clock(3725), "01:02:05");`,
        },
        {
          label: "Works for zero seconds",
          code: `assert_eq!(clock(0), "00:00:00");`,
        },
        {
          label: "Goes to the next minute and hour in time",
          code: `assert_eq!(clock(59), "00:00:59");
    assert_eq!(clock(60), "00:01:00");
    assert_eq!(clock(3600), "01:00:00");`,
        },
        {
          label: "Works until the last second of the day",
          code: `assert_eq!(clock(86399), "23:59:59");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "true-false-and-letters",
    title: "True, false and letters",
    steps: [
      {
        text: "A comparison gives you a `bool`: `true` or `false`. There's only `==`, and no `===`, because Rust never compares two different types.",
        code: `fn main() {
    let age = 20;
    let adult: bool = age >= 18;
    println!("{adult}");
}`,
        focus: [3],
        seconds: 10,
      },
      {
        text: "`&&` is and, `||` is or, and `!` is not. You know these from JavaScript, but here both sides have to be a `bool`.",
        code: `fn main() {
    let age = 20;
    let has_ticket = false;
    let welcome = age >= 18 && has_ticket;
    println!("{welcome} {}", !welcome);
}`,
        focus: [4, 5],
        seconds: 10,
      },
      {
        text: "A single letter is a `char`. It goes between single quotes, and it isn't the same as a text with one letter.",
        code: `fn main() {
    let letter: char = 'a';
    println!("{letter}");
}`,
        focus: [2],
        seconds: 8,
      },
      {
        text: "Behind every letter is a number. For a plain letter it fits in a `u8`, and `as` shows it to you. For `a`, that's 97.",
        code: `fn main() {
    let letter: char = 'a';
    let number = letter as u8;
    println!("{number}");
}`,
        focus: [3],
        seconds: 9,
      },
      {
        text: "The letters are in order, so you can calculate with them. 97 + 2 is 99, and that's a `c`.",
        code: `fn main() {
    let letter: char = 'a';
    let number = letter as u8;
    println!("{}", (number + 2) as char);
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "And if you subtract an `a`, you know where a letter is in the alphabet, counting from 0. This prints 3.",
        code: `fn main() {
    let letter: char = 'd';
    let place = letter as u8 - 'a' as u8;
    println!("{place}");
}`,
        focus: [3],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "leap-year",
    title: "Leap year",
    assignment:
      "Fill in `is_leap_year`. It says whether a year has a February 29th.\n\n- A year that can be divided by 4 is a leap year.\n- But not if it can be divided by 100.\n- Unless it can be divided by 400. Then it is one after all.\n\nSo 2024 and 2000 are leap years, and 1900 isn't. You don't need `if`: one line with `&&` and `||` is enough.",
    starter: `fn main() {
    println!("{}", is_leap_year(2024));
}

fn is_leap_year(year: u32) -> bool {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", is_leap_year(2024));
}

fn is_leap_year(year: u32) -> bool {
    year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)
}
`,
    checks: {
      tests: [
        {
          label: "Says yes every 4 years",
          code: `assert!(is_leap_year(2024));
    assert!(is_leap_year(1996));`,
        },
        {
          label: "Says no to the years in between",
          code: `assert!(!is_leap_year(2025));
    assert!(!is_leap_year(2026));`,
        },
        {
          label: "Says no to most centuries",
          code: `assert!(!is_leap_year(1900));
    assert!(!is_leap_year(2100));`,
        },
        {
          label: "Says yes every 400 years",
          code: `assert!(is_leap_year(1600));
    assert!(is_leap_year(2000));`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "secret-letters",
    title: "Secret letters",
    assignment:
      "Julius Caesar wrote secret messages by moving every letter a few places up in the alphabet. Fill in `shift`, which does that for one letter.\n\n- `shift('a', 2)` is `c`.\n- After `z` you start again at `a`, so `shift('y', 3)` is `b`.\n\nThe letter is always from `a` to `z`. `by` can be any `u8`, even 255. Remember what happens if a number gets too big for its type.",
    starter: `fn main() {
    println!("{}", shift('y', 3));
}

fn shift(letter: char, by: u8) -> char {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", shift('y', 3));
}

fn shift(letter: char, by: u8) -> char {
    let start = 'a' as u8;
    let place = letter as u8 - start;
    // The first % 26 keeps the sum small enough for a u8.
    let place = (place + by % 26) % 26;
    (start + place) as char
}
`,
    checks: {
      tests: [
        {
          label: "Moves a letter up",
          code: `assert_eq!(shift('a', 2), 'c');
    assert_eq!(shift('m', 1), 'n');`,
        },
        {
          label: "Starts again after z",
          code: `assert_eq!(shift('z', 1), 'a');
    assert_eq!(shift('y', 3), 'b');`,
        },
        {
          label: "Stays the same after 0 or 26 places",
          code: `assert_eq!(shift('q', 0), 'q');
    assert_eq!(shift('q', 26), 'q');`,
        },
        {
          label: "Works with large numbers",
          code: `assert_eq!(shift('a', 255), 'v');
    assert_eq!(shift('z', 255), 'u');`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "values-together",
    title: "Values together",
    steps: [
      {
        text: "A tuple puts a few values together, and they can have different types. This one has a text and a number.",
        code: `fn main() {
    let player = ("Ada", 36);
}`,
        focus: [2],
        seconds: 8,
      },
      {
        text: "You get a value out with a dot and its place, counting from 0.",
        code: `fn main() {
    let player = ("Ada", 36);
    println!("{} is {}", player.0, player.1);
}`,
        focus: [3],
        seconds: 7,
      },
      {
        text: "Or give them all a name at once, like destructuring in JavaScript.",
        code: `fn main() {
    let player = ("Ada", 36);
    let (name, age) = player;
    println!("{name} is {age}");
}`,
        focus: [3, 4],
        seconds: 7,
      },
      {
        text: "An array looks like the ones you know, but all its values have the same type, and its length never changes. Both are part of its type: three times a `u32`.",
        code: `fn main() {
    let scores: [u32; 3] = [10, 25, 5];
    println!("{} scores", scores.len());
}`,
        focus: [2, 3],
        seconds: 12,
      },
      {
        text: "You use square brackets to get one value. With `mut`, you can also change it.",
        code: `fn main() {
    let mut scores: [u32; 3] = [10, 25, 5];
    scores[2] = 8;
    println!("{}", scores[0] + scores[2]);
}`,
        focus: [2, 3, 4],
        seconds: 9,
      },
      {
        text: "A place that doesn't exist gives `undefined` in JavaScript. Rust sees here that there is no fourth score, so this doesn't compile.",
        code: `fn main() {
    let scores: [u32; 3] = [10, 25, 5];
    println!("{}", scores[3]);
}`,
        focus: [3],
        seconds: 10,
        fails: true,
      },
      {
        text: "To print a whole array or tuple, use `:?`. That's meant for you as a programmer, to see what's in it.",
        code: `fn main() {
    let scores: [u32; 3] = [10, 25, 5];
    println!("{scores:?}");
}`,
        focus: [3],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "count-the-coins",
    title: "Count the coins",
    assignment:
      "Someone gets change, and you want to use as few coins as possible. You have coins of 100, 50, 20 and 10 cents.\n\nFill in `coins`. It returns an array with how many you need of each, in that order. For 280 cents, that's `[2, 1, 1, 1]`.\n\nThe amount can always be paid exactly with these coins. Start with the largest coin, and keep track of what is left.",
    starter: `fn main() {
    println!("{:?}", coins(280));
}

fn coins(cents: u32) -> [u32; 4] {
    todo!()
}
`,
    solution: `fn main() {
    println!("{:?}", coins(280));
}

fn coins(cents: u32) -> [u32; 4] {
    let hundreds = cents / 100;
    let left = cents % 100;
    let fifties = left / 50;
    let left = left % 50;
    let twenties = left / 20;
    let left = left % 20;
    [hundreds, fifties, twenties, left / 10]
}
`,
    checks: {
      tests: [
        {
          label: "Uses every kind of coin",
          code: `assert_eq!(coins(280), [2, 1, 1, 1]);`,
        },
        {
          label: "Uses as few coins as possible",
          code: `assert_eq!(coins(90), [0, 1, 2, 0]);
    assert_eq!(coins(60), [0, 1, 0, 1]);`,
        },
        {
          label: "Works with one kind of coin",
          code: `assert_eq!(coins(500), [5, 0, 0, 0]);
    assert_eq!(coins(10), [0, 0, 0, 1]);`,
        },
        {
          label: "Gives no coins for 0 cents",
          code: `assert_eq!(coins(0), [0, 0, 0, 0]);`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-receipt",
    title: "The receipt",
    assignment:
      "The last one, and you need almost everything from this topic. Fill in `receipt`. It gets three prices and what the customer paid, all in cents, and gives back this text:\n\n```\nTotal    12.35\nVAT       2.14\nChange    7.65\n```\n\n- Every line is 14 characters wide: the word on the left, the amount on the right.\n- The amounts are in euros, with two digits after the decimal point.\n- The 21% VAT is already in the prices. So it's the total times 21, divided by 121, and rounded to a whole cent.\n- There's no new line after the last one.\n\nThe customer always pays enough. Do it in small steps: first get the total right, then one line, then the rest.",
    starter: `fn main() {
    println!("{}", receipt([450, 285, 500], 2000));
}

fn receipt(prices: [u32; 3], paid: u32) -> String {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", receipt([450, 285, 500], 2000));
}

fn receipt(prices: [u32; 3], paid: u32) -> String {
    let total = prices[0] + prices[1] + prices[2];
    let vat = (total as f64 * 21.0 / 121.0).round();
    let change = paid - total;

    let total = total as f64 / 100.0;
    let vat = vat / 100.0;
    let change = change as f64 / 100.0;
    format!("Total {total:>8.2}\\nVAT   {vat:>8.2}\\nChange{change:>8.2}")
}
`,
    checks: {
      tests: [
        {
          label: "Makes the receipt from the example",
          code: `assert_eq!(
        receipt([450, 285, 500], 2000),
        "Total    12.35\\nVAT       2.14\\nChange    7.65"
    );`,
        },
        {
          label: "Rounds the VAT to the nearest cent",
          code: `let text = receipt([100, 100, 100], 300);
    assert_eq!(text.lines().nth(1), Some("VAT       0.52"));
    let text = receipt([100, 100, 105], 305);
    assert_eq!(text.lines().nth(1), Some("VAT       0.53"));`,
        },
        {
          label: "Works if there is no change",
          code: `let text = receipt([100, 200, 300], 600);
    assert_eq!(text.lines().nth(2), Some("Change    0.00"));`,
        },
        {
          label: "Keeps large amounts lined up",
          code: `assert_eq!(
        receipt([100000, 20000, 1000], 125005),
        "Total  1210.00\\nVAT     210.00\\nChange   40.05"
    );`,
        },
      ],
    },
  },
]
