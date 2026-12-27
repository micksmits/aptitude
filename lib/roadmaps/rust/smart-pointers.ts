import type { Item } from "@/lib/roadmaps/types"

export const smartPointers: Item[] = [
  {
    kind: "lesson",
    slug: "a-value-in-a-box",
    title: "A value in a box",
    steps: [
      {
        text: "A pointer is a value that says where another value is. `Box::new` puts the 5 on the heap, and `price` is the pointer to it. It also owns the 5.",
        code: `fn main() {
    let price = Box::new(5);
    println!("{price}");
}`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "With a star you follow the pointer to the value itself. If the box goes out of scope, the 5 is freed too. That's why it's called a smart pointer.",
        code: `fn main() {
    let price = Box::new(5);
    println!("{}", *price + 1);
}`,
        focus: [3],
        seconds: 11,
      },
      {
        text: "For a number that's not useful. But look at this: a task can have a next task, with another one inside. How big is a `Task`? Rust can't say, so this doesn't compile.",
        code: `struct Task {
    name: String,
    next: Option<Task>,
}

fn main() {
    let task = Task { name: String::from("Cook"), next: None };
    println!("{}", task.name);
}`,
        focus: [1, 2, 3, 4],
        seconds: 13,
        fails: true,
      },
      {
        text: "A box always has the same size: that of one pointer. The next task lives somewhere else, on the heap. So now it works.",
        code: `struct Task {
    name: String,
    next: Option<Box<Task>>,
}

fn main() {
    let task = Task { name: String::from("Cook"), next: None };
    println!("{}", task.name);
}`,
        focus: [3],
        seconds: 10,
      },
      {
        text: "In JavaScript every object is behind a pointer, so you never have to think about this. In Rust, you put a value in a box yourself.",
        code: `struct Task {
    name: String,
    next: Option<Box<Task>>,
}

fn main() {
    let eat = Task { name: String::from("Eat"), next: None };
    let next = Some(Box::new(eat));
    let task = Task { name: String::from("Cook"), next };
    println!("{}", task.name);
}`,
        focus: [7, 8, 9],
        seconds: 10,
      },
      {
        text: "A dot looks through the box by itself, so you just write `next.name`. And where a function wants a `&Task`, you can pass a `&Box<Task>`.",
        code: `struct Task {
    name: String,
    next: Option<Box<Task>>,
}

fn main() {
    let eat = Task { name: String::from("Eat"), next: None };
    let next = Some(Box::new(eat));
    let task = Task { name: String::from("Cook"), next };
    if let Some(next) = &task.next {
        println!("{}, then {}", task.name, next.name);
    }
}`,
        focus: [10, 11],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "count-the-seats",
    title: "Count the seats",
    assignment:
      "A train is a wagon, which may have another wagon behind it, and so on. The struct doesn't compile. Fix it, and change `main` so it fits.\n\nThen write `total_seats`. It counts the seats of a wagon and all the wagons behind it.",
    starter: `struct Wagon {
    seats: u32,
    next: Option<Wagon>,
}

fn main() {
    let last = Wagon { seats: 60, next: None };
    let train = Wagon { seats: 40, next: Some(last) };
    println!("{} seats", total_seats(&train));
}

fn total_seats(wagon: &Wagon) -> u32 {
    todo!()
}
`,
    solution: `struct Wagon {
    seats: u32,
    next: Option<Box<Wagon>>,
}

fn main() {
    let last = Wagon { seats: 60, next: None };
    let train = Wagon { seats: 40, next: Some(Box::new(last)) };
    println!("{} seats", total_seats(&train));
}

fn total_seats(wagon: &Wagon) -> u32 {
    match &wagon.next {
        Some(next) => wagon.seats + total_seats(next),
        None => wagon.seats,
    }
}
`,
    checks: {
      tests: [
        {
          label: "Counts one wagon",
          code: `assert_eq!(total_seats(&Wagon { seats: 80, next: None }), 80);`,
        },
        {
          label: "Counts two wagons",
          code: `let last = Wagon { seats: 60, next: None };
    assert_eq!(total_seats(&Wagon { seats: 40, next: Some(Box::new(last)) }), 100);`,
        },
        {
          label: "Counts a long train",
          code: `let mut train = Wagon { seats: 1, next: None };
    for seats in 2..=100 {
        train = Wagon { seats, next: Some(Box::new(train)) };
    }
    assert_eq!(total_seats(&train), 5050);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-end-of-a-value",
    title: "The end of a value",
    steps: [
      {
        text: "With the trait `Drop`, you decide what happens when a value is freed. Rust calls `drop` for you at the closing brace, after “Working”.",
        code: `struct Door {
    room: &'static str,
}

impl Drop for Door {
    fn drop(&mut self) {
        println!("{} closed", self.room);
    }
}

fn main() {
    let _office = Door { room: "Office" };
    println!("Working");
}`,
        focus: [5, 6, 7, 8, 9, 14],
        seconds: 11,
      },
      {
        text: "This is how a box frees its memory, and how a file closes itself. If there are more values, the last one you made goes first.",
        code: `struct Door {
    room: &'static str,
}

impl Drop for Door {
    fn drop(&mut self) {
        println!("{} closed", self.room);
    }
}

fn main() {
    let _office = Door { room: "Office" };
    let _garage = Door { room: "Garage" };
    println!("Working");
}`,
        focus: [12, 13, 15],
        seconds: 10,
      },
      {
        text: "You can't call that method yourself. Rust would still call it at the end, so it would run twice. This doesn't compile.",
        code: `struct Door {
    room: &'static str,
}

impl Drop for Door {
    fn drop(&mut self) {
        println!("{} closed", self.room);
    }
}

fn main() {
    let office = Door { room: "Office" };
    let _garage = Door { room: "Garage" };
    office.drop();
    println!("Working");
}`,
        focus: [14],
        seconds: 9,
        fails: true,
      },
      {
        text: "The function `drop` can do it. It takes the value, so you can't use it anymore, and frees it right away. Now the office closes before “Working”.",
        code: `struct Door {
    room: &'static str,
}

impl Drop for Door {
    fn drop(&mut self) {
        println!("{} closed", self.room);
    }
}

fn main() {
    let office = Door { room: "Office" };
    let _garage = Door { room: "Garage" };
    drop(office);
    println!("Working");
}`,
        focus: [14, 15],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "lights-out",
    title: "Lights out",
    assignment:
      "The lights in this house should turn themselves off. Make the program print:\n\n```\nKitchen on\nHall on\nKitchen off\nBye\nHall off\n```\n\nImplement `Drop` for `Light`, so a light prints that it's off when it is freed. Then make sure that happens at the right moment for the kitchen.\n\nThat's the only place that prints `off`. Leave the lines in `main` as they are, but you can add one.",
    starter: `struct Light {
    room: &'static str,
}

fn turn_on(room: &'static str) -> Light {
    println!("{room} on");
    Light { room }
}

fn main() {
    let kitchen = turn_on("Kitchen");
    let _hall = turn_on("Hall");
    println!("Bye");
}
`,
    solution: `struct Light {
    room: &'static str,
}

impl Drop for Light {
    fn drop(&mut self) {
        println!("{} off", self.room);
    }
}

fn turn_on(room: &'static str) -> Light {
    println!("{room} on");
    Light { room }
}

fn main() {
    let kitchen = turn_on("Kitchen");
    let _hall = turn_on("Hall");
    drop(kitchen);
    println!("Bye");
}
`,
    checks: {
      output: "Kitchen on\nHall on\nKitchen off\nBye\nHall off",
      tests: [
        {
          label: "Turns a light off when it's freed",
          code: `assert!(std::mem::needs_drop::<Light>(), "Light doesn't implement Drop");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "boxes-in-an-enum",
    title: "Boxes in an enum",
    steps: [
      {
        text: "Some friends wrap a gift many times. An enum with a box describes that well: a gift is a toy, or paper with another gift inside.",
        code: `enum Gift {
    Toy(String),
    Paper(Box<Gift>),
}

fn main() {
    let car = Gift::Toy(String::from("car"));
    let _gift = Gift::Paper(Box::new(car));
}`,
        focus: [1, 2, 3, 4, 8],
        seconds: 10,
      },
      {
        text: "To walk through it, a function calls itself for what's inside. That's recursion. It ends at the toy.",
        code: `enum Gift {
    Toy(String),
    Paper(Box<Gift>),
}

fn main() {
    let car = Gift::Toy(String::from("car"));
    let gift = Gift::Paper(Box::new(car));
    println!("{} layer", layers(&gift));
}

fn layers(gift: &Gift) -> u32 {
    match gift {
        Gift::Toy(_) => 0,
        Gift::Paper(inner) => 1 + layers(inner),
    }
}`,
        focus: [12, 13, 14, 15],
        seconds: 9,
      },
      {
        text: "`inner` is a `&Box<Gift>`, but `layers` wants a `&Gift`. Rust follows the pointer for you. This is called deref coercion, and it's also why a `&String` fits a `&str`.",
        code: `enum Gift {
    Toy(String),
    Paper(Box<Gift>),
}

fn main() {
    let car = Gift::Toy(String::from("car"));
    let gift = Gift::Paper(Box::new(car));
    println!("{} layer", layers(&gift));
}

fn layers(gift: &Gift) -> u32 {
    match gift {
        Gift::Toy(_) => 0,
        Gift::Paper(inner) => 1 + layers(inner),
    }
}`,
        focus: [12, 15],
        seconds: 12,
      },
      {
        text: "`open` owns the gift, so it can take it apart. The star moves the inner gift out of its box, and the box is freed.",
        code: `enum Gift {
    Toy(String),
    Paper(Box<Gift>),
}

fn main() {
    let car = Gift::Toy(String::from("car"));
    let gift = Gift::Paper(Box::new(car));
    println!("It's a {}", open(gift));
}

fn open(gift: Gift) -> String {
    match gift {
        Gift::Toy(name) => name,
        Gift::Paper(inner) => open(*inner),
    }
}`,
        focus: [12, 14, 15],
        seconds: 10,
      },
      {
        text: "With two boxes in one variant, it branches. That makes it a tree. The function now calls itself for both sides.",
        code: `enum Gift {
    Toy(String),
    Bag(Box<Gift>, Box<Gift>),
}

fn main() {
    let car = Gift::Toy(String::from("car"));
    let ball = Gift::Toy(String::from("ball"));
    let gift = Gift::Bag(Box::new(car), Box::new(ball));
    println!("It's a {}", open(gift));
}

fn open(gift: Gift) -> String {
    match gift {
        Gift::Toy(name) => name,
        Gift::Bag(a, b) => format!("{} and {}", open(*a), open(*b)),
    }
}`,
        focus: [3, 9, 16],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-calculation-as-a-tree",
    title: "A calculation as a tree",
    assignment:
      "A calculator stores `2 * (3 + 4)` as a tree: a `Times`, with a 2 on one side, and an `Add` on the other.\n\nWrite two functions.\n\n`solve` returns the answer. For this one, that's 14.\n\n`show` returns the calculation as a text, with spaces around the signs. `*` goes before `+`, so sometimes you need parentheses. Only write them where an `Add` is directly inside a `Times`:\n\n- `2 * (3 + 4)`\n- `2 * 3 + 4`\n- `1 + 2 + 3`\n- `2 * 3 * 4`\n\nThe three small functions at the bottom only make it easier to build a tree.",
    starter: `enum Sum {
    Number(i32),
    Add(Box<Sum>, Box<Sum>),
    Times(Box<Sum>, Box<Sum>),
}

fn solve(sum: &Sum) -> i32 {
    todo!()
}

fn show(sum: &Sum) -> String {
    todo!()
}

fn main() {
    let sum = times(number(2), add(number(3), number(4)));
    println!("{} = {}", show(&sum), solve(&sum));
}

fn number(value: i32) -> Sum {
    Sum::Number(value)
}

fn add(a: Sum, b: Sum) -> Sum {
    Sum::Add(Box::new(a), Box::new(b))
}

fn times(a: Sum, b: Sum) -> Sum {
    Sum::Times(Box::new(a), Box::new(b))
}
`,
    solution: `enum Sum {
    Number(i32),
    Add(Box<Sum>, Box<Sum>),
    Times(Box<Sum>, Box<Sum>),
}

fn solve(sum: &Sum) -> i32 {
    match sum {
        Sum::Number(value) => *value,
        Sum::Add(a, b) => solve(a) + solve(b),
        Sum::Times(a, b) => solve(a) * solve(b),
    }
}

fn show(sum: &Sum) -> String {
    match sum {
        Sum::Number(value) => value.to_string(),
        Sum::Add(a, b) => format!("{} + {}", show(a), show(b)),
        Sum::Times(a, b) => format!("{} * {}", show_factor(a), show_factor(b)),
    }
}

fn show_factor(sum: &Sum) -> String {
    match sum {
        Sum::Add(..) => format!("({})", show(sum)),
        _ => show(sum),
    }
}

fn main() {
    let sum = times(number(2), add(number(3), number(4)));
    println!("{} = {}", show(&sum), solve(&sum));
}

fn number(value: i32) -> Sum {
    Sum::Number(value)
}

fn add(a: Sum, b: Sum) -> Sum {
    Sum::Add(Box::new(a), Box::new(b))
}

fn times(a: Sum, b: Sum) -> Sum {
    Sum::Times(Box::new(a), Box::new(b))
}
`,
    checks: {
      tests: [
        {
          label: "Solves a calculation",
          code: `assert_eq!(solve(&number(7)), 7);
    assert_eq!(solve(&times(number(2), add(number(3), number(4)))), 14);
    assert_eq!(solve(&add(times(number(2), number(3)), number(-4))), 2);`,
        },
        {
          label: "Shows a calculation without parentheses",
          code: `assert_eq!(show(&number(7)), "7");
    assert_eq!(show(&add(times(number(2), number(3)), number(4))), "2 * 3 + 4");
    assert_eq!(show(&add(number(1), add(number(2), number(3)))), "1 + 2 + 3");
    assert_eq!(show(&times(times(number(2), number(3)), number(4))), "2 * 3 * 4");`,
        },
        {
          label: "Adds parentheses on both sides",
          code: `let sum = add(number(1), number(2));
    assert_eq!(show(&times(sum, number(3))), "(1 + 2) * 3");
    let sum = times(add(number(1), number(2)), add(number(3), number(4)));
    assert_eq!(show(&sum), "(1 + 2) * (3 + 4)");`,
        },
        {
          label: "Works for a deeper tree",
          code: `let inner = add(number(1), times(number(2), add(number(3), number(4))));
    let sum = add(number(5), times(inner, number(6)));
    assert_eq!(show(&sum), "5 + (1 + 2 * (3 + 4)) * 6");
    assert_eq!(solve(&sum), 95);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-linked-list",
    title: "A linked list",
    steps: [
      {
        text: "In a linked list, every value points to the next. To add one at the front, it has to own the old first one. You can't move that out of a borrow, so this doesn't compile.",
        code: `struct Node {
    value: i32,
    next: Option<Box<Node>>,
}

fn push(first: &mut Option<Box<Node>>, value: i32) {
    let next = *first;
    *first = Some(Box::new(Node { value, next }));
}

fn main() {
    let mut first = None;
    push(&mut first, 2);
    push(&mut first, 1);
    println!("{}", first.is_some());
}`,
        focus: [6, 7, 8],
        seconds: 13,
        fails: true,
      },
      {
        text: "You know the trick: `take` moves the value out, and leaves `None` behind. In the next line, the new node takes its place.",
        code: `struct Node {
    value: i32,
    next: Option<Box<Node>>,
}

fn push(first: &mut Option<Box<Node>>, value: i32) {
    let next = first.take();
    *first = Some(Box::new(Node { value, next }));
}

fn main() {
    let mut first = None;
    push(&mut first, 2);
    push(&mut first, 1);
    println!("{}", first.is_some());
}`,
        focus: [7, 8],
        seconds: 9,
      },
      {
        text: "To walk through the list, you keep a borrow of where you are. Each round, it moves on to the next node, until there is `None`.",
        code: `struct Node {
    value: i32,
    next: Option<Box<Node>>,
}

fn push(first: &mut Option<Box<Node>>, value: i32) {
    let next = first.take();
    *first = Some(Box::new(Node { value, next }));
}

fn main() {
    let mut first = None;
    push(&mut first, 2);
    push(&mut first, 1);
    let mut current = &first;
    while let Some(node) = current {
        println!("{}", node.value);
        current = &node.next;
    }
}`,
        focus: [15, 16, 17, 18, 19],
        seconds: 11,
      },
      {
        text: "You rarely need a list like this. A `Vec` has all its values next to each other, and is almost always faster. But it's great practice, and trees work the same way.",
        code: `struct Node {
    value: i32,
    next: Option<Box<Node>>,
}

fn push(first: &mut Option<Box<Node>>, value: i32) {
    let next = first.take();
    *first = Some(Box::new(Node { value, next }));
}

fn main() {
    let mut first = None;
    push(&mut first, 2);
    push(&mut first, 1);
    let mut current = &first;
    while let Some(node) = current {
        println!("{}", node.value);
        current = &node.next;
    }
}`,
        focus: [1, 2, 3, 4],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-pile-of-plates",
    title: "A pile of plates",
    assignment:
      "In a pile of plates, every plate stands on the one below it. You can only reach the top one. Write the four methods of `Pile`:\n\n- `push` puts a plate on top.\n- `pop` takes the top plate off, and returns its color. For an empty pile, that's `None`.\n- `peek` returns the color of the top plate, but leaves it there.\n- `flip` turns the whole pile upside down.\n\nLeave the structs as they are, and don't use a `Vec`.\n\n`as_ref()` turns a `&Option<T>` into an `Option<&T>`, which is handy with `map`.",
    starter: `struct Plate {
    color: String,
    below: Option<Box<Plate>>,
}

struct Pile {
    top: Option<Box<Plate>>,
}

impl Pile {
    fn push(&mut self, color: &str) {
        todo!()
    }

    fn pop(&mut self) -> Option<String> {
        todo!()
    }

    fn peek(&self) -> Option<&str> {
        todo!()
    }

    fn flip(&mut self) {
        todo!()
    }
}

fn main() {
    let mut pile = Pile { top: None };
    pile.push("white");
    pile.push("blue");
    pile.flip();
    println!("{:?}", pile.peek());
    println!("{:?} {:?}", pile.pop(), pile.pop());
}
`,
    solution: `struct Plate {
    color: String,
    below: Option<Box<Plate>>,
}

struct Pile {
    top: Option<Box<Plate>>,
}

impl Pile {
    fn push(&mut self, color: &str) {
        let below = self.top.take();
        self.top = Some(Box::new(Plate { color: color.to_string(), below }));
    }

    fn pop(&mut self) -> Option<String> {
        let plate = *self.top.take()?;
        self.top = plate.below;
        Some(plate.color)
    }

    fn peek(&self) -> Option<&str> {
        self.top.as_ref().map(|plate| plate.color.as_str())
    }

    fn flip(&mut self) {
        let mut flipped = Pile { top: None };
        while let Some(color) = self.pop() {
            flipped.push(&color);
        }
        self.top = flipped.top;
    }
}

fn main() {
    let mut pile = Pile { top: None };
    pile.push("white");
    pile.push("blue");
    pile.flip();
    println!("{:?}", pile.peek());
    println!("{:?} {:?}", pile.pop(), pile.pop());
}
`,
    checks: {
      tests: [
        {
          label: "Takes the last plate off first",
          code: `let mut pile = Pile { top: None };
    pile.push("white");
    pile.push("blue");
    assert_eq!(pile.pop().as_deref(), Some("blue"));
    pile.push("red");
    assert_eq!(pile.pop().as_deref(), Some("red"));
    assert_eq!(pile.pop().as_deref(), Some("white"));
    assert_eq!(pile.pop(), None);`,
        },
        {
          label: "Looks at the top without taking it",
          code: `let mut pile = Pile { top: None };
    assert_eq!(pile.peek(), None);
    pile.push("white");
    pile.push("blue");
    assert_eq!([pile.peek(), pile.peek()], [Some("blue"), Some("blue")]);
    pile.pop();
    assert_eq!(pile.peek(), Some("white"));`,
        },
        {
          label: "Flips the pile",
          code: `let mut pile = Pile { top: None };
    for color in ["white", "blue", "red"] {
        pile.push(color);
    }
    pile.flip();
    let colors: Vec<_> = std::iter::from_fn(|| pile.pop()).collect();
    assert_eq!(colors, ["white", "blue", "red"]);`,
        },
        {
          label: "Flips an empty pile",
          code: `let mut pile = Pile { top: None };
    pile.flip();
    assert_eq!(pile.peek(), None);
    pile.push("blue");
    assert_eq!(pile.peek(), Some("blue"));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "more-than-one-owner",
    title: "More than one owner",
    steps: [
      {
        text: "A song is on two playlists. Both want to own it, but the first one already took it. This doesn't compile.",
        code: `fn main() {
    let song = String::from("Yesterday");
    let morning = vec![song];
    let evening = vec![song];
    println!("{} {}", morning[0], evening[0]);
}`,
        focus: [2, 3, 4],
        seconds: 9,
        fails: true,
      },
      {
        text: "`Rc` is a pointer that can have several owners. `Rc::clone` doesn't copy the song: it makes one more pointer to the same text.",
        code: `use std::rc::Rc;

fn main() {
    let song = Rc::new(String::from("Yesterday"));
    let morning = vec![Rc::clone(&song)];
    let evening = vec![Rc::clone(&song)];
    println!("{} {}", morning[0], evening[0]);
}`,
        focus: [1, 4, 5, 6],
        seconds: 10,
      },
      {
        text: "`Rc` stands for reference counted: next to the text, it keeps how many owners there are. Here that's 3, because `song` is one too.",
        code: `use std::rc::Rc;

fn main() {
    let song = Rc::new(String::from("Yesterday"));
    let morning = vec![Rc::clone(&song)];
    let evening = vec![Rc::clone(&song)];
    println!("{} {}", morning[0], evening[0]);
    println!("{} owners", Rc::strong_count(&song));
}`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "When an owner goes away, the count goes down. Now it's 2. At 0, the text itself is freed. No garbage collector needed.",
        code: `use std::rc::Rc;

fn main() {
    let song = Rc::new(String::from("Yesterday"));
    let morning = vec![Rc::clone(&song)];
    let evening = vec![Rc::clone(&song)];
    drop(morning);
    println!("{}", evening[0]);
    println!("{} owners", Rc::strong_count(&song));
}`,
        focus: [7, 9],
        seconds: 10,
      },
      {
        text: "Sharing has a price: you can only look. If one owner could change the text, the others would be surprised. This doesn't compile, even with `mut`.",
        code: `use std::rc::Rc;

fn main() {
    let mut song = Rc::new(String::from("Yesterday"));
    let evening = vec![Rc::clone(&song)];
    song.push('!');
    println!("{}", evening[0]);
}`,
        focus: [4, 6],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "songs-in-common",
    title: "Songs in common",
    assignment:
      "Two friends want to know which songs they both have. Write `in_common`, which returns the songs that are on both playlists.\n\n- Keep the order of `a`.\n- If a song is on `a` twice, return it once.\n- Return the shared songs themselves, so more owners, not copies.\n- There are different songs with the same title, like `Hello`. Those are not in common.\n\n`Rc::ptr_eq(&x, &y)` tells you if two pointers point to the same value.",
    starter: `use std::rc::Rc;

struct Song {
    title: String,
}

fn main() {
    let adele = Rc::new(Song { title: String::from("Hello") });
    let lionel = Rc::new(Song { title: String::from("Hello") });
    let bowie = Rc::new(Song { title: String::from("Heroes") });

    let mine = vec![Rc::clone(&adele), Rc::clone(&bowie)];
    let yours = vec![Rc::clone(&bowie), Rc::clone(&lionel)];
    for song in in_common(&mine, &yours) {
        println!("{}", song.title);
    }
}

fn in_common(a: &[Rc<Song>], b: &[Rc<Song>]) -> Vec<Rc<Song>> {
    todo!()
}
`,
    solution: `use std::rc::Rc;

struct Song {
    title: String,
}

fn main() {
    let adele = Rc::new(Song { title: String::from("Hello") });
    let lionel = Rc::new(Song { title: String::from("Hello") });
    let bowie = Rc::new(Song { title: String::from("Heroes") });

    let mine = vec![Rc::clone(&adele), Rc::clone(&bowie)];
    let yours = vec![Rc::clone(&bowie), Rc::clone(&lionel)];
    for song in in_common(&mine, &yours) {
        println!("{}", song.title);
    }
}

fn in_common(a: &[Rc<Song>], b: &[Rc<Song>]) -> Vec<Rc<Song>> {
    let mut common = Vec::new();
    for song in a {
        if contains(b, song) && !contains(&common, song) {
            common.push(Rc::clone(song));
        }
    }
    common
}

fn contains(songs: &[Rc<Song>], song: &Rc<Song>) -> bool {
    songs.iter().any(|other| Rc::ptr_eq(other, song))
}
`,
    checks: {
      tests: [
        {
          label: "Finds the songs on both lists, in order",
          code: `let [a, b, c, d] = ["A", "B", "C", "D"].map(|t| Rc::new(Song { title: t.into() }));
    let mine = [a.clone(), b.clone(), c.clone()];
    let yours = [c.clone(), d.clone(), a.clone()];
    let titles: Vec<_> = in_common(&mine, &yours).iter().map(|s| s.title.clone()).collect();
    assert_eq!(titles, ["A", "C"]);`,
        },
        {
          label: "Sees different songs with the same title",
          code: `let [a, b] = ["Hello", "Hello"].map(|t| Rc::new(Song { title: t.into() }));
    assert_eq!(in_common(&[a.clone()], &[b.clone()]).len(), 0);
    assert_eq!(in_common(&[a.clone(), b.clone()], &[b, a]).len(), 2);`,
        },
        {
          label: "Returns a song only once",
          code: `let a = Rc::new(Song { title: String::from("Heroes") });
    let mine = [a.clone(), a.clone()];
    assert_eq!(in_common(&mine, &mine).len(), 1);`,
        },
        {
          label: "Shares the songs, and copies nothing",
          code: `let a = Rc::new(Song { title: String::from("Heroes") });
    let mine = [a.clone()];
    let common = in_common(&mine, &mine);
    assert!(Rc::ptr_eq(&common[0], &a));
    assert_eq!(Rc::strong_count(&a), 3, "The number of owners isn't right");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "borrowing-at-runtime",
    title: "Borrowing at runtime",
    steps: [
      {
        text: "`notes` isn't `mut`, but we do change the list in it. A `RefCell` allows that: with `borrow_mut` you ask for a mutable borrow while the program runs.",
        code: `use std::cell::RefCell;

fn main() {
    let notes = RefCell::new(vec!["milk"]);
    notes.borrow_mut().push("eggs");
    println!("{:?}", notes.borrow());
}`,
        focus: [4, 5, 6],
        seconds: 11,
      },
      {
        text: "The rules stay the same: many borrows to look, or one to change. The compiler doesn't check them here. The `RefCell` counts its borrows instead.",
        code: `use std::cell::RefCell;

fn main() {
    let notes = RefCell::new(vec!["milk"]);
    let a = notes.borrow();
    let b = notes.borrow();
    println!("{} {}", a.len(), b.len());
}`,
        focus: [5, 6],
        seconds: 11,
      },
      {
        text: "Someone is looking, so nobody can change it now. `borrow_mut` would stop your program with a panic. `try_borrow_mut` returns an `Err` instead, so this prints false.",
        code: `use std::cell::RefCell;

fn main() {
    let notes = RefCell::new(vec!["milk"]);
    let a = notes.borrow();
    println!("{}", a.len());
    println!("{}", notes.try_borrow_mut().is_ok());
}`,
        focus: [5, 7],
        seconds: 12,
      },
      {
        text: "In a variable, this borrow lasts until it's dropped. The last use doesn't count, unlike with a normal borrow. After `drop`, you get true.",
        code: `use std::cell::RefCell;

fn main() {
    let notes = RefCell::new(vec!["milk"]);
    let a = notes.borrow();
    println!("{}", a.len());
    drop(a);
    println!("{}", notes.try_borrow_mut().is_ok());
}`,
        focus: [5, 7, 8],
        seconds: 11,
      },
      {
        text: "So keep these borrows short. If you use one right away, without a variable, it's already over at the end of the line.",
        code: `use std::cell::RefCell;

fn main() {
    let notes = RefCell::new(vec!["milk"]);
    println!("{}", notes.borrow().len());
    notes.borrow_mut().push("eggs");
    println!("{}", notes.borrow().len());
}`,
        focus: [5, 6, 7],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "move-the-books",
    title: "Move the books",
    assignment:
      "`move_books` takes all the books that start with a letter off one shelf, and puts them at the end of another. That works, until someone picks the same shelf twice. The program compiles, but it crashes.\n\nRun it, and read what it says. Then fix `move_books`. With the same shelf twice, the books just go to the end of that shelf. So for `D`, `Dune, Emma` becomes `Emma, Dune`.\n\nAlso write `gather`. It uses `move_books` to bring all the books with a letter to the shelf at index `target`. It goes through every shelf, from the first to the last, and the target gets its turn too. `target` is always the index of a real shelf.\n\nBooks always keep their order. `drain(..)` takes all the values out of a list, one by one.",
    starter: `use std::cell::RefCell;

type Shelf = RefCell<Vec<String>>;

fn move_books(from: &Shelf, to: &Shelf, letter: char) {
    let mut from = from.borrow_mut();
    let mut to = to.borrow_mut();
    let mut staying = Vec::new();
    for book in from.drain(..) {
        if book.starts_with(letter) {
            to.push(book);
        } else {
            staying.push(book);
        }
    }
    *from = staying;
}

fn gather(shelves: &[Shelf], target: usize, letter: char) {
    todo!()
}

fn main() {
    let shelves = [["Dune", "Emma"], ["Dracula", "Ulysses"]]
        .map(|books| RefCell::new(books.map(String::from).to_vec()));
    move_books(&shelves[0], &shelves[1], 'D');
    println!("{:?} {:?}", shelves[0].borrow(), shelves[1].borrow());
    move_books(&shelves[1], &shelves[1], 'D');
    println!("{:?} {:?}", shelves[0].borrow(), shelves[1].borrow());
    gather(&shelves, 0, 'D');
    println!("{:?} {:?}", shelves[0].borrow(), shelves[1].borrow());
}
`,
    solution: `use std::cell::RefCell;

type Shelf = RefCell<Vec<String>>;

fn move_books(from: &Shelf, to: &Shelf, letter: char) {
    let mut moving = Vec::new();
    let mut staying = Vec::new();
    for book in from.borrow_mut().drain(..) {
        if book.starts_with(letter) {
            moving.push(book);
        } else {
            staying.push(book);
        }
    }
    *from.borrow_mut() = staying;
    to.borrow_mut().extend(moving);
}

fn gather(shelves: &[Shelf], target: usize, letter: char) {
    for shelf in shelves {
        move_books(shelf, &shelves[target], letter);
    }
}

fn main() {
    let shelves = [["Dune", "Emma"], ["Dracula", "Ulysses"]]
        .map(|books| RefCell::new(books.map(String::from).to_vec()));
    move_books(&shelves[0], &shelves[1], 'D');
    println!("{:?} {:?}", shelves[0].borrow(), shelves[1].borrow());
    move_books(&shelves[1], &shelves[1], 'D');
    println!("{:?} {:?}", shelves[0].borrow(), shelves[1].borrow());
    gather(&shelves, 0, 'D');
    println!("{:?} {:?}", shelves[0].borrow(), shelves[1].borrow());
}
`,
    checks: {
      tests: [
        {
          label: "Moves the right books, and keeps the order",
          code: `let shelf = |books: &str| RefCell::new(books.split(' ').map(String::from).collect::<Vec<_>>());
    let (a, b) = (shelf("Dune Emma Dracula"), shelf("Ulysses"));
    move_books(&a, &b, 'D');
    assert_eq!(a.into_inner(), ["Emma"]);
    assert_eq!(b.into_inner(), ["Ulysses", "Dune", "Dracula"]);`,
        },
        {
          label: "Works with the same shelf twice",
          code: `let shelf = |books: &str| RefCell::new(books.split(' ').map(String::from).collect::<Vec<_>>());
    let a = shelf("Dune Emma Dracula Ulysses");
    move_books(&a, &a, 'D');
    assert_eq!(a.into_inner(), ["Emma", "Ulysses", "Dune", "Dracula"]);`,
        },
        {
          label: "Gathers the books of all shelves",
          code: `let shelf = |books: &str| RefCell::new(books.split(' ').map(String::from).collect::<Vec<_>>());
    let shelves = ["Dune Emma", "Dracula Ulysses", "Ivanhoe Dubliners"].map(shelf);
    gather(&shelves, 1, 'D');
    let books = shelves.map(|shelf| shelf.into_inner().join(" "));
    assert_eq!(books, ["Emma", "Ulysses Dracula Dune Dubliners", "Ivanhoe"]);`,
        },
        {
          label: "Changes nothing if no book has that letter",
          code: `let shelf = |books: &str| RefCell::new(books.split(' ').map(String::from).collect::<Vec<_>>());
    let shelves = ["Dune Emma", "Ulysses"].map(shelf);
    gather(&shelves, 0, 'X');
    let books = shelves.map(|shelf| shelf.into_inner().join(" "));
    assert_eq!(books, ["Dune Emma", "Ulysses"]);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "shared-and-changeable",
    title: "Shared and changeable",
    steps: [
      {
        text: "Ada and Bob share a shopping list. With only an `Rc`, they can look at it, but not add anything. This doesn't compile.",
        code: `use std::rc::Rc;

fn main() {
    let ada = Rc::new(vec!["milk"]);
    let bob = Rc::clone(&ada);
    bob.push("eggs");
    println!("{ada:?}");
}`,
        focus: [4, 5, 6],
        seconds: 9,
        fails: true,
      },
      {
        text: "Put a `RefCell` in the `Rc`, and it works. The outside makes sure that they share it, the inside that they can change it. Bob adds eggs, and Ada sees them.",
        code: `use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let ada = Rc::new(RefCell::new(vec!["milk"]));
    let bob = Rc::clone(&ada);
    bob.borrow_mut().push("eggs");
    println!("{:?}", ada.borrow());
}`,
        focus: [5, 6, 7, 8],
        seconds: 12,
      },
      {
        text: "Watch what you clone. This clones the list inside, so Bob gets a separate list. Ada doesn't see the eggs.",
        code: `use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let ada = Rc::new(RefCell::new(vec!["milk"]));
    let mut bob = ada.borrow().clone();
    bob.push("eggs");
    println!("{:?}", ada.borrow());
}`,
        focus: [6, 7, 8],
        seconds: 10,
      },
      {
        text: "You often see this in a struct. `add` only needs `&self`, because the change happens inside the `RefCell`.",
        code: `use std::cell::RefCell;
use std::rc::Rc;

struct Shopper {
    list: Rc<RefCell<Vec<String>>>,
}

impl Shopper {
    fn add(&self, item: &str) {
        self.list.borrow_mut().push(item.to_string());
    }
}

fn main() {
    let list = Rc::new(RefCell::new(Vec::new()));
    let bob = Shopper { list: Rc::clone(&list) };
    bob.add("eggs");
    println!("{:?}", list.borrow());
}`,
        focus: [5, 9, 10, 16, 17],
        seconds: 11,
      },
      {
        text: "In JavaScript, every object works like this. In Rust it's a choice, and you only find mistakes while it runs. So first try it with one owner and normal borrows.",
        code: `use std::cell::RefCell;
use std::rc::Rc;

struct Shopper {
    list: Rc<RefCell<Vec<String>>>,
}

impl Shopper {
    fn add(&self, item: &str) {
        self.list.borrow_mut().push(item.to_string());
    }
}

fn main() {
    let list = Rc::new(RefCell::new(Vec::new()));
    let bob = Shopper { list: Rc::clone(&list) };
    bob.add("eggs");
    println!("{:?}", list.borrow());
}`,
        focus: [5],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-money-jar",
    title: "The money jar",
    assignment:
      "Roommates share a jar with money for groceries. There's one log, with who put in how many cents. If someone takes money out, the amount is negative. Everyone has a pointer to that same log.\n\nWrite the four functions of `Roommate`:\n\n- `new` makes a roommate that shares the log you pass in.\n- `add` puts money in the jar.\n- `take` takes money out, and returns `true`. If there isn't enough in the jar, it returns `false` and writes nothing.\n- `total` returns what this roommate put in, minus what they took out. That can be negative.\n\nWhat's in the jar is the sum of the whole log. The names are all different.",
    starter: `use std::cell::RefCell;
use std::rc::Rc;

type Log = RefCell<Vec<(String, i32)>>;

struct Roommate {
    name: String,
    log: Rc<Log>,
}

impl Roommate {
    fn new(name: &str, log: &Rc<Log>) -> Roommate {
        todo!()
    }

    fn add(&self, cents: i32) {
        todo!()
    }

    fn take(&self, cents: i32) -> bool {
        todo!()
    }

    fn total(&self) -> i32 {
        todo!()
    }
}

fn main() {
    let log = Rc::new(RefCell::new(Vec::new()));
    let ada = Roommate::new("Ada", &log);
    let bob = Roommate::new("Bob", &log);
    ada.add(2000);
    println!("{} {}", bob.take(1500), bob.take(1500));
    println!("Ada {}, Bob {}", ada.total(), bob.total());
    println!("{:?}", log.borrow());
}
`,
    solution: `use std::cell::RefCell;
use std::rc::Rc;

type Log = RefCell<Vec<(String, i32)>>;

struct Roommate {
    name: String,
    log: Rc<Log>,
}

impl Roommate {
    fn new(name: &str, log: &Rc<Log>) -> Roommate {
        Roommate { name: name.to_string(), log: Rc::clone(log) }
    }

    fn add(&self, cents: i32) {
        self.log.borrow_mut().push((self.name.clone(), cents));
    }

    fn take(&self, cents: i32) -> bool {
        let in_jar: i32 = self.log.borrow().iter().map(|(_, cents)| cents).sum();
        if in_jar < cents {
            return false;
        }
        self.add(-cents);
        true
    }

    fn total(&self) -> i32 {
        self.log
            .borrow()
            .iter()
            .filter(|(name, _)| *name == self.name)
            .map(|(_, cents)| cents)
            .sum()
    }
}

fn main() {
    let log = Rc::new(RefCell::new(Vec::new()));
    let ada = Roommate::new("Ada", &log);
    let bob = Roommate::new("Bob", &log);
    ada.add(2000);
    println!("{} {}", bob.take(1500), bob.take(1500));
    println!("Ada {}, Bob {}", ada.total(), bob.total());
    println!("{:?}", log.borrow());
}
`,
    checks: {
      tests: [
        {
          label: "Shares one log",
          code: `let log = Rc::new(RefCell::new(Vec::new()));
    let ada = Roommate::new("Ada", &log);
    let bob = Roommate::new("Bob", &log);
    ada.add(500);
    bob.add(300);
    let expected = [(String::from("Ada"), 500), (String::from("Bob"), 300)];
    assert_eq!(*log.borrow(), expected);
    assert_eq!(Rc::strong_count(&log), 3);`,
        },
        {
          label: "Takes money that someone else put in",
          code: `let log = Rc::new(RefCell::new(Vec::new()));
    let ada = Roommate::new("Ada", &log);
    let bob = Roommate::new("Bob", &log);
    ada.add(500);
    assert!(bob.take(500));
    assert_eq!(log.borrow().last(), Some(&(String::from("Bob"), -500)));`,
        },
        {
          label: "Never takes more than there is",
          code: `let log = Rc::new(RefCell::new(Vec::new()));
    let ada = Roommate::new("Ada", &log);
    ada.add(500);
    assert_eq!([ada.take(300), ada.take(201), ada.take(200), ada.take(1)], [true, false, true, false]);
    assert_eq!(log.borrow().len(), 3);`,
        },
        {
          label: "Knows the total of each roommate",
          code: `let log = Rc::new(RefCell::new(Vec::new()));
    let [ada, bob, eve] = ["Ada", "Bob", "Eve"].map(|name| Roommate::new(name, &log));
    ada.add(500);
    bob.take(200);
    ada.add(100);
    assert_eq!([ada.total(), bob.total(), eve.total()], [600, -200, 0]);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "going-in-circles",
    title: "Going in circles",
    steps: [
      {
        text: "Ada's friend is Bob, and Bob's friend is Ada. So they own each other. Ada has two owners: the variable `ada`, and Bob.",
        code: `use std::cell::RefCell;
use std::rc::Rc;

struct Person {
    friend: RefCell<Option<Rc<Person>>>,
}

fn main() {
    let ada = Rc::new(Person { friend: RefCell::new(None) });
    let bob = Rc::new(Person { friend: RefCell::new(None) });
    *ada.friend.borrow_mut() = Some(Rc::clone(&bob));
    *bob.friend.borrow_mut() = Some(Rc::clone(&ada));
    println!("{}", Rc::strong_count(&ada));
}`,
        focus: [5, 11, 12, 13],
        seconds: 12,
      },
      {
        text: "At the end, both variables go away. But Bob still owns Ada, and Ada still owns Bob. Neither count gets to 0, so nothing is freed: a memory leak.",
        code: `use std::cell::RefCell;
use std::rc::Rc;

struct Person {
    friend: RefCell<Option<Rc<Person>>>,
}

fn main() {
    let ada = Rc::new(Person { friend: RefCell::new(None) });
    let bob = Rc::new(Person { friend: RefCell::new(None) });
    *ada.friend.borrow_mut() = Some(Rc::clone(&bob));
    *bob.friend.borrow_mut() = Some(Rc::clone(&ada));
    println!("{}", Rc::strong_count(&ada));
}`,
        focus: [11, 12, 14],
        seconds: 11,
      },
      {
        text: "`Weak` is a pointer that doesn't own. You make one with `Rc::downgrade`, and it isn't in the count. Now Ada has one owner, and everything is freed.",
        code: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Person {
    friend: RefCell<Weak<Person>>,
}

fn main() {
    let ada = Rc::new(Person { friend: RefCell::new(Weak::new()) });
    let bob = Rc::new(Person { friend: RefCell::new(Weak::new()) });
    *ada.friend.borrow_mut() = Rc::downgrade(&bob);
    *bob.friend.borrow_mut() = Rc::downgrade(&ada);
    println!("{}", Rc::strong_count(&ada));
}`,
        focus: [2, 5, 11, 12, 13],
        seconds: 13,
      },
      {
        text: "But then Ada could be gone already. So before you use a `Weak`, you call `upgrade`. It gives an `Option` with an `Rc`. Here that's `Some`, so it prints true.",
        code: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Person {
    friend: RefCell<Weak<Person>>,
}

fn main() {
    let ada = Rc::new(Person { friend: RefCell::new(Weak::new()) });
    let bob = Rc::new(Person { friend: RefCell::new(Weak::new()) });
    *ada.friend.borrow_mut() = Rc::downgrade(&bob);
    *bob.friend.borrow_mut() = Rc::downgrade(&ada);
    println!("{}", bob.friend.borrow().upgrade().is_some());
}`,
        focus: [13],
        seconds: 11,
      },
      {
        text: "If we drop `ada` first, its value is freed, and `upgrade` gives `None`. A new `Weak::new()` that points nowhere does the same.",
        code: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Person {
    friend: RefCell<Weak<Person>>,
}

fn main() {
    let ada = Rc::new(Person { friend: RefCell::new(Weak::new()) });
    let bob = Rc::new(Person { friend: RefCell::new(Weak::new()) });
    *ada.friend.borrow_mut() = Rc::downgrade(&bob);
    *bob.friend.borrow_mut() = Rc::downgrade(&ada);
    drop(ada);
    println!("{}", bob.friend.borrow().upgrade().is_some());
}`,
        focus: [13, 14],
        seconds: 10,
      },
      {
        text: "You need this in a tree where children know their parent. The parent owns its children with `Rc`, and a child points back with `Weak`.",
        code: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Person {
    parent: RefCell<Weak<Person>>,
    children: RefCell<Vec<Rc<Person>>>,
}

fn main() {
    let ada = Rc::new(Person {
        parent: RefCell::new(Weak::new()),
        children: RefCell::new(Vec::new()),
    });
    println!("{}", ada.parent.borrow().upgrade().is_some());
    println!("{}", ada.children.borrow().len());
}`,
        focus: [5, 6],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "where-am-i",
    title: "Where am I",
    assignment:
      "A folder knows its parent, and which folders are in it. Write two functions.\n\n`add` puts `child` in `parent`. Both sides have to know about it, and the folders may not keep each other alive in a circle. The child never has a parent yet.\n\n`path` returns the names from the top folder down to this one, with slashes in between: `home/ada/photos`. For a folder without a parent, that's just its name.\n\nIf the parent has been freed, the folder has no parent anymore.",
    starter: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Folder {
    name: String,
    parent: RefCell<Weak<Folder>>,
    children: RefCell<Vec<Rc<Folder>>>,
}

fn new_folder(name: &str) -> Rc<Folder> {
    Rc::new(Folder {
        name: name.to_string(),
        parent: RefCell::new(Weak::new()),
        children: RefCell::new(Vec::new()),
    })
}

fn add(parent: &Rc<Folder>, child: &Rc<Folder>) {
    todo!()
}

fn path(folder: &Folder) -> String {
    todo!()
}

fn main() {
    let home = new_folder("home");
    let ada = new_folder("ada");
    let photos = new_folder("photos");
    add(&home, &ada);
    add(&ada, &photos);
    println!("{}", path(&photos));
    println!("{} folder in {}", home.children.borrow().len(), home.name);
}
`,
    solution: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Folder {
    name: String,
    parent: RefCell<Weak<Folder>>,
    children: RefCell<Vec<Rc<Folder>>>,
}

fn new_folder(name: &str) -> Rc<Folder> {
    Rc::new(Folder {
        name: name.to_string(),
        parent: RefCell::new(Weak::new()),
        children: RefCell::new(Vec::new()),
    })
}

fn add(parent: &Rc<Folder>, child: &Rc<Folder>) {
    parent.children.borrow_mut().push(Rc::clone(child));
    *child.parent.borrow_mut() = Rc::downgrade(parent);
}

fn path(folder: &Folder) -> String {
    match folder.parent.borrow().upgrade() {
        Some(parent) => format!("{}/{}", path(&parent), folder.name),
        None => folder.name.clone(),
    }
}

fn main() {
    let home = new_folder("home");
    let ada = new_folder("ada");
    let photos = new_folder("photos");
    add(&home, &ada);
    add(&ada, &photos);
    println!("{}", path(&photos));
    println!("{} folder in {}", home.children.borrow().len(), home.name);
}
`,
    checks: {
      tests: [
        {
          label: "Makes the path from the top down",
          code: `let [home, ada, photos] = ["home", "ada", "photos"].map(new_folder);
    add(&ada, &photos);
    add(&home, &ada);
    assert_eq!(path(&photos), "home/ada/photos");
    assert_eq!(path(&home), "home");`,
        },
        {
          label: "Puts the children in their parent, in order",
          code: `let [home, ada, bob] = ["home", "ada", "bob"].map(new_folder);
    add(&home, &ada);
    add(&home, &bob);
    let names: Vec<_> = home.children.borrow().iter().map(|child| child.name.clone()).collect();
    assert_eq!(names, ["ada", "bob"]);
    assert_eq!(path(&bob), "home/bob");`,
        },
        {
          label: "Forgets a parent that's gone",
          code: `let [home, ada] = ["home", "ada"].map(new_folder);
    add(&home, &ada);
    drop(home);
    assert_eq!(path(&ada), "ada");`,
        },
        {
          label: "Doesn't make a circle of owners",
          code: `let [home, ada] = ["home", "ada"].map(new_folder);
    add(&home, &ada);
    path(&ada);
    assert_eq!((Rc::strong_count(&home), Rc::strong_count(&ada)), (1, 2));`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "a-new-boss",
    title: "A new boss",
    assignment:
      "The last one, and the hardest. In a company, everyone has a team, which can be empty, and a boss, except the one at the top. Write two functions.\n\n`chart` returns someone with everyone below them. Each level gets two more spaces, and every name goes on its own line, also the last one:\n\n```\nAda\n  Bob\n    Cas\n  Dee\n```\n\nThe one you ask for has no spaces, even if they have a boss.\n\n`set_boss` gives someone a new boss, and returns `true`.\n\n- They leave the team of their old boss, if they have one, and come last in the new team.\n- Their own team comes along.\n- Nobody can work for themselves, or for someone below them. Then nothing changes, and you return `false`.\n- If the new boss already is their boss, they just move to the end of the team.\n\nNames aren't unique, so compare people with `Rc::ptr_eq`. `list.retain(|item| ...)` keeps only the items for which the closure says `true`. And be careful how long you borrow from a `RefCell`.",
    starter: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Person {
    name: String,
    boss: RefCell<Weak<Person>>,
    team: RefCell<Vec<Rc<Person>>>,
}

fn hire(name: &str) -> Rc<Person> {
    Rc::new(Person {
        name: name.to_string(),
        boss: RefCell::new(Weak::new()),
        team: RefCell::new(Vec::new()),
    })
}

fn chart(person: &Person) -> String {
    todo!()
}

fn set_boss(person: &Rc<Person>, boss: &Rc<Person>) -> bool {
    todo!()
}

fn main() {
    let [ada, bob, cas, dee] = ["Ada", "Bob", "Cas", "Dee"].map(hire);
    set_boss(&bob, &ada);
    set_boss(&cas, &bob);
    set_boss(&dee, &ada);
    print!("{}", chart(&ada));

    println!("Ada below Cas: {}", set_boss(&ada, &cas));
    println!("Bob below Dee: {}", set_boss(&bob, &dee));
    print!("{}", chart(&ada));
}
`,
    solution: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Person {
    name: String,
    boss: RefCell<Weak<Person>>,
    team: RefCell<Vec<Rc<Person>>>,
}

fn hire(name: &str) -> Rc<Person> {
    Rc::new(Person {
        name: name.to_string(),
        boss: RefCell::new(Weak::new()),
        team: RefCell::new(Vec::new()),
    })
}

fn chart(person: &Person) -> String {
    let mut text = format!("{}\\n", person.name);
    for member in person.team.borrow().iter() {
        for line in chart(member).lines() {
            text.push_str(&format!("  {line}\\n"));
        }
    }
    text
}

fn set_boss(person: &Rc<Person>, boss: &Rc<Person>) -> bool {
    // Walk up from the new boss. If we meet this person, it's a circle.
    let mut above = Some(Rc::clone(boss));
    while let Some(someone) = above {
        if Rc::ptr_eq(&someone, person) {
            return false;
        }
        above = someone.boss.borrow().upgrade();
    }

    let old_boss = person.boss.borrow().upgrade();
    if let Some(old_boss) = old_boss {
        old_boss.team.borrow_mut().retain(|member| !Rc::ptr_eq(member, person));
    }
    boss.team.borrow_mut().push(Rc::clone(person));
    *person.boss.borrow_mut() = Rc::downgrade(boss);
    true
}

fn main() {
    let [ada, bob, cas, dee] = ["Ada", "Bob", "Cas", "Dee"].map(hire);
    set_boss(&bob, &ada);
    set_boss(&cas, &bob);
    set_boss(&dee, &ada);
    print!("{}", chart(&ada));

    println!("Ada below Cas: {}", set_boss(&ada, &cas));
    println!("Bob below Dee: {}", set_boss(&bob, &dee));
    print!("{}", chart(&ada));
}
`,
    checks: {
      tests: [
        {
          label: "Draws the chart",
          code: `let [ada, bob, cas, dee] = ["Ada", "Bob", "Cas", "Dee"].map(hire);
    assert_eq!(chart(&ada), "Ada\\n");
    assert!(set_boss(&bob, &ada) && set_boss(&cas, &bob) && set_boss(&dee, &ada));
    assert_eq!(chart(&ada), "Ada\\n  Bob\\n    Cas\\n  Dee\\n");
    assert_eq!(chart(&bob), "Bob\\n  Cas\\n");`,
        },
        {
          label: "Moves someone with their whole team",
          code: `let [ada, bob, cas, dee] = ["Ada", "Bob", "Cas", "Dee"].map(hire);
    assert!(set_boss(&bob, &ada) && set_boss(&cas, &bob) && set_boss(&dee, &ada));
    assert!(set_boss(&bob, &dee));
    assert_eq!(chart(&ada), "Ada\\n  Dee\\n    Bob\\n      Cas\\n");`,
        },
        {
          label: "Refuses a circle, and changes nothing",
          code: `let [ada, bob, cas] = ["Ada", "Bob", "Cas"].map(hire);
    assert!(set_boss(&bob, &ada) && set_boss(&cas, &bob));
    assert_eq!([set_boss(&ada, &ada), set_boss(&ada, &bob), set_boss(&ada, &cas)], [false; 3]);
    assert_eq!([set_boss(&bob, &bob), set_boss(&bob, &cas)], [false; 2]);
    assert_eq!(chart(&ada), "Ada\\n  Bob\\n    Cas\\n");`,
        },
        {
          label: "Moves someone to the end of the same team",
          code: `let [ada, bob, cas] = ["Ada", "Bob", "Cas"].map(hire);
    assert!(set_boss(&bob, &ada) && set_boss(&cas, &ada) && set_boss(&bob, &ada));
    assert_eq!(chart(&ada), "Ada\\n  Cas\\n  Bob\\n");`,
        },
        {
          label: "Works with people who have the same name",
          code: `let [ada, bob, other, dee] = ["Ada", "Bob", "Bob", "Dee"].map(hire);
    assert!(set_boss(&bob, &ada) && set_boss(&other, &ada) && set_boss(&dee, &other));
    assert!(set_boss(&other, &bob));
    assert_eq!(chart(&ada), "Ada\\n  Bob\\n    Bob\\n      Dee\\n");`,
        },
      ],
    },
  },
]
