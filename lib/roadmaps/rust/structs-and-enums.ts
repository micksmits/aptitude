import type { Item } from "@/lib/roadmaps/types"

export const structsAndEnums: Item[] = [
  {
    kind: "lesson",
    slug: "a-type-of-your-own",
    title: "A type of your own",
    steps: [
      {
        text: "A `struct` puts values that belong together in one type. Each value is a field, with a name and a type. It's like an object type in TypeScript.",
        code: `struct Song {
    title: String,
    seconds: u32,
}

fn main() {
    let song = Song {
        title: String::from("Hey Jude"),
        seconds: 431,
    };
    println!("{}: {} seconds", song.title, song.seconds);
}`,
        focus: [1, 2, 3, 4],
        seconds: 10,
      },
      {
        text: "To make one, you write the name of the struct, and give every field a value. Then you read a field with a dot.",
        code: `struct Song {
    title: String,
    seconds: u32,
}

fn main() {
    let song = Song {
        title: String::from("Hey Jude"),
        seconds: 431,
    };
    println!("{}: {} seconds", song.title, song.seconds);
}`,
        focus: [7, 8, 9, 10, 11],
        seconds: 9,
      },
      {
        text: "You can't leave out a field. There is no `undefined` that you could run into later, so this doesn't compile.",
        code: `struct Song {
    title: String,
    seconds: u32,
}

fn main() {
    let song = Song {
        title: String::from("Hey Jude"),
    };
    println!("{}: {} seconds", song.title, song.seconds);
}`,
        focus: [7, 8, 9],
        seconds: 9,
        fails: true,
      },
      {
        text: "To change a field, the whole variable has to be `mut`. You can't mark only one field, like with `readonly` in TypeScript.",
        code: `struct Song {
    title: String,
    seconds: u32,
}

fn main() {
    let mut song = Song {
        title: String::from("Hey Jude"),
        seconds: 431,
    };
    song.seconds = 240;
    println!("{}: {} seconds", song.title, song.seconds);
}`,
        focus: [7, 11],
        seconds: 9,
      },
      {
        text: "The struct owns its fields, and it moves as one value. A function that only looks at it borrows it, as you know from the last topic.",
        code: `struct Song {
    title: String,
    seconds: u32,
}

fn main() {
    let song = Song {
        title: String::from("Hey Jude"),
        seconds: 431,
    };
    println!("{} {}", song.title, is_long(&song));
}

fn is_long(song: &Song) -> bool {
    song.seconds > 300
}`,
        focus: [11, 14, 15],
        seconds: 10,
      },
      {
        text: "A function can also make one. If a variable has the same name as the field, you write it only once, just like in JavaScript.",
        code: `struct Song {
    title: String,
    seconds: u32,
}

fn main() {
    let song = record("Hey Jude", 431);
    println!("{} {}", song.title, is_long(&song));
}

fn record(title: &str, seconds: u32) -> Song {
    let title = title.to_string();
    Song { title, seconds }
}

fn is_long(song: &Song) -> bool {
    song.seconds > 300
}`,
        focus: [7, 11, 12, 13],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "bookmark",
    title: "Bookmark",
    assignment:
      "This program should keep track of how far you are in a book, and print:\n\n```\nDune: page 50 of 412\n```\n\nThere are three mistakes in `main`. The compiler only shows two of them at first. Fix them all, and leave the `struct` and the last line as they are. You start at page 0.",
    starter: `struct Book {
    title: String,
    pages: u32,
    current: u32,
}

fn main() {
    let book = Book {
        title: "Dune",
        pages: 412,
    };
    book.current += 50;
    println!("{}: page {} of {}", book.title, book.current, book.pages);
}
`,
    solution: `struct Book {
    title: String,
    pages: u32,
    current: u32,
}

fn main() {
    let mut book = Book {
        title: String::from("Dune"),
        pages: 412,
        current: 0,
    };
    book.current += 50;
    println!("{}: page {} of {}", book.title, book.current, book.pages);
}
`,
    checks: { output: "Dune: page 50 of 412" },
  },
  {
    kind: "lesson",
    slug: "methods",
    title: "Methods",
    steps: [
      {
        text: "This function belongs to `Battery`, but nothing in the code says so.",
        code: `struct Battery {
    percent: u32,
}

fn main() {
    let phone = Battery { percent: 80 };
    println!("{}", is_low(&phone));
}

fn is_low(battery: &Battery) -> bool {
    battery.percent < 20
}`,
        focus: [10, 11, 12],
        seconds: 7,
      },
      {
        text: "In an `impl` block, it becomes a method, and you call it with a dot. Rust has no classes: the data is in the `struct`, and the code in the `impl`.",
        code: `struct Battery {
    percent: u32,
}

impl Battery {
    fn is_low(&self) -> bool {
        self.percent < 20
    }
}

fn main() {
    let phone = Battery { percent: 80 };
    println!("{}", phone.is_low());
}`,
        focus: [5, 6, 7, 8, 9, 13],
        seconds: 11,
      },
      {
        text: "`self` is what `this` is in JavaScript, but it's a real parameter. `&self` says that the method borrows the battery, and only looks at it.",
        code: `struct Battery {
    percent: u32,
}

impl Battery {
    fn is_low(&self) -> bool {
        self.percent < 20
    }
}

fn main() {
    let phone = Battery { percent: 80 };
    println!("{}", phone.is_low());
}`,
        focus: [6, 7],
        seconds: 10,
      },
      {
        text: "A method that changes something takes `&mut self`. The battery has to be `mut` then, but you don't write `&mut phone` yourself. The dot does it for you.",
        code: `struct Battery {
    percent: u32,
}

impl Battery {
    fn is_low(&self) -> bool {
        self.percent < 20
    }
    fn drain(&mut self, percent: u32) {
        self.percent -= percent;
    }
}

fn main() {
    let mut phone = Battery { percent: 80 };
    phone.drain(65);
    println!("{}", phone.is_low());
}`,
        focus: [9, 10, 11, 15, 16],
        seconds: 11,
      },
      {
        text: "And with only `self`, the method becomes the owner. `recycle` uses up the battery, so afterwards you don't have it anymore. The last line doesn't compile.",
        code: `struct Battery {
    percent: u32,
}

impl Battery {
    fn is_low(&self) -> bool {
        self.percent < 20
    }
    fn recycle(self) {
        println!("Recycled at {}%", self.percent);
    }
}

fn main() {
    let phone = Battery { percent: 80 };
    phone.recycle();
    println!("{}", phone.is_low());
}`,
        focus: [9, 10, 11, 16, 17],
        seconds: 12,
        fails: true,
      },
      {
        text: "So the first word tells you what a method does to your value: `&self` looks, `&mut self` changes, and `self` takes.",
        code: `struct Battery {
    percent: u32,
}

impl Battery {
    fn is_low(&self) -> bool {
        self.percent < 20
    }
    fn recycle(self) {
        println!("Recycled at {}%", self.percent);
    }
}

fn main() {
    let phone = Battery { percent: 80 };
    println!("{}", phone.is_low());
    phone.recycle();
}`,
        focus: [6, 9, 16, 17],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "water-bottle",
    title: "Water bottle",
    assignment:
      "A bottle has a size, and some water in it, both in milliliters. Fill in its three methods.\n\n- `is_empty` says whether there is no water left.\n- `fill` fills it to the top.\n- `drink` takes an amount out, and returns how much you really got. If you want more than there is, you get what's left.\n\nFrom a bottle with 200 in it, `drink(150)` returns 150, and after that `drink(150)` returns only 50.",
    starter: `struct Bottle {
    size: u32,
    water: u32,
}

impl Bottle {
    fn is_empty(&self) -> bool {
        todo!()
    }

    fn fill(&mut self) {
        todo!()
    }

    fn drink(&mut self, amount: u32) -> u32 {
        todo!()
    }
}

fn main() {
    let mut bottle = Bottle { size: 500, water: 200 };
    println!("Got {}", bottle.drink(150));
    println!("Got {}", bottle.drink(150));
    println!("Empty: {}", bottle.is_empty());
    bottle.fill();
    println!("{} of {}", bottle.water, bottle.size);
}
`,
    solution: `struct Bottle {
    size: u32,
    water: u32,
}

impl Bottle {
    fn is_empty(&self) -> bool {
        self.water == 0
    }

    fn fill(&mut self) {
        self.water = self.size;
    }

    fn drink(&mut self, amount: u32) -> u32 {
        let got = if amount < self.water {
            amount
        } else {
            self.water
        };
        self.water -= got;
        got
    }
}

fn main() {
    let mut bottle = Bottle { size: 500, water: 200 };
    println!("Got {}", bottle.drink(150));
    println!("Got {}", bottle.drink(150));
    println!("Empty: {}", bottle.is_empty());
    bottle.fill();
    println!("{} of {}", bottle.water, bottle.size);
}
`,
    checks: {
      tests: [
        {
          label: "Gives you what you ask for",
          code: `let mut bottle = Bottle { size: 500, water: 200 };
    assert_eq!((bottle.drink(150), bottle.water), (150, 50));`,
        },
        {
          label: "Never gives more than there is",
          code: `let mut bottle = Bottle { size: 500, water: 50 };
    assert_eq!((bottle.drink(150), bottle.water), (50, 0));
    assert_eq!((bottle.drink(150), bottle.water), (0, 0));`,
        },
        {
          label: "Knows when it's empty",
          code: `let mut bottle = Bottle { size: 500, water: 1 };
    assert!(!bottle.is_empty(), "There is still 1 in it");
    bottle.drink(1);
    assert!(bottle.is_empty(), "There is nothing left");`,
        },
        {
          label: "Fills up to its size",
          code: `let mut bottle = Bottle { size: 750, water: 20 };
    bottle.fill();
    assert_eq!((bottle.water, bottle.size), (750, 750));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "making-a-new-one",
    title: "Making a new one",
    steps: [
      {
        text: "A function in an `impl` doesn't need a `self`. Then it belongs to the type, and not to one pizza. It's called an associated function.",
        code: `struct Pizza {
    size: u32,
    cheese: u32,
}

impl Pizza {
    fn new(size: u32) -> Pizza {
        Pizza { size, cheese: 1 }
    }
}

fn main() {
    let pizza = Pizza::new(30);
    println!("{} cm, {} cheese", pizza.size, pizza.cheese);
}`,
        focus: [6, 7, 8, 9],
        seconds: 10,
      },
      {
        text: "You call it with `::` after the name of the type, like a static method in PHP. `String::from` and `Vec::new` work the same way.",
        code: `struct Pizza {
    size: u32,
    cheese: u32,
}

impl Pizza {
    fn new(size: u32) -> Pizza {
        Pizza { size, cheese: 1 }
    }
}

fn main() {
    let pizza = Pizza::new(30);
    println!("{} cm, {} cheese", pizza.size, pizza.cheese);
}`,
        focus: [13],
        seconds: 9,
      },
      {
        text: "`new` isn't a special word in Rust. It's only the name that everyone uses for this. Inside the `impl`, you can write `Self` for the type itself.",
        code: `struct Pizza {
    size: u32,
    cheese: u32,
}

impl Pizza {
    fn new(size: u32) -> Self {
        Self { size, cheese: 1 }
    }
}

fn main() {
    let pizza = Pizza::new(30);
    println!("{} cm, {} cheese", pizza.size, pizza.cheese);
}`,
        focus: [7, 8],
        seconds: 10,
      },
      {
        text: "This method takes the pizza, changes it, and gives it back. `mut self` means: I own it now, and I'm going to change it.",
        code: `struct Pizza {
    size: u32,
    cheese: u32,
}

impl Pizza {
    fn new(size: u32) -> Self {
        Self { size, cheese: 1 }
    }
    fn extra_cheese(mut self) -> Self {
        self.cheese += 1;
        self
    }
}

fn main() {
    let pizza = Pizza::new(30);
    let pizza = pizza.extra_cheese();
    println!("{} cm, {} cheese", pizza.size, pizza.cheese);
}`,
        focus: [10, 11, 12, 13, 18],
        seconds: 11,
      },
      {
        text: "Because you get the pizza back, you can call the next method right away. This is called a builder, and you'll see it a lot in Rust.",
        code: `struct Pizza {
    size: u32,
    cheese: u32,
}

impl Pizza {
    fn new(size: u32) -> Self {
        Self { size, cheese: 1 }
    }
    fn extra_cheese(mut self) -> Self {
        self.cheese += 1;
        self
    }
}

fn main() {
    let pizza = Pizza::new(30).extra_cheese().extra_cheese();
    println!("{} cm, {} cheese", pizza.size, pizza.cheese);
}`,
        focus: [17],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "order-a-coffee",
    title: "Order a coffee",
    assignment:
      "In this coffee bar, you build your order step by step:\n\n```\nCoffee::new().shots(2).with_milk().price()\n```\n\nWrite the `impl` with these four functions. The checks only use the functions, so you choose the fields of the struct yourself.\n\n- `new` makes a black coffee with 1 shot.\n- `shots` sets the number of shots. There's always at least 1 and at most 4, so 0 becomes 1, and 9 becomes 4.\n- `with_milk` adds milk. Doing that twice makes no difference.\n- `price` returns the price in cents, as a `u32`. A coffee is 250, every shot after the first adds 60, and milk adds 40.\n\nThe order of `shots` and `with_milk` doesn't matter. The example costs 350.",
    starter: `struct Coffee {
    // Which fields do you need?
}

impl Coffee {
    fn new() -> Self {
        todo!()
    }

    // Write shots, with_milk and price here.
}

fn main() {
    let coffee = Coffee::new();
    // println!("{}", coffee.shots(2).with_milk().price());
}
`,
    solution: `struct Coffee {
    shots: u32,
    milk: bool,
}

impl Coffee {
    fn new() -> Self {
        Self {
            shots: 1,
            milk: false,
        }
    }

    fn shots(mut self, shots: u32) -> Self {
        self.shots = match shots {
            0 => 1,
            1..=4 => shots,
            _ => 4,
        };
        self
    }

    fn with_milk(mut self) -> Self {
        self.milk = true;
        self
    }

    fn price(&self) -> u32 {
        let milk = if self.milk { 40 } else { 0 };
        250 + (self.shots - 1) * 60 + milk
    }
}

fn main() {
    let coffee = Coffee::new();
    println!("{}", coffee.shots(2).with_milk().price());
}
`,
    checks: {
      tests: [
        {
          label: "Starts with a black coffee",
          code: `assert_eq!(Coffee::new().price(), 250);`,
        },
        {
          label: "Adds shots and milk",
          code: `assert_eq!(Coffee::new().shots(2).price(), 310);
    assert_eq!(Coffee::new().with_milk().price(), 290);
    assert_eq!(Coffee::new().shots(2).with_milk().price(), 350);`,
        },
        {
          label: "Keeps the shots between 1 and 4",
          code: `assert_eq!(Coffee::new().shots(0).price(), 250);
    assert_eq!(Coffee::new().shots(4).price(), 430);
    assert_eq!(Coffee::new().shots(9).price(), 430);`,
        },
        {
          label: "Sets the shots, and doesn't add them",
          code: `assert_eq!(Coffee::new().shots(3).shots(2).price(), 310);`,
        },
        {
          label: "Works in any order, and adds milk once",
          code: `assert_eq!(Coffee::new().with_milk().shots(2).with_milk().price(), 350);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "small-types-and-derive",
    title: "Small types and derive",
    steps: [
      {
        text: "If the name of a field adds nothing, you can leave it out. This is a tuple struct. You get the value with `.0`, just like in a tuple.",
        code: `struct Euros(u32);

fn main() {
    let price = Euros(5);
    println!("{}", price.0);
}`,
        focus: [1, 4, 5],
        seconds: 9,
      },
      {
        text: "Why not just use a `u32`? Because now nobody can mix up euros with something else. `pay` wants `Euros`, so this doesn't compile.",
        code: `struct Euros(u32);
struct Dollars(u32);

fn main() {
    pay(Dollars(5));
}

fn pay(price: Euros) {
    println!("You pay {}", price.0);
}`,
        focus: [5, 8],
        seconds: 10,
        fails: true,
      },
      {
        text: "A new type can do very little by itself. You can't even print it with `:?`. This doesn't compile, because Rust doesn't know how you want to see it.",
        code: `struct Euros(u32);

fn main() {
    let price = Euros(5);
    println!("{price:?}");
}`,
        focus: [5],
        seconds: 9,
        fails: true,
      },
      {
        text: "With `derive`, Rust writes that code for you. `Debug` is for printing with `:?`. This shows Euros(5).",
        code: `#[derive(Debug)]
struct Euros(u32);

fn main() {
    let price = Euros(5);
    println!("{price:?}");
}`,
        focus: [1, 6],
        seconds: 9,
      },
      {
        text: "`PartialEq` lets you compare with `==`. It looks at what's inside, so this prints true. In JavaScript, two different objects are never equal.",
        code: `#[derive(Debug, PartialEq)]
struct Euros(u32);

fn main() {
    let price = Euros(5);
    println!("{price:?}");
    println!("{}", price == Euros(5));
}`,
        focus: [1, 7],
        seconds: 10,
      },
      {
        text: "`Clone` gives you the method `clone`, to make a copy. All the fields need to have it too. A `u32` and a `String` do.",
        code: `#[derive(Debug, PartialEq, Clone)]
struct Euros(u32);

fn main() {
    let price = Euros(5);
    let mut higher = price.clone();
    higher.0 += 1;
    println!("{price:?} {higher:?}");
}`,
        focus: [1, 6],
        seconds: 9,
      },
      {
        text: "Add `Copy`, and it's copied by itself, like a number. So `price` doesn't move here. This only works if all fields are `Copy`, and a `String` isn't.",
        code: `#[derive(Debug, PartialEq, Clone, Copy)]
struct Euros(u32);

fn main() {
    let price = Euros(5);
    let mut higher = price;
    higher.0 += 1;
    println!("{price:?} {higher:?}");
}`,
        focus: [1, 6, 8],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "exact-fractions",
    title: "Exact fractions",
    assignment:
      "A computer can't store 1/3 exactly as an `f64`. With a type of your own, you can. A `Fraction` has a `top` and a `bottom`.\n\n- `new` makes one, and always simplifies it. So 6/8 becomes 3/4, and 0/5 becomes 0/1.\n- `add` adds another fraction, and returns a new one. 1/2 + 1/6 is 2/3. Both fractions still exist after that.\n\nThe bottom is never 0. The checks compare fractions with `==` and print them with `:?`, so make sure that your type can do that.\n\nTo simplify, divide both by the largest number that fits in both. You can find it like this: take the rest of dividing the first by the second, and go on with the second and that rest. When the second is 0, the first is your answer. For 6 and 8, you get 8 and 6, 6 and 2, 2 and 0.",
    starter: `struct Fraction {
    top: u32,
    bottom: u32,
}

impl Fraction {
    fn new(top: u32, bottom: u32) -> Self {
        todo!()
    }

    fn add(&self, other: &Fraction) -> Self {
        todo!()
    }
}

fn main() {
    let half = Fraction::new(3, 6);
    println!("{}/{}", half.top, half.bottom);
    let sum = half.add(&Fraction::new(1, 6));
    println!("{}/{}", sum.top, sum.bottom);
}
`,
    solution: `#[derive(Debug, PartialEq)]
struct Fraction {
    top: u32,
    bottom: u32,
}

impl Fraction {
    fn new(top: u32, bottom: u32) -> Self {
        let mut first = top;
        let mut second = bottom;
        while second != 0 {
            let rest = first % second;
            first = second;
            second = rest;
        }
        Self {
            top: top / first,
            bottom: bottom / first,
        }
    }

    fn add(&self, other: &Fraction) -> Self {
        Self::new(
            self.top * other.bottom + other.top * self.bottom,
            self.bottom * other.bottom,
        )
    }
}

fn main() {
    let half = Fraction::new(3, 6);
    println!("{}/{}", half.top, half.bottom);
    let sum = half.add(&Fraction::new(1, 6));
    println!("{}/{}", sum.top, sum.bottom);
}
`,
    checks: {
      tests: [
        {
          label: "Simplifies a fraction",
          code: `assert_eq!(Fraction::new(6, 8), Fraction { top: 3, bottom: 4 });
    assert_eq!(Fraction::new(8, 6), Fraction { top: 4, bottom: 3 });
    assert_eq!(Fraction::new(36, 12), Fraction { top: 3, bottom: 1 });`,
        },
        {
          label: "Leaves a simple one as it is",
          code: `assert_eq!(Fraction::new(5, 7), Fraction { top: 5, bottom: 7 });`,
        },
        {
          label: "Works for zero",
          code: `assert_eq!(Fraction::new(0, 5), Fraction { top: 0, bottom: 1 });`,
        },
        {
          label: "Adds two fractions",
          code: `let half = Fraction::new(1, 2);
    assert_eq!(half.add(&Fraction::new(1, 3)), Fraction { top: 5, bottom: 6 });
    assert_eq!(half, Fraction { top: 1, bottom: 2 });`,
        },
        {
          label: "Simplifies the sum too",
          code: `let sum = Fraction::new(1, 2).add(&Fraction::new(1, 6));
    assert_eq!(sum, Fraction { top: 2, bottom: 3 });
    let sum = Fraction::new(3, 4).add(&Fraction::new(1, 4));
    assert_eq!(sum, Fraction { top: 1, bottom: 1 });`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "one-of-a-few",
    title: "One of a few",
    steps: [
      {
        text: 'With an `enum`, you list everything that a value can be. In TypeScript you might write `"red" | "orange" | "green"`. Each option is called a variant.',
        code: `enum Light {
    Red,
    Orange,
    Green,
}

fn main() {
    let light = Light::Red;
}`,
        focus: [1, 2, 3, 4, 5, 8],
        seconds: 10,
      },
      {
        text: "To find out which one you have, use `match`. You write the name of the enum, two colons, and the variant.",
        code: `enum Light {
    Red,
    Orange,
    Green,
}

fn main() {
    let light = Light::Red;
    match light {
        Light::Red => println!("Stop"),
        Light::Orange => println!("Slow down"),
        Light::Green => println!("Go"),
    }
}`,
        focus: [9, 10, 11, 12, 13],
        seconds: 9,
      },
      {
        text: "You don't need a `_`, because Rust knows all the variants. And if you forget one, it doesn't compile. That's very useful when you add a variant later.",
        code: `enum Light {
    Red,
    Orange,
    Green,
}

fn main() {
    let light = Light::Red;
    match light {
        Light::Red => println!("Stop"),
        Light::Green => println!("Go"),
    }
}`,
        focus: [3, 9, 10, 11, 12],
        seconds: 11,
        fails: true,
      },
      {
        text: "An enum can have methods too, in the same kind of `impl` block. This one says which light comes next.",
        code: `enum Light {
    Red,
    Orange,
    Green,
}

impl Light {
    fn next(&self) -> Light {
        match self {
            Light::Red => Light::Green,
            Light::Orange => Light::Red,
            Light::Green => Light::Orange,
        }
    }
}

fn main() {
    let light = Light::Red.next();
}`,
        focus: [7, 8, 9, 10, 11, 12, 13, 14, 15],
        seconds: 10,
      },
      {
        text: "`derive` works as it does for a struct. With `PartialEq` you can compare two lights with `==`, and with `Debug` you can print one.",
        code: `#[derive(Debug, PartialEq)]
enum Light {
    Red,
    Orange,
    Green,
}

impl Light {
    fn next(&self) -> Light {
        match self {
            Light::Red => Light::Green,
            Light::Orange => Light::Red,
            Light::Green => Light::Orange,
        }
    }
}

fn main() {
    let light = Light::Red.next();
    println!("{light:?} {}", light == Light::Green);
}`,
        focus: [1, 20],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "rock-paper-scissors",
    title: "Rock, paper, scissors",
    assignment:
      "Rock beats scissors, scissors beat paper, and paper beats rock. If both hands are the same, it's a draw.\n\n- `against` says how a round ends for `self`. So `Hand::Rock.against(&Hand::Paper)` is `Outcome::Lose`.\n- `score` gets a list of rounds. Each one is a tuple with your hand first, and then the other one. A round that you win gives 1 point, one that you lose costs 1, and a draw changes nothing.\n\nThere are nine combinations, but you don't have to write them all out. A small method that helps you is fine.",
    starter: `#[derive(Debug, PartialEq)]
enum Hand {
    Rock,
    Paper,
    Scissors,
}

#[derive(Debug, PartialEq)]
enum Outcome {
    Win,
    Draw,
    Lose,
}

impl Hand {
    fn against(&self, other: &Hand) -> Outcome {
        todo!()
    }
}

fn score(rounds: &[(Hand, Hand)]) -> i32 {
    todo!()
}

fn main() {
    println!("{:?}", Hand::Rock.against(&Hand::Paper));
    let rounds = [
        (Hand::Rock, Hand::Scissors),
        (Hand::Paper, Hand::Paper),
        (Hand::Scissors, Hand::Paper),
    ];
    println!("{} points", score(&rounds));
}
`,
    solution: `#[derive(Debug, PartialEq)]
enum Hand {
    Rock,
    Paper,
    Scissors,
}

#[derive(Debug, PartialEq)]
enum Outcome {
    Win,
    Draw,
    Lose,
}

impl Hand {
    fn beats(&self) -> Hand {
        match self {
            Hand::Rock => Hand::Scissors,
            Hand::Paper => Hand::Rock,
            Hand::Scissors => Hand::Paper,
        }
    }

    fn against(&self, other: &Hand) -> Outcome {
        if self == other {
            Outcome::Draw
        } else if self.beats() == *other {
            Outcome::Win
        } else {
            Outcome::Lose
        }
    }
}

fn score(rounds: &[(Hand, Hand)]) -> i32 {
    let mut points = 0;
    for round in rounds {
        points += match round.0.against(&round.1) {
            Outcome::Win => 1,
            Outcome::Draw => 0,
            Outcome::Lose => -1,
        };
    }
    points
}

fn main() {
    println!("{:?}", Hand::Rock.against(&Hand::Paper));
    let rounds = [
        (Hand::Rock, Hand::Scissors),
        (Hand::Paper, Hand::Paper),
        (Hand::Scissors, Hand::Paper),
    ];
    println!("{} points", score(&rounds));
}
`,
    checks: {
      tests: [
        {
          label: "Knows who wins",
          code: `assert_eq!(Hand::Rock.against(&Hand::Scissors), Outcome::Win);
    assert_eq!(Hand::Paper.against(&Hand::Rock), Outcome::Win);
    assert_eq!(Hand::Scissors.against(&Hand::Paper), Outcome::Win);`,
        },
        {
          label: "Knows who loses",
          code: `assert_eq!(Hand::Rock.against(&Hand::Paper), Outcome::Lose);
    assert_eq!(Hand::Paper.against(&Hand::Scissors), Outcome::Lose);
    assert_eq!(Hand::Scissors.against(&Hand::Rock), Outcome::Lose);`,
        },
        {
          label: "Sees a draw",
          code: `assert_eq!(Hand::Rock.against(&Hand::Rock), Outcome::Draw);
    assert_eq!(Hand::Paper.against(&Hand::Paper), Outcome::Draw);
    assert_eq!(Hand::Scissors.against(&Hand::Scissors), Outcome::Draw);`,
        },
        {
          label: "Adds up the points",
          code: `assert_eq!(score(&[(Hand::Rock, Hand::Scissors), (Hand::Paper, Hand::Paper), (Hand::Scissors, Hand::Paper)]), 2);
    assert_eq!(score(&[]), 0);`,
        },
        {
          label: "Can go below zero",
          code: `assert_eq!(score(&[(Hand::Rock, Hand::Paper), (Hand::Paper, Hand::Scissors)]), -2);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "variants-with-data",
    title: "Variants with data",
    steps: [
      {
        text: "A variant can carry values. `Walk` always comes with a number of minutes, and `Rest` with nothing. In JavaScript, you'd need an object with a `kind` for that.",
        code: `enum Plan {
    Rest,
    Walk(u32),
}

fn main() {
    let plan = Plan::Walk(45);
}`,
        focus: [2, 3, 7],
        seconds: 11,
      },
      {
        text: "`match` also takes the value out. `minutes` is a new variable, that you can only use behind that arrow.",
        code: `enum Plan {
    Rest,
    Walk(u32),
}

fn main() {
    let plan = Plan::Walk(45);
    match plan {
        Plan::Rest => println!("Stay on the couch"),
        Plan::Walk(minutes) => println!("Walk {minutes} min"),
    }
}`,
        focus: [8, 9, 10, 11],
        seconds: 9,
      },
      {
        text: "You can't get the number in another way. `plan` could be a `Rest`, and that has no minutes. So this doesn't compile.",
        code: `enum Plan {
    Rest,
    Walk(u32),
}

fn main() {
    let plan = Plan::Walk(45);
    println!("Walk {} min", plan.0);
}`,
        focus: [8],
        seconds: 9,
        fails: true,
      },
      {
        text: "With more than one value, names make it clearer. Then a variant looks like a struct, and you use curly braces in the `match` as well.",
        code: `enum Plan {
    Rest,
    Walk(u32),
    Film { title: String, minutes: u32 },
}

fn main() {
    let title = String::from("Alien");
    let plan = Plan::Film { title, minutes: 117 };
    match plan {
        Plan::Rest => println!("Stay on the couch"),
        Plan::Walk(minutes) => println!("Walk {minutes} min"),
        Plan::Film { title, minutes } => {
            println!("{title} takes {minutes} min");
        }
    }
}`,
        focus: [4, 9, 13, 14, 15],
        seconds: 11,
      },
      {
        text: "If you match on something borrowed, what you take out is borrowed too. Here `minutes` is a `&u32`, so you need a star. `..` skips the fields you don't use.",
        code: `enum Plan {
    Rest,
    Walk(u32),
    Film { title: String, minutes: u32 },
}

fn main() {
    let title = String::from("Alien");
    let plan = Plan::Film { title, minutes: 117 };
    println!("{} min", duration(&plan));
}

fn duration(plan: &Plan) -> u32 {
    match plan {
        Plan::Rest => 0,
        Plan::Walk(minutes) => *minutes,
        Plan::Film { minutes, .. } => *minutes,
    }
}`,
        focus: [13, 16, 17],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "special-offers",
    title: "Special offers",
    assignment:
      "A shop has different offers, but only one at a time. Fill in `total`. It gets the price of one product in cents and how many you buy, and returns what you pay for all of them.\n\n- `Nothing` is the normal price.\n- `Percent(25)` means that you pay 75% of it. If that isn't a whole number of cents, round down. The percentage is never more than 100.\n- `Off(500)` takes 500 cents off the whole amount, once. You never pay less than 0.\n- `PayFor { get: 3, pay: 2 }` is 3 for the price of 2. It counts for every full group of 3, and the rest has the normal price. `get` is at least 1.\n\nSo with 3 for 2, you pay for 5 products if you buy 7.",
    starter: `enum Offer {
    Nothing,
    Percent(u32),
    Off(u32),
    PayFor { get: u32, pay: u32 },
}

impl Offer {
    fn total(&self, price: u32, count: u32) -> u32 {
        todo!()
    }
}

fn main() {
    let offers = [
        Offer::Nothing,
        Offer::Percent(25),
        Offer::Off(500),
        Offer::PayFor { get: 3, pay: 2 },
    ];
    for offer in &offers {
        println!("{}", offer.total(200, 7));
    }
}
`,
    solution: `enum Offer {
    Nothing,
    Percent(u32),
    Off(u32),
    PayFor { get: u32, pay: u32 },
}

impl Offer {
    fn total(&self, price: u32, count: u32) -> u32 {
        let normal = price * count;
        match self {
            Offer::Nothing => normal,
            Offer::Percent(percent) => normal * (100 - percent) / 100,
            Offer::Off(cents) => {
                if *cents < normal {
                    normal - cents
                } else {
                    0
                }
            }
            Offer::PayFor { get, pay } => {
                let groups = count / get;
                let rest = count % get;
                (groups * pay + rest) * price
            }
        }
    }
}

fn main() {
    let offers = [
        Offer::Nothing,
        Offer::Percent(25),
        Offer::Off(500),
        Offer::PayFor { get: 3, pay: 2 },
    ];
    for offer in &offers {
        println!("{}", offer.total(200, 7));
    }
}
`,
    checks: {
      tests: [
        {
          label: "Counts the normal price",
          code: `assert_eq!(Offer::Nothing.total(200, 7), 1400);`,
        },
        {
          label: "Takes off a percentage, and rounds down",
          code: `assert_eq!(Offer::Percent(25).total(200, 7), 1050);
    assert_eq!(Offer::Percent(15).total(99, 3), 252);
    assert_eq!(Offer::Percent(100).total(99, 3), 0);`,
        },
        {
          label: "Takes off an amount, but not below 0",
          code: `assert_eq!(Offer::Off(500).total(200, 7), 900);
    assert_eq!(Offer::Off(500).total(200, 2), 0);`,
        },
        {
          label: "Gives 3 for the price of 2",
          code: `let offer = Offer::PayFor { get: 3, pay: 2 };
    assert_eq!([2, 3, 6, 7].map(|count| offer.total(100, count)), [200, 200, 400, 500]);`,
        },
        {
          label: "Works with other groups",
          code: `let offer = Offer::PayFor { get: 5, pay: 1 };
    assert_eq!([4, 5, 11].map(|count| offer.total(10, count)), [40, 10, 30]);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "option-is-an-enum",
    title: "Option is an enum",
    steps: [
      {
        text: "`Option` is a normal enum, that comes with Rust. It has two variants: `Some`, with a value in it, and `None`. This guest may or may not have a table.",
        code: `struct Guest {
    name: String,
    table: Option<u32>,
}

fn main() {
    let name = String::from("Ada");
    let ada = Guest { name, table: Some(4) };
    match ada.table {
        Some(nr) => println!("{} sits at {nr}", ada.name),
        None => println!("{} has to wait", ada.name),
    }
}`,
        focus: [3, 8],
        seconds: 11,
      },
      {
        text: "So you can use `match` on it, like on your own enums. It's used so often that you can write `Some` and `None` without `Option::` in front.",
        code: `struct Guest {
    name: String,
    table: Option<u32>,
}

fn main() {
    let name = String::from("Ada");
    let ada = Guest { name, table: None };
    match ada.table {
        Some(nr) => println!("{} sits at {nr}", ada.name),
        None => println!("{} has to wait", ada.name),
    }
}`,
        focus: [8, 9, 10, 11, 12],
        seconds: 10,
      },
      {
        text: "Rust has no `null`. If something can be missing, you see it in the type. And you can't forget to check: an `Option<u32>` isn't a number, so this doesn't compile.",
        code: `struct Guest {
    name: String,
    table: Option<u32>,
}

fn main() {
    let name = String::from("Ada");
    let ada = Guest { name, table: Some(4) };
    println!("{} sits next to {}", ada.name, ada.table + 1);
}`,
        focus: [3, 9],
        seconds: 12,
        fails: true,
      },
      {
        text: "It's a good answer for a function that looks for something. If there is no such guest, it says `None`, and not -1 or an empty text.",
        code: `struct Guest {
    name: String,
    table: Option<u32>,
}

fn main() {
    let name = String::from("Ada");
    let ada = Guest { name, table: Some(4) };
    println!("{:?}", find(&[ada], "Linus"));
}

fn find(guests: &[Guest], name: &str) -> Option<usize> {
    for place in 0..guests.len() {
        if guests[place].name == name {
            return Some(place);
        }
    }
    None
}`,
        focus: [12, 15, 18],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-nearest-shop",
    title: "The nearest shop",
    assignment:
      "You're hungry, and you want to know where to go. Fill in `nearest`. It returns the open shop with the shortest distance.\n\n- Shops that are closed don't count.\n- If two are equally far, return the first.\n- If no shop is open, return `None`.\n\nThe result is an `Option<&Shop>`: maybe a shop, and if there is one, it's borrowed from the list.\n\nA distance of 0 is possible, and so is a very large one. So don't start with a made-up shop or number. How can you say that you haven't found anything yet?",
    starter: `struct Shop {
    name: String,
    meters: u32,
    open: bool,
}

fn nearest(shops: &[Shop]) -> Option<&Shop> {
    todo!()
}

fn shop(name: &str, meters: u32, open: bool) -> Shop {
    Shop { name: name.to_string(), meters, open }
}

fn main() {
    let shops = [
        shop("Bakery", 300, true),
        shop("Butcher", 100, false),
        shop("Market", 250, true),
    ];
    match nearest(&shops) {
        Some(shop) => println!("{}, {} meters", shop.name, shop.meters),
        None => println!("Everything is closed"),
    }
}
`,
    solution: `struct Shop {
    name: String,
    meters: u32,
    open: bool,
}

fn nearest(shops: &[Shop]) -> Option<&Shop> {
    let mut best: Option<&Shop> = None;
    for shop in shops {
        let closer = match best {
            Some(other) => shop.meters < other.meters,
            None => true,
        };
        if shop.open && closer {
            best = Some(shop);
        }
    }
    best
}

fn shop(name: &str, meters: u32, open: bool) -> Shop {
    Shop { name: name.to_string(), meters, open }
}

fn main() {
    let shops = [
        shop("Bakery", 300, true),
        shop("Butcher", 100, false),
        shop("Market", 250, true),
    ];
    match nearest(&shops) {
        Some(shop) => println!("{}, {} meters", shop.name, shop.meters),
        None => println!("Everything is closed"),
    }
}
`,
    checks: {
      tests: [
        {
          label: "Finds the nearest open shop",
          code: `let shops = [("A", 300, true), ("B", 100, false), ("C", 250, true), ("D", 400, true)]
        .map(|(name, meters, open)| Shop { name: name.to_string(), meters, open });
    assert_eq!(nearest(&shops).map(|shop| shop.name.as_str()), Some("C"));`,
        },
        {
          label: "Skips a closed shop at the start",
          code: `let shops = [("A", 10, false), ("B", 90, true)]
        .map(|(name, meters, open)| Shop { name: name.to_string(), meters, open });
    assert_eq!(nearest(&shops).map(|shop| shop.name.as_str()), Some("B"));`,
        },
        {
          label: "Picks the first if two are equally far",
          code: `let shops = [("A", 80, true), ("B", 50, true), ("C", 50, true)]
        .map(|(name, meters, open)| Shop { name: name.to_string(), meters, open });
    assert_eq!(nearest(&shops).map(|shop| shop.name.as_str()), Some("B"));`,
        },
        {
          label: "Works for the smallest and largest distance",
          code: `let shops = [Shop { name: "Far".to_string(), meters: u32::MAX, open: true }];
    assert_eq!(nearest(&shops).map(|shop| shop.name.as_str()), Some("Far"));
    let shops = [("A", 5, true), ("Here", 0, true), ("C", 7, true)]
        .map(|(name, meters, open)| Shop { name: name.to_string(), meters, open });
    assert_eq!(nearest(&shops).map(|shop| shop.name.as_str()), Some("Here"));`,
        },
        {
          label: "Returns None if nothing is open",
          code: `assert!(nearest(&[]).is_none());
    let shops = [Shop { name: "A".to_string(), meters: 5, open: false }];
    assert!(nearest(&shops).is_none());`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "only-what-is-possible",
    title: "Only what is possible",
    steps: [
      {
        text: "This parcel is delivered, but it was never sent. That makes no sense, and still it compiles. Two booleans have four combinations, and only three are real.",
        code: `struct Parcel {
    sent: bool,
    delivered: bool,
}

fn main() {
    let parcel = Parcel { sent: false, delivered: true };
    println!("{} {}", parcel.sent, parcel.delivered);
}`,
        focus: [2, 3, 7],
        seconds: 11,
      },
      {
        text: "With an enum, you list only the states that exist. A parcel is always in exactly one of them, so the strange combination is gone.",
        code: `#[derive(Debug)]
enum Parcel {
    Packed,
    Sent,
    Delivered,
}

fn main() {
    let parcel = Parcel::Delivered;
    println!("{parcel:?}");
}`,
        focus: [2, 3, 4, 5, 6],
        seconds: 9,
      },
      {
        text: "Each state can have its own data. Only a parcel that was sent has a code, so nobody can ask for the code of one that's still packed.",
        code: `#[derive(Debug)]
enum Parcel {
    Packed,
    Sent { code: u32 },
    Delivered,
}

fn main() {
    let parcel = Parcel::Sent { code: 731 };
    println!("{parcel:?}");
}`,
        focus: [4, 9],
        seconds: 10,
      },
      {
        text: "To go to another state, a method can replace the whole value. `*self = ` puts a new parcel in the place of the old one.",
        code: `#[derive(Debug)]
enum Parcel {
    Packed,
    Sent { code: u32 },
    Delivered,
}

impl Parcel {
    fn send(&mut self, code: u32) {
        *self = Parcel::Sent { code };
    }
}

fn main() {
    let mut parcel = Parcel::Packed;
    parcel.send(731);
    println!("{parcel:?}");
}`,
        focus: [9, 10, 15, 16],
        seconds: 10,
      },
      {
        text: "With `match` you decide from which state that's allowed. You can only send a parcel that's packed. In any other state, nothing happens.",
        code: `#[derive(Debug)]
enum Parcel {
    Packed,
    Sent { code: u32 },
    Delivered,
}

impl Parcel {
    fn send(&mut self, code: u32) {
        match self {
            Parcel::Packed => *self = Parcel::Sent { code },
            _ => println!("You can't send this"),
        }
    }
}

fn main() {
    let mut parcel = Parcel::Delivered;
    parcel.send(731);
    println!("{parcel:?}");
}`,
        focus: [10, 11, 12, 13],
        seconds: 11,
      },
      {
        text: "You can change the data of a state as well. Through `&mut self`, `code` is a `&mut u32`, so with a star you give it a new value.",
        code: `#[derive(Debug)]
enum Parcel {
    Packed,
    Sent { code: u32 },
    Delivered,
}

impl Parcel {
    fn correct(&mut self, new: u32) {
        match self {
            Parcel::Sent { code } => *code = new,
            _ => println!("There is no code"),
        }
    }
}

fn main() {
    let mut parcel = Parcel::Sent { code: 731 };
    parcel.correct(737);
    println!("{parcel:?}");
}`,
        focus: [9, 11],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-safe",
    title: "The safe",
    assignment:
      "A safe is open, closed, locked or blocked. When it's locked, it remembers the code, and how many wrong codes in a row someone tried. Fill in the three methods. Each returns `true` if it worked. If it returns `false`, nothing changes, except for the wrong codes.\n\n- `close` closes the safe, but only if it's open.\n- `lock` locks it with a code, but only if it's closed. There are no wrong codes yet.\n- `unlock` only works if it's locked, and with the right code. Then the safe is closed, but not open yet.\n- A wrong code adds 1 to `wrong`. The third one blocks the safe, and after that nothing works anymore.\n\nAfter `unlock` and a new `lock`, you get three tries again.",
    starter: `#[derive(Debug, PartialEq)]
enum Safe {
    Open,
    Closed,
    Locked { code: u32, wrong: u32 },
    Blocked,
}

impl Safe {
    fn close(&mut self) -> bool {
        todo!()
    }

    fn lock(&mut self, code: u32) -> bool {
        todo!()
    }

    fn unlock(&mut self, attempt: u32) -> bool {
        todo!()
    }
}

fn main() {
    let mut safe = Safe::Open;
    println!("{} {safe:?}", safe.close());
    println!("{} {safe:?}", safe.lock(1234));
    println!("{} {safe:?}", safe.unlock(1111));
    println!("{} {safe:?}", safe.unlock(1234));
}
`,
    solution: `#[derive(Debug, PartialEq)]
enum Safe {
    Open,
    Closed,
    Locked { code: u32, wrong: u32 },
    Blocked,
}

impl Safe {
    fn close(&mut self) -> bool {
        match self {
            Safe::Open => {
                *self = Safe::Closed;
                true
            }
            _ => false,
        }
    }

    fn lock(&mut self, code: u32) -> bool {
        match self {
            Safe::Closed => {
                *self = Safe::Locked { code, wrong: 0 };
                true
            }
            _ => false,
        }
    }

    fn unlock(&mut self, attempt: u32) -> bool {
        match self {
            Safe::Locked { code, wrong } => {
                if *code == attempt {
                    *self = Safe::Closed;
                    return true;
                }
                *wrong += 1;
                if *wrong == 3 {
                    *self = Safe::Blocked;
                }
                false
            }
            _ => false,
        }
    }
}

fn main() {
    let mut safe = Safe::Open;
    println!("{} {safe:?}", safe.close());
    println!("{} {safe:?}", safe.lock(1234));
    println!("{} {safe:?}", safe.unlock(1111));
    println!("{} {safe:?}", safe.unlock(1234));
}
`,
    checks: {
      tests: [
        {
          label: "Closes, locks and unlocks",
          code: `let mut safe = Safe::Open;
    assert_eq!((safe.close(), &safe), (true, &Safe::Closed));
    assert_eq!((safe.lock(42), &safe), (true, &Safe::Locked { code: 42, wrong: 0 }));
    assert_eq!((safe.unlock(42), &safe), (true, &Safe::Closed));`,
        },
        {
          label: "Does nothing in the wrong state",
          code: `let mut safe = Safe::Open;
    assert_eq!((safe.lock(42), safe.unlock(42), &safe), (false, false, &Safe::Open));
    let mut safe = Safe::Closed;
    assert_eq!((safe.close(), safe.unlock(42), &safe), (false, false, &Safe::Closed));
    let mut safe = Safe::Locked { code: 42, wrong: 1 };
    assert_eq!((safe.close(), safe.lock(7), &safe), (false, false, &Safe::Locked { code: 42, wrong: 1 }));`,
        },
        {
          label: "Counts the wrong codes",
          code: `let mut safe = Safe::Locked { code: 42, wrong: 0 };
    assert_eq!((safe.unlock(1), safe.unlock(2)), (false, false));
    assert_eq!(safe, Safe::Locked { code: 42, wrong: 2 });
    assert_eq!((safe.unlock(42), &safe), (true, &Safe::Closed));`,
        },
        {
          label: "Blocks after three wrong codes",
          code: `let mut safe = Safe::Locked { code: 42, wrong: 2 };
    assert_eq!((safe.unlock(3), &safe), (false, &Safe::Blocked));
    assert_eq!((safe.unlock(42), safe.close(), safe.lock(42)), (false, false, false));
    assert_eq!(safe, Safe::Blocked);`,
        },
        {
          label: "Gives three new tries after locking again",
          code: `let mut safe = Safe::Locked { code: 42, wrong: 2 };
    safe.unlock(42);
    safe.lock(7);
    safe.unlock(1);
    assert_eq!(safe, Safe::Locked { code: 7, wrong: 1 });`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "vending-machine",
    title: "Vending machine",
    assignment:
      "The last one, and you need almost everything from this topic. A vending machine has a list of slots, each with a product. Fill in `new` and `handle`. `handle` gets one event, and returns the reply of the machine. The machine remembers how much money is in it, and what was sold last.\n\n- `Coin(50)` adds 50 cents. The reply is `Credit`, with all the money that's in it now.\n- `Choose(1)` buys the product in slot 1, counting from 0. The reply is `Product`, with its name and your change. After that there is no money left in the machine, and one product less in the slot.\n- `Again` does the same as `Choose`, for the slot that was sold last. If nothing was sold yet, the reply is `Unknown`.\n- `Cancel` gives all the money back, as `Refund`. That can be 0.\n\nBuying can go wrong. Check it in this order:\n\n1. The slot doesn't exist: `Unknown`.\n2. There is nothing left in it: `SoldOut`.\n3. There isn't enough money: `Missing`, with how many cents you still need.\n\nIf it goes wrong, nothing changes. The money stays in the machine, and `Again` still means the last product that was really sold.\n\nThink about the fields of `Machine` first. One of them is something that may not be there yet.",
    starter: `struct Slot {
    name: String,
    price: u32,
    left: u32,
}

enum Event {
    Coin(u32),
    Choose(usize),
    Again,
    Cancel,
}

#[derive(Debug, PartialEq)]
enum Reply {
    Credit(u32),
    Product { name: String, change: u32 },
    Refund(u32),
    Unknown,
    SoldOut,
    Missing(u32),
}

struct Machine {
    slots: Vec<Slot>,
    // Which other fields do you need?
}

impl Machine {
    fn new(slots: Vec<Slot>) -> Self {
        todo!()
    }

    fn handle(&mut self, event: Event) -> Reply {
        todo!()
    }
}

fn main() {
    let mut machine = Machine::new(vec![
        Slot { name: String::from("Water"), price: 100, left: 5 },
        Slot { name: String::from("Cookie"), price: 150, left: 1 },
    ]);
    println!("{:?}", machine.handle(Event::Coin(100)));
    println!("{:?}", machine.handle(Event::Choose(1)));
    println!("{:?}", machine.handle(Event::Coin(100)));
    println!("{:?}", machine.handle(Event::Choose(1)));
    println!("{:?}", machine.handle(Event::Again));
    println!("{:?}", machine.handle(Event::Cancel));
}
`,
    solution: `struct Slot {
    name: String,
    price: u32,
    left: u32,
}

enum Event {
    Coin(u32),
    Choose(usize),
    Again,
    Cancel,
}

#[derive(Debug, PartialEq)]
enum Reply {
    Credit(u32),
    Product { name: String, change: u32 },
    Refund(u32),
    Unknown,
    SoldOut,
    Missing(u32),
}

struct Machine {
    slots: Vec<Slot>,
    credit: u32,
    last: Option<usize>,
}

impl Machine {
    fn new(slots: Vec<Slot>) -> Self {
        Self {
            slots,
            credit: 0,
            last: None,
        }
    }

    fn handle(&mut self, event: Event) -> Reply {
        match event {
            Event::Coin(cents) => {
                self.credit += cents;
                Reply::Credit(self.credit)
            }
            Event::Choose(place) => self.sell(place),
            Event::Again => match self.last {
                Some(place) => self.sell(place),
                None => Reply::Unknown,
            },
            Event::Cancel => {
                let refund = self.credit;
                self.credit = 0;
                Reply::Refund(refund)
            }
        }
    }

    fn sell(&mut self, place: usize) -> Reply {
        if place >= self.slots.len() {
            return Reply::Unknown;
        }
        let slot = &mut self.slots[place];
        if slot.left == 0 {
            return Reply::SoldOut;
        }
        if self.credit < slot.price {
            return Reply::Missing(slot.price - self.credit);
        }
        let change = self.credit - slot.price;
        slot.left -= 1;
        self.credit = 0;
        self.last = Some(place);
        Reply::Product {
            name: slot.name.clone(),
            change,
        }
    }
}

fn main() {
    let mut machine = Machine::new(vec![
        Slot { name: String::from("Water"), price: 100, left: 5 },
        Slot { name: String::from("Cookie"), price: 150, left: 1 },
    ]);
    println!("{:?}", machine.handle(Event::Coin(100)));
    println!("{:?}", machine.handle(Event::Choose(1)));
    println!("{:?}", machine.handle(Event::Coin(100)));
    println!("{:?}", machine.handle(Event::Choose(1)));
    println!("{:?}", machine.handle(Event::Again));
    println!("{:?}", machine.handle(Event::Cancel));
}
`,
    checks: {
      tests: [
        {
          label: "Keeps the money until you cancel",
          code: `let mut machine = Machine::new(vec![]);
    assert_eq!(machine.handle(Event::Coin(50)), Reply::Credit(50));
    assert_eq!(machine.handle(Event::Coin(20)), Reply::Credit(70));
    assert_eq!(machine.handle(Event::Cancel), Reply::Refund(70));
    assert_eq!(machine.handle(Event::Cancel), Reply::Refund(0));`,
        },
        {
          label: "Sells a product, and gives change",
          code: `let slot = |name: &str, price, left| Slot { name: name.to_string(), price, left };
    let mut machine = Machine::new(vec![slot("Tea", 120, 3), slot("Nuts", 80, 3)]);
    machine.handle(Event::Coin(200));
    assert_eq!(machine.handle(Event::Choose(1)), Reply::Product { name: "Nuts".to_string(), change: 120 });
    assert_eq!(machine.handle(Event::Cancel), Reply::Refund(0));
    machine.handle(Event::Coin(120));
    assert_eq!(machine.handle(Event::Choose(0)), Reply::Product { name: "Tea".to_string(), change: 0 });`,
        },
        {
          label: "Says why it can't sell, in the right order",
          code: `let slot = |name: &str, price, left| Slot { name: name.to_string(), price, left };
    let mut machine = Machine::new(vec![slot("Tea", 120, 1), slot("Nuts", 80, 0)]);
    assert_eq!(machine.handle(Event::Choose(2)), Reply::Unknown);
    assert_eq!(machine.handle(Event::Choose(1)), Reply::SoldOut);
    machine.handle(Event::Coin(50));
    assert_eq!(machine.handle(Event::Choose(0)), Reply::Missing(70));
    assert_eq!(machine.handle(Event::Cancel), Reply::Refund(50));`,
        },
        {
          label: "Runs out of a product",
          code: `let slot = |name: &str, price, left| Slot { name: name.to_string(), price, left };
    let mut machine = Machine::new(vec![slot("Tea", 100, 1)]);
    machine.handle(Event::Coin(100));
    machine.handle(Event::Choose(0));
    machine.handle(Event::Coin(100));
    assert_eq!(machine.handle(Event::Choose(0)), Reply::SoldOut);
    assert_eq!(machine.handle(Event::Again), Reply::SoldOut);
    assert_eq!(machine.handle(Event::Cancel), Reply::Refund(100));`,
        },
        {
          label: "Sells the last product again",
          code: `let slot = |name: &str, price, left| Slot { name: name.to_string(), price, left };
    let mut machine = Machine::new(vec![slot("Tea", 100, 5), slot("Nuts", 80, 5), slot("Gum", 300, 5)]);
    machine.handle(Event::Coin(100));
    assert_eq!(machine.handle(Event::Again), Reply::Unknown);
    machine.handle(Event::Choose(1));
    machine.handle(Event::Coin(90));
    assert_eq!(machine.handle(Event::Choose(2)), Reply::Missing(210));
    assert_eq!(machine.handle(Event::Again), Reply::Product { name: "Nuts".to_string(), change: 10 });
    assert_eq!(machine.handle(Event::Again), Reply::Missing(80));`,
        },
      ],
    },
  },
]
