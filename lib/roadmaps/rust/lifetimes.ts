import type { Item } from "@/lib/roadmaps/types"

export const lifetimes: Item[] = [
  {
    kind: "lesson",
    slug: "a-borrow-has-to-end",
    title: "A borrow has to end",
    steps: [
      {
        text: "`name` stops existing at the inner closing brace. But `winner` still borrows it, and you use it after that. So this doesn't compile.",
        code: `fn main() {
    let winner;
    {
        let name = String::from("Ada");
        winner = &name;
    }
    println!("{winner}");
}`,
        focus: [4, 5, 6, 7],
        seconds: 11,
        fails: true,
      },
      {
        text: "In some languages, `winner` would now point to memory that's already freed: a dangling pointer. Rust finds that before the program runs, so this doesn't compile.",
        code: `fn main() {
    let winner;
    {
        let name = String::from("Ada");
        winner = &name;
    }
    println!("{winner}");
}`,
        focus: [6, 7],
        seconds: 11,
        fails: true,
      },
      {
        text: "The part of the program where a borrow has to be valid is its lifetime. The value has to live at least that long. Here `name` does.",
        code: `fn main() {
    let winner;
    let name = String::from("Ada");
    {
        winner = &name;
    }
    println!("{winner}");
}`,
        focus: [3, 4, 5, 6, 7],
        seconds: 10,
      },
      {
        text: "The lifetime ends where you last use the borrow, not at a brace. So this is fine too: nobody looks at `winner` after `name` is gone.",
        code: `fn main() {
    let winner;
    {
        let name = String::from("Ada");
        winner = &name;
        println!("{winner}");
    }
}`,
        focus: [4, 5, 6, 7],
        seconds: 10,
      },
      {
        text: "Watch out for values without a name. This text has no owner that keeps it, so it's freed at the end of its own line. This doesn't compile.",
        code: `fn main() {
    let winner;
    {
        winner = String::from("Ada").as_str();
        println!("{winner}");
    }
}`,
        focus: [4, 5],
        seconds: 10,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-last-box",
    title: "The last box",
    assignment:
      "This program packs three boxes, and should remember the last one:\n\n```\nPacked box 1\nPacked box 2\nPacked box 3\nLast one: box 3\n```\n\nIt doesn't compile. Find out which value is gone too early, and fix it. You don't need `clone`.",
    starter: `fn main() {
    let mut last = "";
    for number in 1..=3 {
        let label = format!("box {number}");
        println!("Packed {label}");
        last = &label;
    }
    println!("Last one: {last}");
}
`,
    solution: `fn main() {
    let mut last = String::new();
    for number in 1..=3 {
        let label = format!("box {number}");
        println!("Packed {label}");
        last = label;
    }
    println!("Last one: {last}");
}
`,
    checks: {
      output: "Packed box 1\nPacked box 2\nPacked box 3\nLast one: box 3",
    },
  },
  {
    kind: "lesson",
    slug: "naming-a-lifetime",
    title: "Naming a lifetime",
    steps: [
      {
        text: "This returns one of the two texts. But which one does the result borrow from? Rust can't tell from the first line of the function, so this doesn't compile.",
        code: `fn main() {
    println!("{}", longest("tea", "coffee"));
}

fn longest(a: &str, b: &str) -> &str {
    if a.len() >= b.len() { a } else { b }
}`,
        focus: [5],
        seconds: 11,
        fails: true,
      },
      {
        text: "So you give the lifetime a name: `'a`, with one quote. You declare it between angle brackets, like a generic type, and write it behind the `&`.",
        code: `fn main() {
    println!("{}", longest("tea", "coffee"));
}

fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "It says: the result may borrow from `a` or from `b`. So you can only use it as long as both of them exist.",
        code: `fn main() {
    println!("{}", longest("tea", "coffee"));
}

fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "Here `b` is gone before we print. This doesn't compile, even though `coffee` would win. Rust only looks at the signature, not at what the function does.",
        code: `fn main() {
    let a = String::from("coffee");
    let winner;
    {
        let b = String::from("tea");
        winner = longest(&a, &b);
    }
    println!("{winner}");
}

fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}`,
        focus: [5, 6, 7, 8, 11],
        seconds: 12,
        fails: true,
      },
      {
        text: "Now both texts exist when we print. An annotation never makes a value live longer. It only describes how the borrows are connected.",
        code: `fn main() {
    let a = String::from("coffee");
    let winner;
    let b = String::from("tea");
    {
        winner = longest(&a, &b);
    }
    println!("{winner}");
}

fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}`,
        focus: [2, 4, 8, 11],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-best-offer",
    title: "The best offer",
    assignment:
      "Two shops sell the same bike. Write `best`, which returns the cheapest of the two offers. If they cost the same, return the first one.\n\nYou return a borrow of an offer, not a copy. The signature isn't complete yet, so fix that first.",
    starter: `struct Offer {
    shop: String,
    cents: u32,
}

fn main() {
    let first = Offer { shop: String::from("Bike Bros"), cents: 45000 };
    let second = Offer { shop: String::from("Wheels"), cents: 42000 };
    println!("Go to {}", best(&first, &second).shop);
}

fn best(first: &Offer, second: &Offer) -> &Offer {
    todo!()
}
`,
    solution: `struct Offer {
    shop: String,
    cents: u32,
}

fn main() {
    let first = Offer { shop: String::from("Bike Bros"), cents: 45000 };
    let second = Offer { shop: String::from("Wheels"), cents: 42000 };
    println!("Go to {}", best(&first, &second).shop);
}

fn best<'a>(first: &'a Offer, second: &'a Offer) -> &'a Offer {
    if second.cents < first.cents {
        second
    } else {
        first
    }
}
`,
    checks: {
      tests: [
        {
          label: "Returns the cheapest offer",
          code: `let [a, b] = [("A", 450), ("B", 420)].map(|(shop, cents)| Offer { shop: shop.into(), cents });
    assert_eq!(best(&a, &b).shop, "B");
    assert_eq!(best(&b, &a).shop, "B");`,
        },
        {
          label: "Returns the first if they cost the same",
          code: `let [a, b] = [("A", 420), ("B", 420)].map(|(shop, cents)| Offer { shop: shop.into(), cents });
    assert_eq!(best(&a, &b).shop, "A");
    assert_eq!(best(&b, &a).shop, "B");`,
        },
        {
          label: "Returns the offer itself, not a copy",
          code: `let [a, b] = [("A", 450), ("B", 420)].map(|(shop, cents)| Offer { shop: shop.into(), cents });
    assert!(std::ptr::eq(best(&a, &b), &b));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "leaving-it-out",
    title: "Leaving it out",
    steps: [
      {
        text: "You've returned borrows before, without naming a lifetime. With one borrow going in, the result can only come from that one.",
        code: `fn main() {
    println!("{}", first_part("tea, milk"));
}

fn first_part(text: &str) -> &str {
    text.split(", ").next().unwrap_or("")
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "So Rust fills it in for you. This is called lifetime elision. Written out, it looks like this, and it means exactly the same.",
        code: `fn main() {
    println!("{}", first_part("tea, milk"));
}

fn first_part<'a>(text: &'a str) -> &'a str {
    text.split(", ").next().unwrap_or("")
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "With two borrows going in, Rust doesn't guess. This doesn't compile, even though you can see that the result is a part of `text`.",
        code: `fn main() {
    println!("{}", first_part("tea, milk", ", "));
}

fn first_part(text: &str, mark: &str) -> &str {
    text.split(mark).next().unwrap_or("")
}`,
        focus: [5, 6],
        seconds: 10,
        fails: true,
      },
      {
        text: "So tell Rust. The result only borrows from `text`, so only `text` gets the same lifetime. `mark` has nothing to do with it.",
        code: `fn main() {
    println!("{}", first_part("tea, milk", ", "));
}

fn first_part<'a>(text: &'a str, mark: &str) -> &'a str {
    text.split(mark).next().unwrap_or("")
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "That's good for whoever calls it. Here `mark` is already gone when we print, and that's fine. With `'a` on both, this wouldn't be allowed.",
        code: `fn main() {
    let text = String::from("tea, milk");
    let part = {
        let mark = String::from(", ");
        first_part(&text, &mark)
    };
    println!("{part}");
}

fn first_part<'a>(text: &'a str, mark: &str) -> &'a str {
    text.split(mark).next().unwrap_or("")
}`,
        focus: [3, 4, 5, 6, 7],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "between-the-marks",
    title: "Between the marks",
    assignment:
      'Write `between`. It finds the first `open` mark in a text, and returns what stands between it and the first `close` mark after that.\n\n- `between("Call [Ada] or [Linus]", "[", "]")` gives `Some("Ada")`.\n- If one of the marks is missing, return `None`. A `close` that only comes before `open` doesn\'t count.\n- The marks can be the same, or longer than one letter.\n- If there\'s nothing in between, you get `Some("")`.\n\nThe program doesn\'t compile yet. Its signature promises something that isn\'t true. Fix it there, and leave `main` as it is.',
    starter: `fn main() {
    let text = String::from("Call [Ada] or [Linus]");
    let found = {
        let open = String::from("[");
        let close = String::from("]");
        between(&text, &open, &close)
    };
    println!("{found:?}");
}

fn between<'a>(text: &'a str, open: &'a str, close: &'a str) -> Option<&'a str> {
    todo!()
}
`,
    solution: `fn main() {
    let text = String::from("Call [Ada] or [Linus]");
    let found = {
        let open = String::from("[");
        let close = String::from("]");
        between(&text, &open, &close)
    };
    println!("{found:?}");
}

fn between<'a>(text: &'a str, open: &str, close: &str) -> Option<&'a str> {
    let (_, rest) = text.split_once(open)?;
    let (found, _) = rest.split_once(close)?;
    Some(found)
}
`,
    checks: {
      tests: [
        {
          label: "Finds the first part between the marks",
          code: `assert_eq!(between("Call [Ada] or [Linus]", "[", "]"), Some("Ada"));
    assert_eq!(between("a <<b>> c", "<<", ">>"), Some("b"));`,
        },
        {
          label: "Returns None if a mark is missing",
          code: `assert_eq!(between("Call Ada]", "[", "]"), None);
    assert_eq!(between("Call [Ada", "[", "]"), None);
    assert_eq!(between("Call] [Ada", "[", "]"), None);`,
        },
        {
          label: "Skips a closing mark that comes too early",
          code: `assert_eq!(between("1] Call [Ada]", "[", "]"), Some("Ada"));`,
        },
        {
          label: "Works if both marks are the same",
          code: `assert_eq!(between("a *big* day", "*", "*"), Some("big"));`,
        },
        {
          label: "Works with nothing in between",
          code: `assert_eq!(between("f()", "(", ")"), Some(""));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "valid-all-the-time",
    title: "Valid all the time",
    steps: [
      {
        text: "A text between quotes in your code is part of the program itself. So a borrow of it is always valid. That lifetime has its own name: `'static`.",
        code: `fn main() {
    let drink: &'static str = "tea";
    println!("{drink}");
}`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "`drink` returns a borrow, but no borrow goes in. So Rust asks: borrowed from what? This doesn't compile.",
        code: `fn main() {
    println!("{}", drink(9));
}

fn drink(hour: u32) -> &str {
    if hour < 12 { "coffee" } else { "tea" }
}`,
        focus: [5],
        seconds: 9,
        fails: true,
      },
      {
        text: "Both texts are part of the program, so `'static` is the honest answer. Whoever gets the result can keep it as long as they like.",
        code: `fn main() {
    println!("{}", drink(9));
}

fn drink(hour: u32) -> &'static str {
    if hour < 12 { "coffee" } else { "tea" }
}`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "A longer lifetime also fits where a shorter one is enough. `or_water` returns its own text or a borrow of `order`, and needs no annotation.",
        code: `fn main() {
    let order = String::from("juice");
    println!("{} {}", drink(9), or_water(&order));
}

fn drink(hour: u32) -> &'static str {
    if hour < 12 { "coffee" } else { "tea" }
}

fn or_water(order: &str) -> &str {
    if order.is_empty() { "water" } else { order }
}`,
        focus: [10, 11],
        seconds: 11,
      },
      {
        text: "Don't add `'static` just to silence an error. Now `or_water` only accepts texts that are always valid. `order` isn't one, so this doesn't compile.",
        code: `fn main() {
    let order = String::from("juice");
    println!("{} {}", drink(9), or_water(&order));
}

fn drink(hour: u32) -> &'static str {
    if hour < 12 { "coffee" } else { "tea" }
}

fn or_water(order: &'static str) -> &'static str {
    if order.is_empty() { "water" } else { order }
}`,
        focus: [2, 3, 10],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "coffee-labels",
    title: "Coffee labels",
    assignment:
      "A coffee roaster prints labels for bags. Finish two functions. Both have a lifetime that isn't right yet: one is missing, and the other asks for too much.\n\n`bag_size` returns a word for the weight:\n\n- up to 250 grams: `small`\n- up to 1000 grams: `medium`\n- anything above that: `large`\n\n`bag_name` returns what the customer typed, without spaces around it. If nothing is left, it returns `No name`. Don't make a new `String`.\n\n`\"  hi \".trim()` gives a borrow of the text without the spaces around it.",
    starter: `fn main() {
    let typed = String::from("  House blend ");
    println!("{} ({})", bag_name(&typed), bag_size(500));
}

fn bag_size(grams: u32) -> &str {
    todo!()
}

fn bag_name(typed: &'static str) -> &'static str {
    todo!()
}
`,
    solution: `fn main() {
    let typed = String::from("  House blend ");
    println!("{} ({})", bag_name(&typed), bag_size(500));
}

fn bag_size(grams: u32) -> &'static str {
    match grams {
        0..=250 => "small",
        251..=1000 => "medium",
        _ => "large",
    }
}

fn bag_name(typed: &str) -> &str {
    let name = typed.trim();
    if name.is_empty() { "No name" } else { name }
}
`,
    checks: {
      tests: [
        {
          label: "Knows the three sizes",
          code: `assert_eq!([1, 500, 5000].map(bag_size), ["small", "medium", "large"]);`,
        },
        {
          label: "Gets the limits right",
          code: `assert_eq!([250, 251, 1000, 1001].map(bag_size), ["small", "medium", "medium", "large"]);`,
        },
        {
          label: "Removes the spaces around the name",
          code: `assert_eq!(bag_name("  House blend "), "House blend");
    assert_eq!(bag_name("Dark"), "Dark");`,
        },
        {
          label: "Has a text for a missing name",
          code: `assert_eq!(bag_name(""), "No name");
    assert_eq!(bag_name("   "), "No name");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "structs-that-borrow",
    title: "Structs that borrow",
    steps: [
      {
        text: "So far, your structs owned their texts, as a `String`. This one only borrows. Then Rust wants to know how long that's valid, so this doesn't compile.",
        code: `struct Quote {
    text: &str,
}

fn main() {
    let book = String::from("Call me Ishmael. Some years");
    let quote = Quote { text: &book[..15] };
    println!("{}", quote.text);
}`,
        focus: [1, 2, 3],
        seconds: 11,
        fails: true,
      },
      {
        text: "The struct gets a lifetime, and the field uses it. Read it as: a `Quote` borrows from something, and that something has to outlive it.",
        code: `struct Quote<'a> {
    text: &'a str,
}

fn main() {
    let book = String::from("Call me Ishmael. Some years");
    let quote = Quote { text: &book[..15] };
    println!("{}", quote.text);
}`,
        focus: [1, 2, 7],
        seconds: 10,
      },
      {
        text: "So the struct behaves like a borrow itself. Here the book is gone, and the quote would point to nothing. This doesn't compile.",
        code: `struct Quote<'a> {
    text: &'a str,
}

fn main() {
    let quote = {
        let book = String::from("Call me Ishmael. Some years");
        Quote { text: &book[..15] }
    };
    println!("{}", quote.text);
}`,
        focus: [6, 7, 8, 9, 10],
        seconds: 10,
        fails: true,
      },
      {
        text: "In a function, elision works here too. `'_` means: there is a borrow in here, and Rust can work out the lifetime by itself.",
        code: `struct Quote<'a> {
    text: &'a str,
}

fn main() {
    let book = String::from("Call me Ishmael. Some years");
    println!("{}", first_quote(&book).text);
}

fn first_quote(book: &str) -> Quote<'_> {
    Quote { text: book.split('.').next().unwrap_or("") }
}`,
        focus: [10, 11],
        seconds: 11,
      },
      {
        text: "When do you use this? For short work on a large text, because nothing is copied. If the struct has to live by itself, give it a `String`.",
        code: `struct Quote<'a> {
    text: &'a str,
}

fn main() {
    let book = String::from("Call me Ishmael. Some years");
    println!("{}", first_quote(&book).text);
}

fn first_quote(book: &str) -> Quote<'_> {
    Quote { text: book.split('.').next().unwrap_or("") }
}`,
        focus: [1, 2, 3],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "read-the-log",
    title: "Read the log",
    assignment:
      "A server writes lines like this to its log:\n\n```\nERROR disk 2: almost full: 98%\n```\n\nWrite `parse_line`, which takes such a line apart, without copying any text.\n\n- `level` is everything before the first space: `ERROR`.\n- `source` comes after that, until the first `: `, so a colon and a space: `disk 2`.\n- `message` is all the rest: `almost full: 98%`.\n- If the space or the `: ` is missing, return `None`.\n\nThe struct doesn't compile yet.",
    starter: `struct LogLine {
    level: &str,
    source: &str,
    message: &str,
}

fn main() {
    let text = String::from("ERROR disk 2: almost full: 98%");
    if let Some(line) = parse_line(&text) {
        println!("{} | {} | {}", line.level, line.source, line.message);
    }
}

fn parse_line(text: &str) -> Option<LogLine> {
    todo!()
}
`,
    solution: `struct LogLine<'a> {
    level: &'a str,
    source: &'a str,
    message: &'a str,
}

fn main() {
    let text = String::from("ERROR disk 2: almost full: 98%");
    if let Some(line) = parse_line(&text) {
        println!("{} | {} | {}", line.level, line.source, line.message);
    }
}

fn parse_line(text: &str) -> Option<LogLine<'_>> {
    let (level, rest) = text.split_once(' ')?;
    let (source, message) = rest.split_once(": ")?;
    Some(LogLine { level, source, message })
}
`,
    checks: {
      tests: [
        {
          label: "Takes a line apart",
          code: `let line = parse_line("INFO web: started").expect("This line is fine");
    assert_eq!([line.level, line.source, line.message], ["INFO", "web", "started"]);`,
        },
        {
          label: "Allows spaces and colons further on",
          code: `let line = parse_line("ERROR disk 2: almost full: 98%").expect("This line is fine");
    assert_eq!([line.level, line.source, line.message], ["ERROR", "disk 2", "almost full: 98%"]);
    let line = parse_line("INFO web:80: ready").expect("This line is fine");
    assert_eq!([line.level, line.source, line.message], ["INFO", "web:80", "ready"]);
    let line = parse_line("WARN: disk 2: full").expect("This line is fine");
    assert_eq!([line.level, line.source, line.message], ["WARN:", "disk 2", "full"]);`,
        },
        {
          label: "Returns None if something is missing",
          code: `assert!(parse_line("started").is_none());
    assert!(parse_line("INFO web started").is_none());
    assert!(parse_line("ERROR: disk full").is_none());
    assert!(parse_line("").is_none());`,
        },
        {
          label: "Borrows from the line itself",
          code: `let text = String::from("INFO web: started");
    let line = parse_line(&text).expect("This line is fine");
    assert_eq!(line.level.as_ptr(), text.as_ptr());
    assert_eq!(line.message.as_ptr(), text[10..].as_ptr());`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "longer-than-the-struct",
    title: "Longer than the struct",
    steps: [
      {
        text: "To write methods, you declare the lifetime behind `impl`, and then use it. `title` has one borrow going in, `&self`, so elision works.",
        code: `struct Page<'a> {
    text: &'a str,
}

impl<'a> Page<'a> {
    fn title(&self) -> &str {
        self.text.lines().next().unwrap_or("")
    }
}

fn main() {
    let text = String::from("Soup\\nBoil water");
    let page = Page { text: &text };
    println!("{}", page.title());
}`,
        focus: [5, 6],
        seconds: 11,
      },
      {
        text: "But that connects the result to `page`, not to `text`. Here `page` is gone when we print the title, so this doesn't compile.",
        code: `struct Page<'a> {
    text: &'a str,
}

impl<'a> Page<'a> {
    fn title(&self) -> &str {
        self.text.lines().next().unwrap_or("")
    }
}

fn main() {
    let text = String::from("Soup\\nBoil water");
    let title = {
        let page = Page { text: &text };
        page.title()
    };
    println!("{title}");
}`,
        focus: [6, 13, 14, 15, 16, 17],
        seconds: 11,
        fails: true,
      },
      {
        text: "The title is really a part of `text`, and that still exists. So say that: with `&'a str`, the result lives as long as the text.",
        code: `struct Page<'a> {
    text: &'a str,
}

impl<'a> Page<'a> {
    fn title(&self) -> &'a str {
        self.text.lines().next().unwrap_or("")
    }
}

fn main() {
    let text = String::from("Soup\\nBoil water");
    let title = {
        let page = Page { text: &text };
        page.title()
    };
    println!("{title}");
}`,
        focus: [2, 6],
        seconds: 10,
      },
      {
        text: "With `&mut self` you notice it sooner. `cut` takes letters off the front. As long as you use `a`, `page` stays mutably borrowed, so this doesn't compile.",
        code: `struct Page<'a> {
    text: &'a str,
}

impl<'a> Page<'a> {
    fn cut(&mut self, letters: usize) -> &str {
        let (part, rest) = self.text.split_at(letters);
        self.text = rest;
        part
    }
}

fn main() {
    let text = String::from("Soup\\nBoil water");
    let mut page = Page { text: &text };
    let a = page.cut(2);
    let b = page.cut(2);
    println!("{a} {b}");
}`,
        focus: [6, 16, 17, 18],
        seconds: 13,
        fails: true,
      },
      {
        text: "`&'a str` solves this too. The parts borrow from the text, so `page` is free again after each call. This prints “So up”.",
        code: `struct Page<'a> {
    text: &'a str,
}

impl<'a> Page<'a> {
    fn cut(&mut self, letters: usize) -> &'a str {
        let (part, rest) = self.text.split_at(letters);
        self.text = rest;
        part
    }
}

fn main() {
    let text = String::from("Soup\\nBoil water");
    let mut page = Page { text: &text };
    let a = page.cut(2);
    let b = page.cut(2);
    println!("{a} {b}");
}`,
        focus: [6, 16, 17, 18],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "word-by-word",
    title: "Word by word",
    assignment:
      "A robot gets commands like `move  north 3`. `Reader` reads them word by word. Write `next_word`, which returns the next word and moves on.\n\n- There can be several spaces between words, and also at the start or the end.\n- After the last word, you get `None`, no matter how often you ask.\n- You can still use the first word after you've asked for the second. That's what `main` does, so look at the signature too.\n\n`text.trim_start()` removes the spaces at the start. `text.find(' ')` gives the place of the first space, in an `Option`.",
    starter: `struct Reader<'a> {
    rest: &'a str,
}

impl<'a> Reader<'a> {
    fn next_word(&mut self) -> Option<&str> {
        todo!()
    }
}

fn main() {
    let command = String::from("move  north 3");
    let mut reader = Reader { rest: &command };
    let action = reader.next_word();
    let direction = reader.next_word();
    println!("{action:?} {direction:?}");
}
`,
    solution: `struct Reader<'a> {
    rest: &'a str,
}

impl<'a> Reader<'a> {
    fn next_word(&mut self) -> Option<&'a str> {
        let text = self.rest.trim_start();
        if text.is_empty() {
            return None;
        }
        let end = text.find(' ').unwrap_or(text.len());
        let (word, rest) = text.split_at(end);
        self.rest = rest;
        Some(word)
    }
}

fn main() {
    let command = String::from("move  north 3");
    let mut reader = Reader { rest: &command };
    let action = reader.next_word();
    let direction = reader.next_word();
    println!("{action:?} {direction:?}");
}
`,
    checks: {
      tests: [
        {
          label: "Reads all the words",
          code: `let mut reader = Reader { rest: "move north 3" };
    let words = [reader.next_word(), reader.next_word(), reader.next_word()];
    assert_eq!(words, [Some("move"), Some("north"), Some("3")]);`,
        },
        {
          label: "Skips extra spaces",
          code: `let mut reader = Reader { rest: "  stop   now  " };
    let words = [reader.next_word(), reader.next_word(), reader.next_word()];
    assert_eq!(words, [Some("stop"), Some("now"), None]);`,
        },
        {
          label: "Keeps saying None at the end",
          code: `let mut reader = Reader { rest: "go" };
    let words = [reader.next_word(), reader.next_word(), reader.next_word()];
    assert_eq!(words, [Some("go"), None, None]);
    assert_eq!(Reader { rest: "" }.next_word(), None);`,
        },
        {
          label: "Lets a word live longer than the reader",
          code: `let command = String::from("move north");
    let word = {
        let mut reader = Reader { rest: &command };
        reader.next_word()
    };
    assert_eq!(word, Some("move"));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "iterators-that-borrow",
    title: "Iterators that borrow",
    steps: [
      {
        text: "This iterator gives you the folders in a path, one by one. Each is a part of the path. `Item` has no place for elision, so this doesn't compile.",
        code: `struct Folders<'a> {
    rest: &'a str,
}

impl<'a> Iterator for Folders<'a> {
    type Item = &str;

    fn next(&mut self) -> Option<&str> {
        let (folder, rest) = self.rest.split_once('/')?;
        self.rest = rest;
        Some(folder)
    }
}

fn main() {
    let path = String::from("home/ada/photos/");
    for folder in (Folders { rest: &path }) {
        println!("{folder}");
    }
}`,
        focus: [6, 8],
        seconds: 12,
        fails: true,
      },
      {
        text: "With `&'a str` you say where the items come from: from the path, and not from the iterator.",
        code: `struct Folders<'a> {
    rest: &'a str,
}

impl<'a> Iterator for Folders<'a> {
    type Item = &'a str;

    fn next(&mut self) -> Option<&'a str> {
        let (folder, rest) = self.rest.split_once('/')?;
        self.rest = rest;
        Some(folder)
    }
}

fn main() {
    let path = String::from("home/ada/photos/");
    for folder in (Folders { rest: &path }) {
        println!("{folder}");
    }
}`,
        focus: [2, 6, 8],
        seconds: 9,
      },
      {
        text: "So you can keep the items after the iterator is gone. `collect` uses it up, and the list still has three borrows of the path.",
        code: `struct Folders<'a> {
    rest: &'a str,
}

impl<'a> Iterator for Folders<'a> {
    type Item = &'a str;

    fn next(&mut self) -> Option<&'a str> {
        let (folder, rest) = self.rest.split_once('/')?;
        self.rest = rest;
        Some(folder)
    }
}

fn main() {
    let path = String::from("home/ada/photos/");
    let folders: Vec<&str> = Folders { rest: &path }.collect();
    println!("{folders:?}");
}`,
        focus: [17, 18],
        seconds: 10,
      },
      {
        text: "The path itself does have to stay. `drop` frees it, while the list still borrows from it. This doesn't compile.",
        code: `struct Folders<'a> {
    rest: &'a str,
}

impl<'a> Iterator for Folders<'a> {
    type Item = &'a str;

    fn next(&mut self) -> Option<&'a str> {
        let (folder, rest) = self.rest.split_once('/')?;
        self.rest = rest;
        Some(folder)
    }
}

fn main() {
    let path = String::from("home/ada/photos/");
    let folders: Vec<&str> = Folders { rest: &path }.collect();
    drop(path);
    println!("{folders:?}");
}`,
        focus: [17, 18, 19],
        seconds: 9,
        fails: true,
      },
      {
        text: "Often you don't need your own struct. A function can return `impl Iterator` with borrowed items, and there elision works again.",
        code: `fn folders(path: &str) -> impl Iterator<Item = &str> {
    path.split('/').filter(|folder| !folder.is_empty())
}

fn main() {
    let path = String::from("home/ada/photos/");
    let folders: Vec<&str> = folders(&path).collect();
    println!("{folders:?}");
}`,
        focus: [1, 2, 7],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-line-of-csv",
    title: "A line of CSV",
    assignment:
      "Spreadsheets often save a row as CSV: fields with commas in between. If a field has a comma in it, there are quotes around the whole field:\n\n```\nAda,\"Lovelace, Countess\",36\n```\n\nThat's three fields: `Ada`, `Lovelace, Countess` and `36`. Make `Fields` an iterator that gives them one by one, without copying.\n\n- The quotes around a field don't belong to it.\n- Empty fields count: `a,,b,` has four of them, and the last one is empty too.\n- An empty line is one empty field.\n- Every opening quote has a closing one, and after that comes a comma or the end. Quotes only appear around a field.\n\n`rest` is an `Option`, so you can see the difference between one more empty field, `Some(\"\")`, and the end, `None`. With `text.strip_prefix(',')` you get the text without the comma at the start, or `None` if there is no comma.",
    starter: `struct Fields<'a> {
    rest: Option<&'a str>,
}

fn fields(line: &str) -> Fields<'_> {
    Fields { rest: Some(line) }
}

impl<'a> Iterator for Fields<'a> {
    type Item = &'a str;

    fn next(&mut self) -> Option<&'a str> {
        todo!()
    }
}

fn main() {
    let line = String::from("Ada,\\"Lovelace, Countess\\",36");
    for field in fields(&line) {
        println!("[{field}]");
    }
}
`,
    solution: `struct Fields<'a> {
    rest: Option<&'a str>,
}

fn fields(line: &str) -> Fields<'_> {
    Fields { rest: Some(line) }
}

impl<'a> Iterator for Fields<'a> {
    type Item = &'a str;

    fn next(&mut self) -> Option<&'a str> {
        // Takes the rest out, so it's None unless we put something back.
        let text = self.rest.take()?;
        if let Some(quoted) = text.strip_prefix('"') {
            let (field, rest) = quoted.split_once('"')?;
            self.rest = rest.strip_prefix(',');
            return Some(field);
        }
        match text.split_once(',') {
            Some((field, rest)) => {
                self.rest = Some(rest);
                Some(field)
            }
            None => Some(text),
        }
    }
}

fn main() {
    let line = String::from("Ada,\\"Lovelace, Countess\\",36");
    for field in fields(&line) {
        println!("[{field}]");
    }
}
`,
    checks: {
      tests: [
        {
          label: "Splits simple fields",
          code: `assert_eq!(fields("Ada,London,36").collect::<Vec<_>>(), ["Ada", "London", "36"]);
    assert_eq!(fields("Ada").collect::<Vec<_>>(), ["Ada"]);`,
        },
        {
          label: "Keeps commas inside quotes",
          code: `let line = "Ada,\\"Lovelace, Countess\\",36";
    assert_eq!(fields(line).collect::<Vec<_>>(), ["Ada", "Lovelace, Countess", "36"]);`,
        },
        {
          label: "Works with quotes at the start and the end",
          code: `let line = "\\"a,b\\",c,\\"\\",\\"d,e\\"";
    assert_eq!(fields(line).collect::<Vec<_>>(), ["a,b", "c", "", "d,e"]);`,
        },
        {
          label: "Counts empty fields",
          code: `assert_eq!(fields("a,,b,").collect::<Vec<_>>(), ["a", "", "b", ""]);
    assert_eq!(fields("\\"a\\",").collect::<Vec<_>>(), ["a", ""]);
    assert_eq!(fields("").collect::<Vec<_>>(), [""]);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "two-lifetimes",
    title: "Two lifetimes",
    steps: [
      {
        text: "`Search` borrows two things: a text, and a word to look for. With one lifetime for both, this works.",
        code: `struct Search<'a> {
    text: &'a str,
    word: &'a str,
}

impl<'a> Search<'a> {
    fn line(&self) -> Option<&'a str> {
        self.text.lines().find(|l| l.contains(self.word))
    }
}

fn main() {
    let text = String::from("1 egg\\n2 onions");
    let word = String::from("onion");
    let search = Search { text: &text, word: &word };
    println!("{:?}", search.line());
}`,
        focus: [1, 2, 3, 7],
        seconds: 9,
      },
      {
        text: "Now `word` is gone before we print. The line we found is a part of `text`, which still exists. And yet this doesn't compile.",
        code: `struct Search<'a> {
    text: &'a str,
    word: &'a str,
}

impl<'a> Search<'a> {
    fn line(&self) -> Option<&'a str> {
        self.text.lines().find(|l| l.contains(self.word))
    }
}

fn main() {
    let text = String::from("1 egg\\n2 onions");
    let line = {
        let word = String::from("onion");
        Search { text: &text, word: &word }.line()
    };
    println!("{line:?}");
}`,
        focus: [14, 15, 16, 17, 18],
        seconds: 10,
        fails: true,
      },
      {
        text: "`'a` has to be valid for both fields, so it's as short as the shortest one. The result has that same `'a`. That's why this doesn't compile.",
        code: `struct Search<'a> {
    text: &'a str,
    word: &'a str,
}

impl<'a> Search<'a> {
    fn line(&self) -> Option<&'a str> {
        self.text.lines().find(|l| l.contains(self.word))
    }
}

fn main() {
    let text = String::from("1 egg\\n2 onions");
    let line = {
        let word = String::from("onion");
        Search { text: &text, word: &word }.line()
    };
    println!("{line:?}");
}`,
        focus: [1, 2, 3, 7],
        seconds: 11,
        fails: true,
      },
      {
        text: "So give each its own lifetime. The names are up to you: here `'t` for the text and `'w` for the word. The result only depends on the text.",
        code: `struct Search<'t, 'w> {
    text: &'t str,
    word: &'w str,
}

impl<'t, 'w> Search<'t, 'w> {
    fn line(&self) -> Option<&'t str> {
        self.text.lines().find(|l| l.contains(self.word))
    }
}

fn main() {
    let text = String::from("1 egg\\n2 onions");
    let line = {
        let word = String::from("onion");
        Search { text: &text, word: &word }.line()
    };
    println!("{line:?}");
}`,
        focus: [1, 2, 3, 6, 7],
        seconds: 12,
      },
      {
        text: "You need this only if a result has to outlive one of the borrows. So start with one lifetime, and split it when the compiler makes you.",
        code: `struct Search<'t, 'w> {
    text: &'t str,
    word: &'w str,
}

impl<'t, 'w> Search<'t, 'w> {
    fn line(&self) -> Option<&'t str> {
        self.text.lines().find(|l| l.contains(self.word))
    }
}

fn main() {
    let text = String::from("1 egg\\n2 onions");
    let line = {
        let word = String::from("onion");
        Search { text: &text, word: &word }.line()
    };
    println!("{line:?}");
}`,
        focus: [7],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "allergy-check",
    title: "Allergy check",
    assignment:
      "A restaurant wants to warn guests about ingredients. `Checker` has a text from the menu, and a list of ingredients to look for. Write `found`, which returns all the words in the text that are on the list.\n\n- Return the words as they're written in the text, and in that order. If a word is in there twice, return it twice.\n- Capitals don't matter: `Milk` in the text matches `milk` on the list, and the other way around.\n- Words have spaces in between. Ignore commas and other signs around a word, but only whole words count: `nut` doesn't match `nutmeg`.\n\n`main` throws the list away before it prints the result, so the lifetimes need some work too.\n\n`word.trim_matches(|c: char| !c.is_alphanumeric())` removes everything around a word that isn't a letter or a digit. `a.eq_ignore_ascii_case(b)` compares two texts and ignores capitals.",
    starter: `struct Checker<'a> {
    text: &'a str,
    list: &'a [String],
}

impl<'a> Checker<'a> {
    fn found(&self) -> Vec<&'a str> {
        todo!()
    }
}

fn main() {
    let text = String::from("Pancakes with Milk, egg and nutmeg.");
    let found = {
        let list = ["milk", "egg", "nut"].map(String::from);
        Checker { text: &text, list: &list }.found()
    };
    println!("{found:?}");
}
`,
    solution: `struct Checker<'t, 'l> {
    text: &'t str,
    list: &'l [String],
}

impl<'t, 'l> Checker<'t, 'l> {
    fn found(&self) -> Vec<&'t str> {
        self.text
            .split(' ')
            .map(|word| word.trim_matches(|c: char| !c.is_alphanumeric()))
            .filter(|word| self.list.iter().any(|item| item.eq_ignore_ascii_case(word)))
            .collect()
    }
}

fn main() {
    let text = String::from("Pancakes with Milk, egg and nutmeg.");
    let found = {
        let list = ["milk", "egg", "nut"].map(String::from);
        Checker { text: &text, list: &list }.found()
    };
    println!("{found:?}");
}
`,
    checks: {
      tests: [
        {
          label: "Finds words in the order of the text",
          code: `let list = ["egg", "milk"].map(String::from);
    let checker = Checker { text: "flour milk egg milk", list: &list };
    assert_eq!(checker.found(), ["milk", "egg", "milk"]);`,
        },
        {
          label: "Returns words as they're written in the text",
          code: `let list = ["milk", "Egg"].map(String::from);
    let checker = Checker { text: "MILK and egg", list: &list };
    assert_eq!(checker.found(), ["MILK", "egg"]);`,
        },
        {
          label: "Ignores signs around a word",
          code: `let list = ["milk", "egg"].map(String::from);
    let checker = Checker { text: "Soup (milk, egg).", list: &list };
    assert_eq!(checker.found(), ["milk", "egg"]);`,
        },
        {
          label: "Only matches whole words",
          code: `let list = ["nut", "milkshake"].map(String::from);
    let checker = Checker { text: "Nutmeg and milk", list: &list };
    assert!(checker.found().is_empty());`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "fill-in-the-letter",
    title: "Fill in the letter",
    assignment:
      "The last one, and the hardest: a small parser for letters like `Dear {name}, see you {day}!`.\n\nFirst write `parse`, which cuts a template into parts.\n\n- What's between braces is a `Slot`, without spaces around its name. `{ name }` becomes `Slot(\"name\")`.\n- Everything else is `Text`. Don't add parts with an empty text.\n- If a `{` is never closed, return `Problem::Unclosed` with everything from that brace on.\n- A `}` without a `{` before it is just text.\n\nThen write `fill`. It returns the template with a value in every slot. The values are pairs of a name and a value.\n\n- If there's no value for a slot, return `Problem::Unknown` with the name of the slot.\n- If `parse` finds a problem, return that one.\n- A value can have braces in it too. Those are just text.\n\nNothing has a lifetime yet, so that's up to you. A problem borrows from the template only: `main` still uses it when the values are gone.",
    starter: `#[derive(Debug, PartialEq)]
enum Part {
    Text(&str),
    Slot(&str),
}

#[derive(Debug, PartialEq)]
enum Problem {
    Unclosed(&str),
    Unknown(&str),
}

fn parse(template: &str) -> Result<Vec<Part>, Problem> {
    todo!()
}

fn fill(template: &str, values: &[(&str, &str)]) -> Result<String, Problem> {
    todo!()
}

fn main() {
    let template = String::from("Dear {name}, see you {day}!");
    println!("{:?}", parse(&template));

    let result = {
        let name = String::from("Ada");
        fill(&template, &[("name", &name)])
    };
    println!("{result:?}");
}
`,
    solution: `#[derive(Debug, PartialEq)]
enum Part<'a> {
    Text(&'a str),
    Slot(&'a str),
}

#[derive(Debug, PartialEq)]
enum Problem<'a> {
    Unclosed(&'a str),
    Unknown(&'a str),
}

fn parse(template: &str) -> Result<Vec<Part<'_>>, Problem<'_>> {
    let mut parts = Vec::new();
    let mut rest = template;
    while let Some(open) = rest.find('{') {
        let (text, slot) = rest.split_at(open);
        let close = slot.find('}').ok_or(Problem::Unclosed(slot))?;
        if !text.is_empty() {
            parts.push(Part::Text(text));
        }
        parts.push(Part::Slot(slot[1..close].trim()));
        rest = &slot[close + 1..];
    }
    if !rest.is_empty() {
        parts.push(Part::Text(rest));
    }
    Ok(parts)
}

fn fill<'a>(template: &'a str, values: &[(&str, &str)]) -> Result<String, Problem<'a>> {
    let mut letter = String::new();
    for part in parse(template)? {
        match part {
            Part::Text(text) => letter.push_str(text),
            Part::Slot(slot) => {
                let (_, value) = values
                    .iter()
                    .find(|(name, _)| *name == slot)
                    .ok_or(Problem::Unknown(slot))?;
                letter.push_str(value);
            }
        }
    }
    Ok(letter)
}

fn main() {
    let template = String::from("Dear {name}, see you {day}!");
    println!("{:?}", parse(&template));

    let result = {
        let name = String::from("Ada");
        fill(&template, &[("name", &name)])
    };
    println!("{result:?}");
}
`,
    checks: {
      tests: [
        {
          label: "Cuts a template into parts",
          code: `let parts = vec![Part::Text("Dear "), Part::Slot("name"), Part::Text("!")];
    assert_eq!(parse("Dear { name }!"), Ok(parts));
    assert_eq!(parse("{a}{b}"), Ok(vec![Part::Slot("a"), Part::Slot("b")]));
    assert_eq!(parse(""), Ok(vec![]));`,
        },
        {
          label: "Finds a brace that is never closed",
          code: `assert_eq!(parse("Hi {name}, {day"), Err(Problem::Unclosed("{day")));
    assert_eq!(parse("} Hi {"), Err(Problem::Unclosed("{")));`,
        },
        {
          label: "Leaves a single closing brace alone",
          code: `assert_eq!(parse("a } b"), Ok(vec![Part::Text("a } b")]));
    let parts = vec![Part::Text("} "), Part::Slot("a"), Part::Text(" }")];
    assert_eq!(parse("} {a} }"), Ok(parts));`,
        },
        {
          label: "Fills in the values",
          code: `let values = [("name", "Ada"), ("day", "Monday")];
    let letter = fill("{day}: call {name}, {name}!", &values);
    assert_eq!(letter, Ok(String::from("Monday: call Ada, Ada!")));
    assert_eq!(fill("{a}", &[("a", "{b}")]), Ok(String::from("{b}")));`,
        },
        {
          label: "Reports problems while filling in",
          code: `assert_eq!(fill("Hi {name}", &[("day", "Monday")]), Err(Problem::Unknown("name")));
    assert_eq!(fill("Hi {name} {", &[]), Err(Problem::Unclosed("{")));`,
        },
      ],
    },
  },
]
