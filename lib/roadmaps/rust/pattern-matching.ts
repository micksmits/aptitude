import type { Item } from "@/lib/roadmaps/types"

export const patternMatching: Item[] = [
  {
    kind: "lesson",
    slug: "every-case-counts",
    title: "Every case counts",
    steps: [
      {
        text: "You know `match` from the enums. The part before `=>` is a pattern: it describes what a value looks like. A line with a pattern is called an arm.",
        code: `enum Size {
    Small,
    Medium,
}

fn main() {
    println!("{} euros", price(Size::Medium));
}

fn price(size: Size) -> u32 {
    match size {
        Size::Small => 12,
        Size::Medium => 15,
    }
}`,
        focus: [11, 12, 13, 14],
        seconds: 10,
      },
      {
        text: "Now there is a third size. This doesn't compile, because a `match` has to be exhaustive: it needs an arm for every possible value.",
        code: `enum Size {
    Small,
    Medium,
    Large,
}

fn main() {
    println!("{} euros", price(Size::Medium));
}

fn price(size: Size) -> u32 {
    match size {
        Size::Small => 12,
        Size::Medium => 15,
    }
}`,
        focus: [4, 12],
        seconds: 10,
        fails: true,
      },
      {
        text: "That's useful. After you change an enum, the compiler shows you every `match` that needs work. A `switch` in JavaScript would just skip the large one.",
        code: `enum Size {
    Small,
    Medium,
    Large,
}

fn main() {
    println!("{} euros", price(Size::Medium));
}

fn price(size: Size) -> u32 {
    match size {
        Size::Small => 12,
        Size::Medium => 15,
        Size::Large => 20,
    }
}`,
        focus: [15],
        seconds: 11,
      },
      {
        text: "`_` matches everything that is left, like `default`. It's short, but if you add another size later, the compiler won't warn you here.",
        code: `enum Size {
    Small,
    Medium,
    Large,
}

fn main() {
    println!("{} euros", price(Size::Medium));
}

fn price(size: Size) -> u32 {
    match size {
        Size::Small => 12,
        Size::Medium => 15,
        _ => 20,
    }
}`,
        focus: [15],
        seconds: 10,
      },
      {
        text: "The arms are tried from top to bottom, and the first one that fits wins. With `_` in the middle, medium never gets its turn. This prints 20.",
        code: `enum Size {
    Small,
    Medium,
    Large,
}

fn main() {
    println!("{} euros", price(Size::Medium));
}

fn price(size: Size) -> u32 {
    match size {
        Size::Small => 12,
        _ => 20,
        Size::Medium => 15,
    }
}`,
        focus: [14, 15],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "new-on-the-menu",
    title: "New on the menu",
    assignment:
      "A café added `Juice` and `Water` to its menu, and now the program doesn't compile.\n\n- A juice costs 4, and water is free.\n- Both are cold.\n\nThe compiler finds one of the two functions that need work. The other one compiles, but its answer is wrong. Fix both, and change them so that the compiler **does** warn about both the next time.",
    starter: `enum Drink {
    Coffee,
    Tea,
    Juice,
    Water,
}

fn main() {
    println!("Juice: {}", price(Drink::Juice));
    println!("Water is hot: {}", is_hot(Drink::Water));
    println!("Coffee: {}", price(Drink::Coffee));
    println!("Tea is hot: {}", is_hot(Drink::Tea));
}

fn price(drink: Drink) -> u32 {
    match drink {
        Drink::Coffee => 3,
        Drink::Tea => 2,
    }
}

fn is_hot(drink: Drink) -> bool {
    match drink {
        Drink::Coffee => true,
        _ => true,
    }
}
`,
    solution: `enum Drink {
    Coffee,
    Tea,
    Juice,
    Water,
}

fn main() {
    println!("Juice: {}", price(Drink::Juice));
    println!("Water is hot: {}", is_hot(Drink::Water));
    println!("Coffee: {}", price(Drink::Coffee));
    println!("Tea is hot: {}", is_hot(Drink::Tea));
}

fn price(drink: Drink) -> u32 {
    match drink {
        Drink::Coffee => 3,
        Drink::Tea => 2,
        Drink::Juice => 4,
        Drink::Water => 0,
    }
}

fn is_hot(drink: Drink) -> bool {
    match drink {
        Drink::Coffee => true,
        Drink::Tea => true,
        Drink::Juice => false,
        Drink::Water => false,
    }
}
`,
    checks: {
      tests: [
        {
          label: "Knows the new prices",
          code: `assert_eq!(price(Drink::Juice), 4);
    assert_eq!(price(Drink::Water), 0);`,
        },
        {
          label: "Keeps the old prices",
          code: `assert_eq!(price(Drink::Coffee), 3);
    assert_eq!(price(Drink::Tea), 2);`,
        },
        {
          label: "Serves juice and water cold",
          code: `assert!(!is_hot(Drink::Juice), "Juice should be cold");
    assert!(!is_hot(Drink::Water), "Water should be cold");`,
        },
        {
          label: "Serves coffee and tea hot",
          code: `assert!(is_hot(Drink::Coffee), "Coffee should be hot");
    assert!(is_hot(Drink::Tea), "Tea should be hot");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "ranges-and-alternatives",
    title: "Ranges and alternatives",
    steps: [
      {
        text: "You can also match on a number. Nobody can write an arm for every number, so here you do need `_`.",
        code: `fn main() {
    let hour = 12;
    let plan = match hour {
        12 => "lunch",
        _ => "something else",
    };
    println!("{plan}");
}`,
        focus: [4, 5],
        seconds: 8,
      },
      {
        text: "`|` means or. This arm is for 10 and for 15. It's one bar here, not two.",
        code: `fn main() {
    let hour = 12;
    let plan = match hour {
        12 => "lunch",
        10 | 15 => "coffee",
        _ => "something else",
    };
    println!("{plan}");
}`,
        focus: [5],
        seconds: 7,
      },
      {
        text: "`9..=17` is a range: every number from 9 up to and including 17. At 12 it's still lunch, because that arm comes first.",
        code: `fn main() {
    let hour = 12;
    let plan = match hour {
        12 => "lunch",
        10 | 15 => "coffee",
        9..=17 => "work",
        _ => "something else",
    };
    println!("{plan}");
}`,
        focus: [4, 6],
        seconds: 9,
      },
      {
        text: "With the range on top, there is no lunch and no coffee anymore. This prints “work”. So put the most specific patterns first.",
        code: `fn main() {
    let hour = 12;
    let plan = match hour {
        9..=17 => "work",
        12 => "lunch",
        10 | 15 => "coffee",
        _ => "something else",
    };
    println!("{plan}");
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "A range can be open on one side. `..9` is everything below 9, and `18..` is 18 and up. Together these arms cover every number, so `_` can go.",
        code: `fn main() {
    let hour = 12;
    let plan = match hour {
        12 => "lunch",
        10 | 15 => "coffee",
        9..=17 => "work",
        ..9 => "sleep",
        18.. => "dinner",
    };
    println!("{plan}");
}`,
        focus: [6, 7, 8],
        seconds: 11,
      },
      {
        text: "The compiler really checks that. If dinner starts at 19, nothing covers 18, and this doesn't compile. A chain of `if` and `else` can't tell you that.",
        code: `fn main() {
    let hour = 12;
    let plan = match hour {
        12 => "lunch",
        10 | 15 => "coffee",
        9..=17 => "work",
        ..9 => "sleep",
        19.. => "dinner",
    };
    println!("{plan}");
}`,
        focus: [6, 8],
        seconds: 10,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "kinds-of-keys",
    title: "Kinds of keys",
    assignment:
      "Fill in `kind`. It says what kind of key someone pressed, as one of these texts:\n\n- `vowel` for a, e, i, o and u\n- `consonant` for the other letters from a to z\n- `digit` for 0 to 9\n- `space` for a space\n- `other` for everything else\n\nCapital letters count too, so `kind('E')` is `vowel`. Ranges and `|` work with a `char` as well, and you can combine them in one arm.",
    starter: `fn main() {
    for key in ['E', 'x', '7', ' ', '?'] {
        println!("{key} is {}", kind(key));
    }
}

fn kind(key: char) -> String {
    todo!()
}
`,
    solution: `fn main() {
    for key in ['E', 'x', '7', ' ', '?'] {
        println!("{key} is {}", kind(key));
    }
}

fn kind(key: char) -> String {
    let text = match key {
        'a' | 'e' | 'i' | 'o' | 'u' => "vowel",
        'A' | 'E' | 'I' | 'O' | 'U' => "vowel",
        'a'..='z' | 'A'..='Z' => "consonant",
        '0'..='9' => "digit",
        ' ' => "space",
        _ => "other",
    };
    String::from(text)
}
`,
    checks: {
      tests: [
        {
          label: "Recognizes vowels",
          code: `for key in "aeiouAEIOU".chars() {
        assert_eq!(kind(key), "vowel", "for {key:?}");
    }`,
        },
        {
          label: "Recognizes consonants",
          code: `for key in "bcxyzBCXYZ".chars() {
        assert_eq!(kind(key), "consonant", "for {key:?}");
    }`,
        },
        {
          label: "Recognizes digits and spaces",
          code: `assert_eq!(kind('0'), "digit");
    assert_eq!(kind('9'), "digit");
    assert_eq!(kind(' '), "space");`,
        },
        {
          label: "Calls everything else other",
          code: `for key in "?_[é".chars() {
        assert_eq!(kind(key), "other", "for {key:?}");
    }`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "guards-and-names",
    title: "Guards and names",
    steps: [
      {
        text: "A name in a pattern matches everything, just like `_`. But it also keeps the value, so you can use it behind the arrow.",
        code: `fn main() {
    let bottles = 24;
    let text = match bottles {
        0 => String::from("No bottles"),
        n => format!("{n} bottles"),
    };
    println!("{text}");
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "An `if` behind the pattern is a guard. The arm only counts if the guard is true too. 24 can be divided by 6, so this prints “4 full crates”.",
        code: `fn main() {
    let bottles = 24;
    let text = match bottles {
        0 => String::from("No bottles"),
        n if n % 6 == 0 => format!("{} full crates", n / 6),
        n => format!("{n} bottles"),
    };
    println!("{text}");
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "The compiler doesn't work out what a guard means. You and I see that these two guards cover everything, but it doesn't. So this doesn't compile.",
        code: `fn main() {
    let bottles = 24;
    let text = match bottles {
        0 => String::from("No bottles"),
        n if n % 6 == 0 => format!("{} full crates", n / 6),
        n if n % 6 != 0 => format!("{n} bottles"),
    };
    println!("{text}");
}`,
        focus: [5, 6],
        seconds: 11,
        fails: true,
      },
      {
        text: "With `@` you test a value and name it at the same time. This arm is for 1 to 5, and `n` is the number it was.",
        code: `fn main() {
    let bottles = 4;
    let text = match bottles {
        0 => String::from("No bottles"),
        n @ 1..=5 => format!("Only {n} bottles"),
        n if n % 6 == 0 => format!("{} full crates", n / 6),
        n => format!("{n} bottles"),
    };
    println!("{text}");
}`,
        focus: [2, 5],
        seconds: 9,
      },
      {
        text: "Now a trap. This looks like a comparison with `goal`. But a name in a pattern is always a new variable, so it matches everything. With 4 bottles, it prints “Just right”.",
        code: `fn main() {
    let bottles = 4;
    let goal = 30;
    let text = match bottles {
        0 => String::from("No bottles"),
        goal => String::from("Just right"),
        n @ 1..=5 => format!("Only {n} bottles"),
        n if n % 6 == 0 => format!("{} full crates", n / 6),
        n => format!("{n} bottles"),
    };
    println!("{text}");
}`,
        focus: [3, 6],
        seconds: 12,
      },
      {
        text: "To compare with a variable, use a guard. Now it prints “Only 4 bottles” again.",
        code: `fn main() {
    let bottles = 4;
    let goal = 30;
    let text = match bottles {
        0 => String::from("No bottles"),
        n if n == goal => String::from("Just right"),
        n @ 1..=5 => format!("Only {n} bottles"),
        n if n % 6 == 0 => format!("{} full crates", n / 6),
        n => format!("{n} bottles"),
    };
    println!("{text}");
}`,
        focus: [6],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "guess-the-number",
    title: "Guess the number",
    assignment:
      "In this game you guess a secret number, and `hint` helps you. But it calls every guess correct. Find out why, and fix it.\n\nThen add one more answer: `Almost`, for a guess that is wrong, but at most 3 away. So if the secret number is 40:\n\n- 40 gives `Correct`\n- 37 and 43 give `Almost`\n- 36 gives `Higher`\n- 44 gives `Lower`\n\nBoth are a `u32`, so `guess - secret` stops the program if the guess is the smaller one. `guess.abs_diff(secret)` gives the difference whichever is larger.",
    starter: `fn main() {
    for guess in [10, 38, 40, 90] {
        println!("{guess}: {}", hint(guess, 40));
    }
}

fn hint(guess: u32, secret: u32) -> String {
    let text = match guess {
        secret => "Correct",
        n if n < secret => "Higher",
        _ => "Lower",
    };
    String::from(text)
}
`,
    solution: `fn main() {
    for guess in [10, 38, 40, 90] {
        println!("{guess}: {}", hint(guess, 40));
    }
}

fn hint(guess: u32, secret: u32) -> String {
    let text = match guess {
        n if n == secret => "Correct",
        n if n.abs_diff(secret) <= 3 => "Almost",
        n if n < secret => "Higher",
        _ => "Lower",
    };
    String::from(text)
}
`,
    checks: {
      tests: [
        {
          label: "Tells you to go higher or lower",
          code: `assert_eq!(hint(10, 40), "Higher");
    assert_eq!(hint(90, 40), "Lower");`,
        },
        {
          label: "Recognizes the right number",
          code: `assert_eq!(hint(40, 40), "Correct");
    assert_eq!(hint(7, 7), "Correct");`,
        },
        {
          label: "Says when you are close",
          code: `for guess in [37, 39, 41, 43] {
        assert_eq!(hint(guess, 40), "Almost", "for {guess}");
    }`,
        },
        {
          label: "Is not close at 4 away",
          code: `assert_eq!(hint(36, 40), "Higher");
    assert_eq!(hint(44, 40), "Lower");`,
        },
        {
          label: "Works near zero",
          code: `assert_eq!(hint(0, 2), "Almost");
    assert_eq!(hint(2, 0), "Almost");
    assert_eq!(hint(0, 9), "Higher");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "send-a-parcel",
    title: "Send a parcel",
    assignment:
      "Fill in `label` for a post office. It gets a weight in grams, and gives back one of these texts:\n\n- `Nothing to send` for 0 grams.\n- `Letter of 120 g` up to and including 350 grams.\n- `Parcel of 3 kg` up to and including 10,000 grams. Every kilo that you start counts, so 2,001 grams is 3 kg, and 2,000 grams is 2 kg.\n- `Too heavy by 500 g` for anything above that. This one is 10,500 grams.\n\nLetters have one special case: a letter of exactly 20, 50 or 100 grams needs no extra stamps, and becomes `Standard letter of 50 g`.\n\nIf you use `|` behind an `@`, put it between parentheses: `n @ (1 | 2)`. And you can write `10_000` for ten thousand. Rust ignores the `_` in a number.",
    starter: `fn main() {
    for grams in [0, 50, 120, 2_001, 10_500] {
        println!("{}", label(grams));
    }
}

fn label(grams: u32) -> String {
    todo!()
}
`,
    solution: `fn main() {
    for grams in [0, 50, 120, 2_001, 10_500] {
        println!("{}", label(grams));
    }
}

fn label(grams: u32) -> String {
    match grams {
        0 => String::from("Nothing to send"),
        n @ (20 | 50 | 100) => format!("Standard letter of {n} g"),
        n @ 1..=350 => format!("Letter of {n} g"),
        n @ 351..=10_000 => format!("Parcel of {} kg", (n + 999) / 1000),
        n => format!("Too heavy by {} g", n - 10_000),
    }
}
`,
    checks: {
      tests: [
        {
          label: "Labels letters",
          code: `assert_eq!(label(1), "Letter of 1 g");
    assert_eq!(label(120), "Letter of 120 g");
    assert_eq!(label(350), "Letter of 350 g");`,
        },
        {
          label: "Recognizes the standard letters",
          code: `for grams in [20, 50, 100] {
        assert_eq!(label(grams), format!("Standard letter of {grams} g"));
    }`,
        },
        {
          label: "Counts every kilo that you start",
          code: `assert_eq!(label(351), "Parcel of 1 kg");
    assert_eq!(label(2_000), "Parcel of 2 kg");
    assert_eq!(label(2_001), "Parcel of 3 kg");
    assert_eq!(label(10_000), "Parcel of 10 kg");`,
        },
        {
          label: "Says how much is too heavy",
          code: `assert_eq!(label(10_001), "Too heavy by 1 g");
    assert_eq!(label(12_500), "Too heavy by 2500 g");`,
        },
        {
          label: "Works without anything to send",
          code: `assert_eq!(label(0), "Nothing to send");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "patterns-inside-patterns",
    title: "Patterns inside patterns",
    steps: [
      {
        text: "A pattern can take a struct apart. After this line, `x` and `battery` are normal variables. It looks like destructuring in JavaScript, but with the name of the struct.",
        code: `struct Robot {
    x: i32,
    battery: u8,
}

fn main() {
    let robot = Robot { x: 3, battery: 80 };
    let Robot { x, battery } = robot;
    println!("{battery}% at {x}");
}`,
        focus: [8],
        seconds: 11,
      },
      {
        text: "In a `match`, you can put a value behind a field name. The first arm is only for robots with a battery of 0, wherever they are.",
        code: `struct Robot {
    x: i32,
    battery: u8,
}

fn main() {
    let robot = Robot { x: 3, battery: 80 };
    match robot {
        Robot { x, battery: 0 } => println!("Empty at {x}"),
        Robot { x, battery } => println!("{battery}% at {x}"),
    }
}`,
        focus: [9, 10],
        seconds: 10,
      },
      {
        text: "Two dots skip the fields you don't care about. Without them, Rust wants you to name every field.",
        code: `struct Robot {
    x: i32,
    battery: u8,
}

fn main() {
    let robot = Robot { x: 3, battery: 80 };
    match robot {
        Robot { x: 0, .. } => println!("At home"),
        Robot { x, battery: 0 } => println!("Empty at {x}"),
        Robot { x, battery } => println!("{battery}% at {x}"),
    }
}`,
        focus: [9],
        seconds: 8,
      },
      {
        text: "Some robots run on a cable and have no battery, so it becomes an `Option`. A pattern can go inside another pattern, as deep as you want. This arm is for a battery of at most 10.",
        code: `struct Robot {
    x: i32,
    battery: Option<u8>,
}

fn main() {
    let robot = Robot { x: 3, battery: Some(8) };
    match robot {
        Robot { x: 0, .. } => println!("At home"),
        Robot { battery: Some(..=10), .. } => println!("Low"),
        Robot { x, .. } => println!("Fine at {x}"),
    }
}`,
        focus: [3, 7, 10],
        seconds: 13,
      },
      {
        text: "Do you want to look at two values at once? Put them in a tuple, and match on that. Now a robot with a low battery is no problem while `charging` is true.",
        code: `struct Robot {
    x: i32,
    battery: Option<u8>,
}

fn main() {
    let robot = Robot { x: 3, battery: Some(8) };
    let charging = true;
    match (robot, charging) {
        (Robot { x: 0, .. }, _) => println!("At home"),
        (Robot { battery: Some(..=10), .. }, false) => {
            println!("Low")
        }
        (Robot { x, .. }, _) => println!("Fine at {x}"),
    }
}`,
        focus: [8, 9, 10, 11, 14],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "follow-the-command",
    title: "Follow the command",
    assignment:
      "A small boat follows commands. Fill in `follow`, which gives back the boat after one command.\n\n- `Turn(Side::Left)` turns a quarter to the left: from north to west, then to south, then to east, and back to north. `Side::Right` goes the other way around.\n- `Sail(3)` moves 3 places in the direction of the boat. North is `y` plus 3, south is `y` minus 3, east is `x` plus 3, and west is `x` minus 3.\n\nTurning doesn't move the boat, and sailing doesn't turn it. A tuple can save you a `match` inside a `match`.",
    starter: `#[derive(Debug, PartialEq)]
enum Heading {
    North,
    East,
    South,
    West,
}

enum Side {
    Left,
    Right,
}

enum Command {
    Turn(Side),
    Sail(i32),
}

#[derive(Debug, PartialEq)]
struct Boat {
    x: i32,
    y: i32,
    heading: Heading,
}

fn main() {
    let boat = Boat { x: 0, y: 0, heading: Heading::North };
    let boat = follow(boat, Command::Sail(3));
    let boat = follow(boat, Command::Turn(Side::Left));
    let boat = follow(boat, Command::Sail(2));
    println!("{boat:?}");
}

fn follow(boat: Boat, command: Command) -> Boat {
    todo!()
}
`,
    solution: `#[derive(Debug, PartialEq)]
enum Heading {
    North,
    East,
    South,
    West,
}

enum Side {
    Left,
    Right,
}

enum Command {
    Turn(Side),
    Sail(i32),
}

#[derive(Debug, PartialEq)]
struct Boat {
    x: i32,
    y: i32,
    heading: Heading,
}

fn main() {
    let boat = Boat { x: 0, y: 0, heading: Heading::North };
    let boat = follow(boat, Command::Sail(3));
    let boat = follow(boat, Command::Turn(Side::Left));
    let boat = follow(boat, Command::Sail(2));
    println!("{boat:?}");
}

fn follow(boat: Boat, command: Command) -> Boat {
    let Boat { x, y, heading } = boat;
    match command {
        Command::Turn(side) => {
            let heading = match (heading, side) {
                (Heading::North, Side::Left) => Heading::West,
                (Heading::West, Side::Left) => Heading::South,
                (Heading::South, Side::Left) => Heading::East,
                (Heading::East, Side::Left) => Heading::North,
                (Heading::North, Side::Right) => Heading::East,
                (Heading::East, Side::Right) => Heading::South,
                (Heading::South, Side::Right) => Heading::West,
                (Heading::West, Side::Right) => Heading::North,
            };
            Boat { x, y, heading }
        }
        Command::Sail(steps) => {
            let (x, y) = match heading {
                Heading::North => (x, y + steps),
                Heading::South => (x, y - steps),
                Heading::East => (x + steps, y),
                Heading::West => (x - steps, y),
            };
            Boat { x, y, heading }
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Turns left all the way around",
          code: `let mut boat = Boat { x: 1, y: 2, heading: Heading::North };
    for heading in [Heading::West, Heading::South, Heading::East, Heading::North] {
        boat = follow(boat, Command::Turn(Side::Left));
        assert_eq!(boat, Boat { x: 1, y: 2, heading });
    }`,
        },
        {
          label: "Turns right all the way around",
          code: `let mut boat = Boat { x: 1, y: 2, heading: Heading::North };
    for heading in [Heading::East, Heading::South, Heading::West, Heading::North] {
        boat = follow(boat, Command::Turn(Side::Right));
        assert_eq!(boat, Boat { x: 1, y: 2, heading });
    }`,
        },
        {
          label: "Sails north and south",
          code: `let boat = follow(Boat { x: 1, y: 2, heading: Heading::North }, Command::Sail(3));
    assert_eq!(boat, Boat { x: 1, y: 5, heading: Heading::North });
    let boat = follow(Boat { x: 1, y: 2, heading: Heading::South }, Command::Sail(3));
    assert_eq!(boat, Boat { x: 1, y: -1, heading: Heading::South });`,
        },
        {
          label: "Sails east and west",
          code: `let boat = follow(Boat { x: 1, y: 2, heading: Heading::East }, Command::Sail(4));
    assert_eq!(boat, Boat { x: 5, y: 2, heading: Heading::East });
    let boat = follow(Boat { x: 1, y: 2, heading: Heading::West }, Command::Sail(4));
    assert_eq!(boat, Boat { x: -3, y: 2, heading: Heading::West });`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "washing-machine",
    title: "Washing machine",
    assignment:
      "Fill in `next`. It gets the state of a washing machine and something that happens, and gives back the new state. `Running(25)` means that it needs 25 more minutes.\n\n- `Start { minutes: 40 }` starts an `Empty` machine. In every other state, nothing changes.\n- `Wait(15)` takes 15 minutes off a running machine. If there are none left, it's `Done`. You can wait longer than it needs, and in every other state, waiting changes nothing.\n- `Open` empties a machine that is `Done`. In the last 5 minutes there is no more water in it, so then you can also open it, and it's `Empty`. Open it with **more than** 5 minutes to go, and it's `Flooded`. An empty machine stays empty.\n- A `Flooded` machine stays flooded, whatever happens.\n\nThe minutes of a program are never 0. So `Running(0)` should never come out: that is `Done`.",
    starter: `#[derive(Debug, PartialEq)]
enum Washer {
    Empty,
    Running(u32),
    Done,
    Flooded,
}

enum Event {
    Start { minutes: u32 },
    Wait(u32),
    Open,
}

fn main() {
    let washer = Washer::Empty;
    let washer = next(washer, Event::Start { minutes: 40 });
    let washer = next(washer, Event::Wait(15));
    println!("{washer:?}");
}

fn next(washer: Washer, event: Event) -> Washer {
    todo!()
}
`,
    solution: `#[derive(Debug, PartialEq)]
enum Washer {
    Empty,
    Running(u32),
    Done,
    Flooded,
}

enum Event {
    Start { minutes: u32 },
    Wait(u32),
    Open,
}

fn main() {
    let washer = Washer::Empty;
    let washer = next(washer, Event::Start { minutes: 40 });
    let washer = next(washer, Event::Wait(15));
    println!("{washer:?}");
}

fn next(washer: Washer, event: Event) -> Washer {
    match (washer, event) {
        (Washer::Empty, Event::Start { minutes }) => Washer::Running(minutes),
        (Washer::Running(left), Event::Wait(time)) if time < left => {
            Washer::Running(left - time)
        }
        (Washer::Running(_), Event::Wait(_)) => Washer::Done,
        (Washer::Running(6..), Event::Open) => Washer::Flooded,
        (Washer::Running(_) | Washer::Done, Event::Open) => Washer::Empty,
        (washer, _) => washer,
    }
}
`,
    checks: {
      tests: [
        {
          label: "Only starts an empty machine",
          code: `let start = |washer| next(washer, Event::Start { minutes: 40 });
    assert_eq!(start(Washer::Empty), Washer::Running(40));
    assert_eq!(start(Washer::Running(10)), Washer::Running(10));
    assert_eq!(start(Washer::Done), Washer::Done);`,
        },
        {
          label: "Counts down until it's done",
          code: `let wait = |minutes| next(Washer::Running(40), Event::Wait(minutes));
    assert_eq!(wait(15), Washer::Running(25));
    assert_eq!(wait(40), Washer::Done);
    assert_eq!(wait(90), Washer::Done);`,
        },
        {
          label: "Doesn't change by waiting if it isn't running",
          code: `assert_eq!(next(Washer::Empty, Event::Wait(5)), Washer::Empty);
    assert_eq!(next(Washer::Done, Event::Wait(5)), Washer::Done);`,
        },
        {
          label: "Opens safely in the last 5 minutes",
          code: `assert_eq!(next(Washer::Done, Event::Open), Washer::Empty);
    assert_eq!(next(Washer::Empty, Event::Open), Washer::Empty);
    assert_eq!(next(Washer::Running(5), Event::Open), Washer::Empty);
    assert_eq!(next(Washer::Running(6), Event::Open), Washer::Flooded);`,
        },
        {
          label: "Stays flooded",
          code: `for event in [Event::Start { minutes: 40 }, Event::Wait(5), Event::Open] {
        assert_eq!(next(Washer::Flooded, event), Washer::Flooded);
    }`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "matching-a-borrow",
    title: "Matching a borrow",
    steps: [
      {
        text: "`check` only borrows the tank. You can match on a reference with the same patterns. The names in them then borrow too: `name` is a `&String` here, and `age` is a `&u32`.",
        code: `enum Tank {
    Empty,
    Fish { name: String, age: u32 },
}

fn main() {
    let name = String::from("Bo");
    let tank = Tank::Fish { name, age: 3 };
    check(&tank);
}

fn check(tank: &Tank) {
    match tank {
        Tank::Empty => println!("Empty"),
        Tank::Fish { name, age } => println!("{name}: {age}"),
    }
}`,
        focus: [12, 13, 15],
        seconds: 12,
      },
      {
        text: "`match *tank` looks at the tank itself. Then `name` would move out of something you only borrowed, so this doesn't compile.",
        code: `enum Tank {
    Empty,
    Fish { name: String, age: u32 },
}

fn main() {
    let name = String::from("Bo");
    let tank = Tank::Fish { name, age: 3 };
    check(&tank);
}

fn check(tank: &Tank) {
    match *tank {
        Tank::Empty => println!("Empty"),
        Tank::Fish { name, age } => println!("{name}: {age}"),
    }
}`,
        focus: [13, 15],
        seconds: 10,
        fails: true,
      },
      {
        text: "Watch out with numbers in a guard. `age` is a reference, and 4 isn't. You can't compare those two, so this doesn't compile.",
        code: `enum Tank {
    Empty,
    Fish { name: String, age: u32 },
}

fn main() {
    let name = String::from("Bo");
    let tank = Tank::Fish { name, age: 3 };
    check(&tank);
}

fn check(tank: &Tank) {
    match tank {
        Tank::Empty => println!("Empty"),
        Tank::Fish { age, .. } if age > 4 => println!("Old"),
        Tank::Fish { name, age } => println!("{name}: {age}"),
    }
}`,
        focus: [15],
        seconds: 9,
        fails: true,
      },
      {
        text: "A star in front of `age` gets the number behind the reference, and then it works.",
        code: `enum Tank {
    Empty,
    Fish { name: String, age: u32 },
}

fn main() {
    let name = String::from("Bo");
    let tank = Tank::Fish { name, age: 3 };
    check(&tank);
}

fn check(tank: &Tank) {
    match tank {
        Tank::Empty => println!("Empty"),
        Tank::Fish { age, .. } if *age > 4 => println!("Old"),
        Tank::Fish { name, age } => println!("{name}: {age}"),
    }
}`,
        focus: [15],
        seconds: 7,
      },
      {
        text: "With `&mut`, the names become mutable references. So you can change a value while it stays in the tank. This prints “Bo: 4”.",
        code: `enum Tank {
    Empty,
    Fish { name: String, age: u32 },
}

fn main() {
    let name = String::from("Bo");
    let mut tank = Tank::Fish { name, age: 3 };
    check(&mut tank);
}

fn check(tank: &mut Tank) {
    match tank {
        Tank::Empty => println!("Empty"),
        Tank::Fish { age, .. } if *age > 4 => println!("Old"),
        Tank::Fish { name, age } => {
            *age += 1;
            println!("{name}: {age}");
        }
    }
}`,
        focus: [12, 16, 17, 18],
        seconds: 11,
      },
      {
        text: "`*tank = ...` replaces the whole value, even with another variant. At 5 or older, the fish moves out. A number inside the pattern itself needs no star.",
        code: `enum Tank {
    Empty,
    Fish { name: String, age: u32 },
}

fn main() {
    let name = String::from("Bo");
    let mut tank = Tank::Fish { name, age: 3 };
    check(&mut tank);
}

fn check(tank: &mut Tank) {
    match tank {
        Tank::Empty => println!("Empty"),
        Tank::Fish { age: 5.., .. } => *tank = Tank::Empty,
        Tank::Fish { name, age } => {
            *age += 1;
            println!("{name}: {age}");
        }
    }
}`,
        focus: [15],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "water-the-plants",
    title: "Water the plants",
    assignment:
      "Fill in `water`. It changes the pot that you give some water:\n\n- Nothing happens to an `Empty` pot.\n- A `Seed` needs one day less. If it had only 1 day to go, it becomes a `Plant` of the same kind, with a height of 1. The days are never 0.\n- A `Plant` grows 2, but never gets higher than 10. So 9 becomes 10, and 10 stays 10.\n\nWhen a seed becomes a plant, you need its `kind` for the new value, while the old one is still in the pot. A `clone` is fine there.",
    starter: `#[derive(Debug, PartialEq)]
enum Pot {
    Empty,
    Seed { kind: String, days: u32 },
    Plant { kind: String, height: u32 },
}

fn main() {
    let mut pot = Pot::Seed { kind: String::from("basil"), days: 2 };
    for _ in 0..3 {
        water(&mut pot);
        println!("{pot:?}");
    }
}

fn water(pot: &mut Pot) {
    todo!()
}
`,
    solution: `#[derive(Debug, PartialEq)]
enum Pot {
    Empty,
    Seed { kind: String, days: u32 },
    Plant { kind: String, height: u32 },
}

fn main() {
    let mut pot = Pot::Seed { kind: String::from("basil"), days: 2 };
    for _ in 0..3 {
        water(&mut pot);
        println!("{pot:?}");
    }
}

fn water(pot: &mut Pot) {
    match pot {
        Pot::Empty => {}
        Pot::Seed { kind, days: 1 } => {
            *pot = Pot::Plant { kind: kind.clone(), height: 1 };
        }
        Pot::Seed { days, .. } => *days -= 1,
        Pot::Plant { height, .. } if *height >= 9 => *height = 10,
        Pot::Plant { height, .. } => *height += 2,
    }
}
`,
    checks: {
      tests: [
        {
          label: "Brings a seed closer to coming up",
          code: `let mut pot = Pot::Seed { kind: String::from("mint"), days: 4 };
    water(&mut pot);
    assert_eq!(pot, Pot::Seed { kind: String::from("mint"), days: 3 });`,
        },
        {
          label: "Turns a seed into a plant of the same kind",
          code: `let mut pot = Pot::Seed { kind: String::from("mint"), days: 1 };
    water(&mut pot);
    assert_eq!(pot, Pot::Plant { kind: String::from("mint"), height: 1 });`,
        },
        {
          label: "Lets a plant grow",
          code: `let mut pot = Pot::Plant { kind: String::from("basil"), height: 1 };
    water(&mut pot);
    assert_eq!(pot, Pot::Plant { kind: String::from("basil"), height: 3 });`,
        },
        {
          label: "Stops growing at 10",
          code: `for height in [8, 9, 10] {
        let mut pot = Pot::Plant { kind: String::from("basil"), height };
        water(&mut pot);
        assert_eq!(pot, Pot::Plant { kind: String::from("basil"), height: 10 });
    }`,
        },
        {
          label: "Leaves an empty pot empty",
          code: `let mut pot = Pot::Empty;
    water(&mut pot);
    assert_eq!(pot, Pot::Empty);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "when-one-case-matters",
    title: "When one case matters",
    steps: [
      {
        text: "Sometimes only one case is interesting. Then a `match` is a lot of code, with an arm that does nothing.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    match queue.pop() {
        Some(name) => println!("Next: {name}"),
        None => {}
    }
}`,
        focus: [3, 4, 5, 6],
        seconds: 8,
      },
      {
        text: "`if let` does the same. If the pattern fits, the block runs, and `name` exists inside it. You can put an `else` behind it for all other cases.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    if let Some(name) = queue.pop() {
        println!("Next: {name}");
    }
}`,
        focus: [3, 4, 5],
        seconds: 10,
      },
      {
        text: "With `&&` you add a condition, which can use `name` already. The last one is Grace, so this still prints her name.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    if let Some(name) = queue.pop() && name != "Linus" {
        println!("Next: {name}");
    }
}`,
        focus: [3],
        seconds: 9,
      },
      {
        text: "`while let` repeats as long as the pattern fits. `pop` gives `None` when the list is empty, so this prints all three names, from back to front.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    while let Some(name) = queue.pop() {
        println!("Next: {name}");
    }
}`,
        focus: [3, 4, 5],
        seconds: 10,
      },
      {
        text: "`let else` is for when you can't go on without the value. If the pattern doesn't fit, the `else` has to leave, for example with `return`. After it, you can use `name` everywhere.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    let Some(name) = queue.pop() else {
        println!("Nobody is waiting");
        return;
    };
    println!("Next: {name}");
}`,
        focus: [3, 4, 5, 6, 7],
        seconds: 13,
      },
      {
        text: "And if you only want to know whether a pattern fits, `matches!` gives you a `bool`. Two people are left in the queue, so this prints true.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    let Some(name) = queue.pop() else {
        println!("Nobody is waiting");
        return;
    };
    println!("Next: {name}");
    println!("Short queue: {}", matches!(queue.len(), 1..=5));
}`,
        focus: [8],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "read-a-setting",
    title: "Read a setting",
    assignment:
      'A settings file has lines like `color = blue`. Fill in `read`, which gives back the name and the value: `Some(("color", "blue"))`.\n\n- Spaces around the name and the value don\'t belong to them.\n- The value can have an `=` in it. Only the first one counts, so `sum = 1+1=2` has the value `1+1=2`.\n- The value can be empty: `color =` gives `Some(("color", ""))`.\n- A line without `=`, or without a name before it, gives `None`.\n- A line that starts with `#` is a comment, and gives `None`. There can be spaces before the `#`.\n\nThree functions help you: `text.trim()` removes the spaces around a text, `text.starts_with(\'#\')` gives a `bool`, and `text.split_once(\'=\')` splits at the first `=`. That last one gives an `Option` with a tuple in it.',
    starter: `fn main() {
    for line in ["color = blue", "# size = 3", "hello"] {
        println!("{:?}", read(line));
    }
}

fn read(line: &str) -> Option<(&str, &str)> {
    todo!()
}
`,
    solution: `fn main() {
    for line in ["color = blue", "# size = 3", "hello"] {
        println!("{:?}", read(line));
    }
}

fn read(line: &str) -> Option<(&str, &str)> {
    let Some((name, value)) = line.split_once('=') else {
        return None;
    };
    let name = name.trim();
    if name.is_empty() || name.starts_with('#') {
        return None;
    }
    Some((name, value.trim()))
}
`,
    checks: {
      tests: [
        {
          label: "Reads a name and a value",
          code: `assert_eq!(read("color = blue"), Some(("color", "blue")));
    assert_eq!(read("  size=3  "), Some(("size", "3")));`,
        },
        {
          label: "Splits at the first = only",
          code: `assert_eq!(read("sum = 1+1=2"), Some(("sum", "1+1=2")));`,
        },
        {
          label: "Allows an empty value",
          code: `assert_eq!(read("color ="), Some(("color", "")));`,
        },
        {
          label: "Needs an = and a name",
          code: `assert_eq!(read("hello"), None);
    assert_eq!(read(""), None);
    assert_eq!(read("  = blue"), None);`,
        },
        {
          label: "Skips comments",
          code: `assert_eq!(read("# size = 3"), None);
    assert_eq!(read("   #size = 3"), None);
    assert_eq!(read("size = #3"), Some(("size", "#3")));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "patterns-for-lists",
    title: "Patterns for lists",
    steps: [
      {
        text: "There are patterns for lists too. They work on a slice, a borrowed view of a list, and `as_slice` gives you one. `[]` only matches an empty list.",
        code: `fn main() {
    let laps = vec![62, 58, 60];
    match laps.as_slice() {
        [] => println!("No laps"),
        _ => println!("{} laps", laps.len()),
    }
}`,
        focus: [3, 4],
        seconds: 10,
      },
      {
        text: "`[only]` matches a list with exactly one value, and gives it a name. `[a, b]` would be for two.",
        code: `fn main() {
    let laps = vec![62, 58, 60];
    match laps.as_slice() {
        [] => println!("No laps"),
        [only] => println!("One lap: {only}"),
        _ => println!("{} laps", laps.len()),
    }
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "`..` stands for any number of values, also zero. So this arm is for two laps or more. Every length is covered now, and you don't need `_`.",
        code: `fn main() {
    let laps = vec![62, 58, 60];
    match laps.as_slice() {
        [] => println!("No laps"),
        [only] => println!("One lap: {only}"),
        [first, .., last] => println!("{first} to {last}"),
    }
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "The compiler checks the lengths as well. Without `[only]`, nothing covers a list with one value, and this doesn't compile.",
        code: `fn main() {
    let laps = vec![62, 58, 60];
    match laps.as_slice() {
        [] => println!("No laps"),
        [first, .., last] => println!("{first} to {last}"),
    }
}`,
        focus: [4, 5],
        seconds: 9,
        fails: true,
      },
      {
        text: "With `@` you can name the part that `..` skips. `rest` is a slice with everything after the first value: 58 and 60.",
        code: `fn main() {
    let laps = vec![62, 58, 60];
    match laps.as_slice() {
        [] => println!("No laps"),
        [first, rest @ ..] => println!("{first}, {rest:?}"),
    }
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "Together with `while let`, you can work through a list from the front. `left` starts as the whole list, and gets shorter each round. The list itself doesn't change.",
        code: `fn main() {
    let laps = vec![62, 58, 60];
    let mut left = laps.as_slice();
    while let [first, rest @ ..] = left {
        println!("{first}, {rest:?}");
        left = rest;
    }
}`,
        focus: [3, 4, 6],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "who-is-coming",
    title: "Who is coming",
    assignment:
      "Fill in `summary`, which tells you who is coming to a party:\n\n- `Nobody is coming`\n- `Ada is coming`\n- `Ada and Linus are coming`\n- `Ada, Linus and Grace are coming`\n- `Ada, Linus and 2 others are coming`, for four names or more. The number is how many names you don't see.\n\nAn empty text can be in the list too. That is someone who didn't fill in a name. If the **first** name is empty, the answer is `The list is broken`, no matter how long the list is. You don't have to check the other names.",
    starter: `fn main() {
    println!("{}", summary(&["Ada", "Linus"]));
    println!("{}", summary(&["Ada", "Linus", "Grace", "Alan"]));
}

fn summary(names: &[&str]) -> String {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", summary(&["Ada", "Linus"]));
    println!("{}", summary(&["Ada", "Linus", "Grace", "Alan"]));
}

fn summary(names: &[&str]) -> String {
    match names {
        [] => String::from("Nobody is coming"),
        ["", ..] => String::from("The list is broken"),
        [a] => format!("{a} is coming"),
        [a, b] => format!("{a} and {b} are coming"),
        [a, b, c] => format!("{a}, {b} and {c} are coming"),
        [a, b, rest @ ..] => {
            format!("{a}, {b} and {} others are coming", rest.len())
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Works for nobody and for one name",
          code: `assert_eq!(summary(&[]), "Nobody is coming");
    assert_eq!(summary(&["Ada"]), "Ada is coming");`,
        },
        {
          label: "Names two or three people",
          code: `assert_eq!(summary(&["Ada", "Linus"]), "Ada and Linus are coming");
    assert_eq!(
        summary(&["Ada", "Linus", "Grace"]),
        "Ada, Linus and Grace are coming"
    );`,
        },
        {
          label: "Counts the others",
          code: `assert_eq!(
        summary(&["Ada", "Linus", "Grace", "Alan"]),
        "Ada, Linus and 2 others are coming"
    );
    assert_eq!(
        summary(&["A", "B", "C", "D", "E", "F"]),
        "A, B and 4 others are coming"
    );`,
        },
        {
          label: "Notices an empty first name",
          code: `assert_eq!(summary(&[""]), "The list is broken");
    assert_eq!(summary(&["", "Ada"]), "The list is broken");
    assert_eq!(summary(&["", "A", "B", "C"]), "The list is broken");`,
        },
        {
          label: "Allows another name to be empty",
          code: `assert_eq!(summary(&["Ada", ""]), "Ada and  are coming");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "pocket-calculator",
    title: "Pocket calculator",
    assignment:
      "A cheap calculator works from left to right, without any rules about what goes first. So 2 + 3 × 4 is 20: first 2 + 3, and then times 4.\n\nFill in `calculate`. It gets the keys that someone pressed, as a slice of tokens, and gives back `Some` with the answer.\n\nA sum is a number, and then any number of times a sign with a number behind it. So one number alone is fine too. Everything else gives `None`:\n\n- an empty list\n- a sum that starts or ends with a sign\n- two signs or two numbers in a row\n\nThe answer always fits in an `i32`. Try to do it with slice patterns, and without an index.",
    starter: `enum Token {
    Number(i32),
    Plus,
    Minus,
    Times,
}

fn main() {
    let tokens = vec![
        Token::Number(2),
        Token::Plus,
        Token::Number(3),
        Token::Times,
        Token::Number(4),
    ];
    println!("{:?}", calculate(&tokens));
}

fn calculate(tokens: &[Token]) -> Option<i32> {
    todo!()
}
`,
    solution: `enum Token {
    Number(i32),
    Plus,
    Minus,
    Times,
}

fn main() {
    let tokens = vec![
        Token::Number(2),
        Token::Plus,
        Token::Number(3),
        Token::Times,
        Token::Number(4),
    ];
    println!("{:?}", calculate(&tokens));
}

fn calculate(tokens: &[Token]) -> Option<i32> {
    let [Token::Number(first), rest @ ..] = tokens else {
        return None;
    };
    let mut answer = *first;
    let mut left = rest;
    while let [sign, Token::Number(number), rest @ ..] = left {
        match sign {
            Token::Plus => answer += number,
            Token::Minus => answer -= number,
            Token::Times => answer *= number,
            Token::Number(_) => return None,
        }
        left = rest;
    }
    if left.is_empty() { Some(answer) } else { None }
}
`,
    checks: {
      tests: [
        {
          label: "Uses every sign, from left to right",
          code: `use Token::*;
    assert_eq!(calculate(&[Number(2), Plus, Number(3), Times, Number(4)]), Some(20));
    assert_eq!(calculate(&[Number(9), Minus, Number(4), Minus, Number(7)]), Some(-2));`,
        },
        {
          label: "Accepts one number",
          code: `assert_eq!(calculate(&[Token::Number(-5)]), Some(-5));`,
        },
        {
          label: "Refuses an empty list and lonely signs",
          code: `use Token::*;
    assert_eq!(calculate(&[]), None);
    assert_eq!(calculate(&[Plus]), None);
    assert_eq!(calculate(&[Minus, Number(3)]), None);
    assert_eq!(calculate(&[Number(3), Times]), None);`,
        },
        {
          label: "Refuses two signs or numbers in a row",
          code: `use Token::*;
    assert_eq!(calculate(&[Number(1), Plus, Minus, Number(2)]), None);
    assert_eq!(calculate(&[Number(1), Number(2)]), None);
    assert_eq!(calculate(&[Number(1), Number(2), Number(3)]), None);
    assert_eq!(calculate(&[Number(1), Plus, Number(2), Number(3)]), None);`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "text-adventure",
    title: "Text adventure",
    assignment:
      "The last one: a small game that you play by typing. Fill in `play`. It gets the game and one line, changes the game, and returns an answer.\n\n**Taking things**\n- `take lamp` puts `lamp` in the bag, and answers `You take the lamp.` It can be more than one word: `take old map` puts `old map` in the bag.\n- `take` alone answers `Take what?`\n\n**The door**\n- `open door` opens a closed door: `The door opens.` If it's locked, you need a `key` in your bag. With it, the door is open too: `You unlock the door.` Without it: `The door is locked.` And if it's open: `It is already open.`\n- `close door` and `shut door` close an open door: `The door closes.` Otherwise the answer is `It is already closed.`, and nothing changes.\n\n**Walking**\n- `go north` answers `You walk north.` if the door is open, and `The door is in the way.` if it isn't.\n- `go east`, `go south` and `go west` always work: `You walk east.`\n- `go` with anything else, or with nothing, answers `Go where?`\n\n**The rest**\n- An empty line, or one with only spaces: `Say something.`\n- Anything else: `You can't dance here.`, with the first word of the line.\n\nThe first line of the function is there already. It makes a list of the words, without the spaces. `words.join(\" \")` puts words together again, also if `words` is a slice. `game.bag.contains(&String::from(\"key\"))` tells you if the key is in the bag.",
    starter: `#[derive(Debug, PartialEq)]
enum Door {
    Locked,
    Closed,
    Open,
}

struct Game {
    door: Door,
    bag: Vec<String>,
}

fn main() {
    let mut game = Game { door: Door::Locked, bag: vec![] };
    for line in ["open door", "take key", "open door", "go north"] {
        println!("> {line}");
        println!("{}", play(&mut game, line));
    }
}

fn play(game: &mut Game, line: &str) -> String {
    let words: Vec<&str> = line.split_whitespace().collect();
    todo!()
}
`,
    solution: `#[derive(Debug, PartialEq)]
enum Door {
    Locked,
    Closed,
    Open,
}

struct Game {
    door: Door,
    bag: Vec<String>,
}

fn main() {
    let mut game = Game { door: Door::Locked, bag: vec![] };
    for line in ["open door", "take key", "open door", "go north"] {
        println!("> {line}");
        println!("{}", play(&mut game, line));
    }
}

fn play(game: &mut Game, line: &str) -> String {
    let words: Vec<&str> = line.split_whitespace().collect();
    match words.as_slice() {
        [] => String::from("Say something."),
        ["take"] => String::from("Take what?"),
        ["take", thing @ ..] => {
            let thing = thing.join(" ");
            let answer = format!("You take the {thing}.");
            game.bag.push(thing);
            answer
        }
        ["open", "door"] => open(game),
        ["close" | "shut", "door"] => {
            if game.door == Door::Open {
                game.door = Door::Closed;
                String::from("The door closes.")
            } else {
                String::from("It is already closed.")
            }
        }
        ["go", "north"] if game.door != Door::Open => {
            String::from("The door is in the way.")
        }
        ["go", way @ ("north" | "east" | "south" | "west")] => {
            format!("You walk {way}.")
        }
        ["go", ..] => String::from("Go where?"),
        [word, ..] => format!("You can't {word} here."),
    }
}

fn open(game: &mut Game) -> String {
    let has_key = game.bag.contains(&String::from("key"));
    let answer = match (&game.door, has_key) {
        (Door::Open, _) => "It is already open.",
        (Door::Closed, _) => "The door opens.",
        (Door::Locked, true) => "You unlock the door.",
        (Door::Locked, false) => return String::from("The door is locked."),
    };
    game.door = Door::Open;
    String::from(answer)
}
`,
    checks: {
      tests: [
        {
          label: "Puts things in the bag",
          code: `let mut game = Game { door: Door::Locked, bag: vec![] };
    assert_eq!(play(&mut game, "take lamp"), "You take the lamp.");
    assert_eq!(play(&mut game, "take  old map"), "You take the old map.");
    assert_eq!(play(&mut game, "take"), "Take what?");
    assert_eq!(game.bag, ["lamp", "old map"]);`,
        },
        {
          label: "Needs the key for a locked door",
          code: `let bag = vec![String::from("key ring")];
    let mut game = Game { door: Door::Locked, bag };
    assert_eq!(play(&mut game, "open door"), "The door is locked.");
    assert_eq!(game.door, Door::Locked);
    game.bag.push(String::from("key"));
    assert_eq!(play(&mut game, "open door"), "You unlock the door.");
    assert_eq!(game.door, Door::Open);
    assert_eq!(play(&mut game, "open door"), "It is already open.");`,
        },
        {
          label: "Closes and opens the door",
          code: `let mut game = Game { door: Door::Open, bag: vec![] };
    assert_eq!(play(&mut game, "close door"), "The door closes.");
    assert_eq!(game.door, Door::Closed);
    assert_eq!(play(&mut game, "shut door"), "It is already closed.");
    assert_eq!(play(&mut game, "open door"), "The door opens.");
    assert_eq!(play(&mut game, "shut door"), "The door closes.");
    game.door = Door::Locked;
    assert_eq!(play(&mut game, "close door"), "It is already closed.");
    assert_eq!(game.door, Door::Locked);`,
        },
        {
          label: "Only walks where you can go",
          code: `let mut game = Game { door: Door::Closed, bag: vec![] };
    assert_eq!(play(&mut game, "go north"), "The door is in the way.");
    assert_eq!(play(&mut game, "go east"), "You walk east.");
    assert_eq!(play(&mut game, "go south"), "You walk south.");
    assert_eq!(play(&mut game, "go west"), "You walk west.");
    game.door = Door::Open;
    assert_eq!(play(&mut game, "go north"), "You walk north.");
    for line in ["go", "go home", "go north now"] {
        assert_eq!(play(&mut game, line), "Go where?", "for {line:?}");
    }`,
        },
        {
          label: "Has an answer to everything else",
          code: `let mut game = Game { door: Door::Locked, bag: vec![] };
    assert_eq!(play(&mut game, ""), "Say something.");
    assert_eq!(play(&mut game, "   "), "Say something.");
    assert_eq!(play(&mut game, "dance all night"), "You can't dance here.");
    assert_eq!(play(&mut game, "open window"), "You can't open here.");`,
        },
      ],
    },
  },
]
