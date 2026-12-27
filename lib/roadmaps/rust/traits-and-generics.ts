import type { Item } from "@/lib/roadmaps/types"

export const traitsAndGenerics: Item[] = [
  {
    kind: "lesson",
    slug: "one-function-many-types",
    title: "One function, many types",
    steps: [
      {
        text: "This function gives the value in the middle of a list. It works, but only for lists of `i32`.",
        code: `fn main() {
    println!("{}", middle(&[4, 8, 15]));
}

fn middle(list: &[i32]) -> &i32 {
    &list[list.len() / 2]
}`,
        focus: [5, 6],
        seconds: 7,
      },
      {
        text: "With a list of texts, it doesn't compile. That's a pity, because the code inside doesn't care what's in the list.",
        code: `fn main() {
    println!("{}", middle(&[4, 8, 15]));
    println!("{}", middle(&["a", "b", "c"]));
}

fn middle(list: &[i32]) -> &i32 {
    &list[list.len() / 2]
}`,
        focus: [3, 6],
        seconds: 9,
        fails: true,
      },
      {
        text: "So we make it generic. `<T>` says: for any type, and we call it `T`. You know this from TypeScript. A list of `T` goes in, and a reference to a `T` comes out.",
        code: `fn main() {
    println!("{}", middle(&[4, 8, 15]));
    println!("{}", middle(&["a", "b", "c"]));
}

fn middle<T>(list: &[T]) -> &T {
    &list[list.len() / 2]
}`,
        focus: [6],
        seconds: 11,
      },
      {
        text: "TypeScript throws its types away. Rust makes a separate function for each type you use: here one for numbers and one for texts. So generic code is as fast as when you write them all yourself.",
        code: `fn main() {
    println!("{}", middle(&[4, 8, 15]));
    println!("{}", middle(&["a", "b", "c"]));
}

fn middle<T>(list: &[T]) -> &T {
    &list[list.len() / 2]
}`,
        focus: [2, 3],
        seconds: 13,
      },
      {
        text: "Inside, you can't do much with a `T`. It could be anything, also something that can't be printed. So this doesn't compile. Later in this topic, you'll ask for more.",
        code: `fn main() {
    println!("{}", middle(&[4, 8, 15]));
    println!("{}", middle(&["a", "b", "c"]));
}

fn middle<T>(list: &[T]) -> &T {
    println!("The first is {}", list[0]);
    &list[list.len() / 2]
}`,
        focus: [6, 7],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "both-ends",
    title: "Both ends",
    assignment:
      "`ends` gives the first and the last value of a list. If there's only one value, it's both of them. And if the list is empty, you get `None`.\n\nIt only works for numbers, so the program doesn't compile. Change it, so that it works for a list of any type. The code inside the function can stay as it is.",
    starter: `fn main() {
    println!("{:?}", ends(&[3, 1, 4, 1, 5]));
    println!("{:?}", ends(&["Ada", "Grace", "Linus"]));
}

fn ends(list: &[i32]) -> Option<(&i32, &i32)> {
    let first = list.first()?;
    let last = list.last()?;
    Some((first, last))
}
`,
    solution: `fn main() {
    println!("{:?}", ends(&[3, 1, 4, 1, 5]));
    println!("{:?}", ends(&["Ada", "Grace", "Linus"]));
}

fn ends<T>(list: &[T]) -> Option<(&T, &T)> {
    let first = list.first()?;
    let last = list.last()?;
    Some((first, last))
}
`,
    checks: {
      tests: [
        {
          label: "Still works for numbers",
          code: `assert_eq!(ends(&[3, 1, 4]), Some((&3, &4)));
    assert_eq!(ends(&[7]), Some((&7, &7)));`,
        },
        {
          label: "Works for texts and letters",
          code: `assert_eq!(ends(&["Ada", "Linus"]), Some((&"Ada", &"Linus")));
    assert_eq!(ends(&['x', 'y', 'z']), Some((&'x', &'z')));`,
        },
        {
          label: "Works for a type that can do nothing",
          code: `struct Nothing;
    assert!(ends(&[Nothing, Nothing]).is_some());`,
        },
        {
          label: "Gives None for an empty list",
          code: `assert_eq!(ends::<bool>(&[]), None);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "types-with-a-gap",
    title: "Types with a gap",
    steps: [
      {
        text: "A struct can be generic too. This is a value with a note. `T` is a gap in the type, and it's filled in when you make one. This is a `Noted<i32>`.",
        code: `struct Noted<T> {
    value: T,
    note: String,
}

fn main() {
    let note = String::from("my lucky number");
    let number = Noted { value: 7, note };
    println!("{}: {}", number.value, number.note);
}`,
        focus: [1, 2, 8],
        seconds: 11,
      },
      {
        text: "You've used types like this all along: `Vec<T>`, `Option<T>`, and `HashMap<K, V>`, which has two gaps. Nothing special, just enums and structs like yours.",
        code: `struct Noted<T> {
    value: T,
    note: String,
}

fn main() {
    let note = String::from("my lucky number");
    let number = Noted { value: 7, note };
    println!("{}: {}", number.value, number.note);
}`,
        focus: [1],
        seconds: 10,
      },
      {
        text: "For methods, you write `<T>` twice. The first says that `T` is the name of any type. The second says that these methods belong to `Noted<T>`.",
        code: `struct Noted<T> {
    value: T,
    note: String,
}

impl<T> Noted<T> {
    fn change(&mut self, value: T) {
        self.value = value;
    }
}

fn main() {
    let note = String::from("my lucky number");
    let mut number = Noted { value: 7, note };
    number.change(8);
    println!("{}: {}", number.value, number.note);
}`,
        focus: [6, 7, 8, 9, 10],
        seconds: 12,
      },
      {
        text: "Once the gap is filled, it stays that way. This is a `Noted` with a number, so you can't put a text in it. This doesn't compile.",
        code: `struct Noted<T> {
    value: T,
    note: String,
}

impl<T> Noted<T> {
    fn change(&mut self, value: T) {
        self.value = value;
    }
}

fn main() {
    let note = String::from("my lucky number");
    let mut number = Noted { value: 7, note };
    number.change("eight");
    println!("{}: {}", number.value, number.note);
}`,
        focus: [14, 15],
        seconds: 9,
        fails: true,
      },
      {
        text: "You can also write methods for only one type. This `double` exists for a `Noted<i32>`, and not for a `Noted<bool>`.",
        code: `struct Noted<T> {
    value: T,
    note: String,
}

impl Noted<i32> {
    fn double(&mut self) {
        self.value *= 2;
    }
}

fn main() {
    let note = String::from("my lucky number");
    let mut number = Noted { value: 7, note };
    number.double();
    println!("{}: {}", number.value, number.note);
}`,
        focus: [6, 7, 8, 9, 10],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "undo",
    title: "Undo",
    assignment:
      "Many programs have an undo button. Make a type that can do this for any kind of value. Write its `impl` with these functions:\n\n- `Undo::new(value)` starts with a value.\n- `get` returns a reference to the current value.\n- `set` changes the current value, and remembers the old one.\n- `undo` goes back one step, and returns `true`. If there is nothing to go back to, nothing changes, and it returns `false`.\n\nYou can undo as many steps as there are, back to the first value. After an undo, you can `set` a new value again. The checks also use a type that you can't `clone`.\n\nYou can't just move a value out of `self`. `std::mem::replace(&mut self.current, value)` puts a new value there, and returns the old one.",
    starter: `struct Undo<T> {
    current: T,
    old: Vec<T>,
}

fn main() {
    let mut color = Undo::new("red");
    color.set("green");
    color.set("blue");
    color.undo();
    println!("{}", color.get());
}
`,
    solution: `struct Undo<T> {
    current: T,
    old: Vec<T>,
}

impl<T> Undo<T> {
    fn new(value: T) -> Undo<T> {
        Undo { current: value, old: Vec::new() }
    }

    fn get(&self) -> &T {
        &self.current
    }

    fn set(&mut self, value: T) {
        let old = std::mem::replace(&mut self.current, value);
        self.old.push(old);
    }

    fn undo(&mut self) -> bool {
        match self.old.pop() {
            Some(value) => {
                self.current = value;
                true
            }
            None => false,
        }
    }
}

fn main() {
    let mut color = Undo::new("red");
    color.set("green");
    color.set("blue");
    color.undo();
    println!("{}", color.get());
}
`,
    checks: {
      tests: [
        {
          label: "Remembers the current value",
          code: `let mut color = Undo::new("red");
    assert_eq!(color.get(), &"red");
    color.set("green");
    assert_eq!(color.get(), &"green");`,
        },
        {
          label: "Goes back step by step",
          code: `let mut number = Undo::new(1);
    number.set(2);
    number.set(3);
    assert!(number.undo());
    assert_eq!(number.get(), &2);
    assert!(number.undo());
    assert_eq!(number.get(), &1);`,
        },
        {
          label: "Stops at the first value",
          code: `let mut number = Undo::new(1);
    assert!(!number.undo());
    number.set(2);
    assert!(number.undo());
    assert!(!number.undo());
    assert_eq!(number.get(), &1);`,
        },
        {
          label: "Goes on after an undo",
          code: `let mut number = Undo::new(1);
    number.set(2);
    number.undo();
    number.set(5);
    number.set(6);
    number.undo();
    assert_eq!(number.get(), &5);
    number.undo();
    assert_eq!(number.get(), &1);`,
        },
        {
          label: "Works for a type you can't clone",
          code: `struct Drawing(u32);
    let mut drawing = Undo::new(Drawing(1));
    drawing.set(Drawing(2));
    drawing.undo();
    assert_eq!(drawing.get().0, 1);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-promise",
    title: "A promise",
    steps: [
      {
        text: "A trait is a list of functions that a type promises to have. It's like an `interface`. Here, everything that is `Loud` can say which sound it makes.",
        code: `trait Loud {
    fn sound(&self) -> String;
}

struct Dog;

impl Loud for Dog {
    fn sound(&self) -> String {
        String::from("woof")
    }
}

fn main() {
    println!("{}", Dog.sound());
}`,
        focus: [1, 2, 3],
        seconds: 10,
      },
      {
        text: "With `impl Loud for Dog`, the dog keeps that promise. In TypeScript, an object fits if it looks right. In Rust, you always have to say it yourself.",
        code: `trait Loud {
    fn sound(&self) -> String;
}

struct Dog;

impl Loud for Dog {
    fn sound(&self) -> String {
        String::from("woof")
    }
}

fn main() {
    println!("{}", Dog.sound());
}`,
        focus: [7, 8, 9, 10, 11],
        seconds: 10,
      },
      {
        text: "If you forget a function, it doesn't compile. The dog promised to have a `volume` too.",
        code: `trait Loud {
    fn sound(&self) -> String;
    fn volume(&self) -> u32;
}

struct Dog;

impl Loud for Dog {
    fn sound(&self) -> String {
        String::from("woof")
    }
}

fn main() {
    println!("{}", Dog.sound());
}`,
        focus: [3, 8],
        seconds: 7,
        fails: true,
      },
      {
        text: "But a trait can have code of its own. This is a default method: every type gets it for free. It can use the other functions, even if it doesn't know yet what they do.",
        code: `trait Loud {
    fn sound(&self) -> String;
    fn twice(&self) -> String {
        format!("{0} {0}", self.sound())
    }
}

struct Dog;

impl Loud for Dog {
    fn sound(&self) -> String {
        String::from("woof")
    }
}

fn main() {
    println!("{}", Dog.twice());
}`,
        focus: [3, 4, 5, 17],
        seconds: 12,
      },
      {
        text: "A type can still write its own version, and then that one counts. So this dog prints “woof, WOOF”.",
        code: `trait Loud {
    fn sound(&self) -> String;
    fn twice(&self) -> String {
        format!("{0} {0}", self.sound())
    }
}

struct Dog;

impl Loud for Dog {
    fn sound(&self) -> String {
        String::from("woof")
    }
    fn twice(&self) -> String {
        String::from("woof, WOOF")
    }
}

fn main() {
    println!("{}", Dog.twice());
}`,
        focus: [14, 15, 16],
        seconds: 9,
      },
      {
        text: "You can even give your trait to types that exist already, such as `u32`. There's one rule: the trait or the type has to be yours. So nobody can change how `u32` works for others.",
        code: `trait Loud {
    fn sound(&self) -> String;
    fn twice(&self) -> String {
        format!("{0} {0}", self.sound())
    }
}

impl Loud for u32 {
    fn sound(&self) -> String {
        format!("{self}!")
    }
}

fn main() {
    println!("{}", 5.twice());
}`,
        focus: [8, 9, 10, 11, 15],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "museum-tickets",
    title: "Museum tickets",
    assignment:
      "A museum has different tickets, and all of them can be on a receipt. Write the trait `Ticket` and use it for the three structs.\n\nThe trait has two functions that every ticket writes itself:\n\n- `name` returns a `String`.\n- `cents` returns the price as a `u32`.\n\nAnd one with a default: `line` returns a `String` with the name and the price, like `Adult: 12.50`. If the price is 0, it's `Child: free`.\n\nThese are the tickets:\n\n- `Adult` costs 1250.\n- `Child` costs 600, but under 5 it's free.\n- `Group` has the name `Group of 12`. It costs 1000 for each person. From 10 people on, it's 900 for each, and then `line` has something extra: `Group of 12: 108.00 (with guide)`. A group always has at least 1 person.",
    starter: `struct Adult;

struct Child {
    age: u32,
}

struct Group {
    people: u32,
}

fn main() {
    println!("{}", Adult.line());
    println!("{}", Child { age: 3 }.line());
    println!("{}", Group { people: 12 }.line());
}
`,
    solution: `trait Ticket {
    fn name(&self) -> String;
    fn cents(&self) -> u32;

    fn line(&self) -> String {
        match self.cents() {
            0 => format!("{}: free", self.name()),
            cents => format!("{}: {}.{:02}", self.name(), cents / 100, cents % 100),
        }
    }
}

struct Adult;

struct Child {
    age: u32,
}

struct Group {
    people: u32,
}

impl Ticket for Adult {
    fn name(&self) -> String {
        String::from("Adult")
    }

    fn cents(&self) -> u32 {
        1250
    }
}

impl Ticket for Child {
    fn name(&self) -> String {
        String::from("Child")
    }

    fn cents(&self) -> u32 {
        if self.age < 5 { 0 } else { 600 }
    }
}

impl Ticket for Group {
    fn name(&self) -> String {
        format!("Group of {}", self.people)
    }

    fn cents(&self) -> u32 {
        if self.people >= 10 { self.people * 900 } else { self.people * 1000 }
    }

    fn line(&self) -> String {
        let euros = self.cents() as f64 / 100.0;
        let guide = if self.people >= 10 { " (with guide)" } else { "" };
        format!("{}: {euros:.2}{guide}", self.name())
    }
}

fn main() {
    println!("{}", Adult.line());
    println!("{}", Child { age: 3 }.line());
    println!("{}", Group { people: 12 }.line());
}
`,
    checks: {
      tests: [
        {
          label: "Knows the prices",
          code: `assert_eq!(Adult.cents(), 1250);
    assert_eq!(Child { age: 4 }.cents(), 0);
    assert_eq!(Child { age: 5 }.cents(), 600);
    assert_eq!(Group { people: 9 }.cents(), 9000);
    assert_eq!(Group { people: 10 }.cents(), 9000);`,
        },
        {
          label: "Writes a line for adults and children",
          code: `assert_eq!(Adult.line(), "Adult: 12.50");
    assert_eq!(Child { age: 7 }.line(), "Child: 6.00");
    assert_eq!(Child { age: 0 }.line(), "Child: free");`,
        },
        {
          label: "Adds the guide for large groups only",
          code: `assert_eq!(Group { people: 9 }.line(), "Group of 9: 90.00");
    assert_eq!(Group { people: 10 }.line(), "Group of 10: 90.00 (with guide)");
    assert_eq!(Group { people: 12 }.line(), "Group of 12: 108.00 (with guide)");`,
        },
        {
          label: "Has a default for new tickets",
          code: `struct Dog(u32);
    impl Ticket for Dog {
        fn name(&self) -> String {
            String::from("Dog")
        }
        fn cents(&self) -> u32 {
            self.0
        }
    }
    assert_eq!(Dog(305).line(), "Dog: 3.05");
    assert_eq!(Dog(0).line(), "Dog: free");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "asking-for-more",
    title: "Asking for more",
    steps: [
      {
        text: "Back to `T`. This looks for the largest value of a list. It doesn't compile, because not every type has a larger and a smaller one.",
        code: `fn main() {
    println!("{}", largest(&[4, 15, 8]));
}

fn largest<T>(list: &[T]) -> &T {
    let mut best = &list[0];
    for item in list {
        if item > best {
            best = item;
        }
    }
    best
}`,
        focus: [5, 8],
        seconds: 9,
        fails: true,
      },
      {
        text: "So you ask for that. `T: PartialOrd` is a bound: any type is fine, as long as it has this trait. `PartialOrd` is the trait behind `<` and `>`.",
        code: `fn main() {
    println!("{}", largest(&[4, 15, 8]));
}

fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut best = &list[0];
    for item in list {
        if item > best {
            best = item;
        }
    }
    best
}`,
        focus: [5, 8],
        seconds: 11,
      },
      {
        text: "Now it works for everything that you can compare, such as decimal numbers and texts. For a text, larger means later in the alphabet.",
        code: `fn main() {
    println!("{}", largest(&[4, 15, 8]));
    println!("{}", largest(&[0.5, 0.25]));
    println!("{}", largest(&["pear", "apple"]));
}

fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut best = &list[0];
    for item in list {
        if item > best {
            best = item;
        }
    }
    best
}`,
        focus: [2, 3, 4],
        seconds: 9,
      },
      {
        text: "You can ask for more traits with a `+`. `Display` is needed to print the value with `{}`.",
        code: `use std::fmt::Display;

fn main() {
    println!("{}", largest(&[4, 15, 8]));
}

fn largest<T: PartialOrd + Display>(list: &[T]) -> &T {
    let mut best = &list[0];
    for item in list {
        if item > best {
            best = item;
            println!("{best} is larger");
        }
    }
    best
}`,
        focus: [1, 7, 12],
        seconds: 9,
      },
      {
        text: "If it gets long, put the bounds behind `where`. It means exactly the same, and the first line stays easy to read.",
        code: `use std::fmt::Display;

fn main() {
    println!("{}", largest(&[4, 15, 8]));
}

fn largest<T>(list: &[T]) -> &T
where
    T: PartialOrd + Display,
{
    let mut best = &list[0];
    for item in list {
        if item > best {
            best = item;
            println!("{best} is larger");
        }
    }
    best
}`,
        focus: [7, 8, 9, 10],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "gold-and-silver",
    title: "Gold and silver",
    assignment:
      "Write `top_two`. It returns references to the largest and the second largest value of a list, in that order. It should work for every type that you can compare: whole numbers, decimal numbers, texts, and types of your own.\n\n- If the largest value is in there twice, it's first and second: `[7, 3, 7]` gives `Some((&7, &7))`.\n- With fewer than two values, return `None`.\n\nThe signature still needs something. You can't use `sort`, because it doesn't work for an `f64`. And don't ask for more than you need: the checks have a type that you can only compare, and not `clone` or print.",
    starter: `fn main() {
    println!("{:?}", top_two(&[3, 9, 4, 7]));
    println!("{:?}", top_two(&["pear", "apple", "plum"]));
}

fn top_two<T>(list: &[T]) -> Option<(&T, &T)> {
    todo!()
}
`,
    solution: `fn main() {
    println!("{:?}", top_two(&[3, 9, 4, 7]));
    println!("{:?}", top_two(&["pear", "apple", "plum"]));
}

fn top_two<T: PartialOrd>(list: &[T]) -> Option<(&T, &T)> {
    let [a, b, rest @ ..] = list else {
        return None;
    };
    let (mut first, mut second) = if b > a { (b, a) } else { (a, b) };
    for item in rest {
        if item > first {
            second = first;
            first = item;
        } else if item > second {
            second = item;
        }
    }
    Some((first, second))
}
`,
    checks: {
      tests: [
        {
          label: "Finds the two largest, wherever they are",
          code: `assert_eq!(top_two(&[3, 9, 4, 7]), Some((&9, &7)));
    assert_eq!(top_two(&[9, 7, 1]), Some((&9, &7)));
    assert_eq!(top_two(&[1, 7, 9]), Some((&9, &7)));
    assert_eq!(top_two(&[-5, -2, -9]), Some((&-2, &-5)));`,
        },
        {
          label: "Allows the same value twice",
          code: `assert_eq!(top_two(&[7, 3, 7]), Some((&7, &7)));
    assert_eq!(top_two(&[2, 2]), Some((&2, &2)));`,
        },
        {
          label: "Works for decimal numbers and texts",
          code: `assert_eq!(top_two(&[0.5, 2.5, 1.5]), Some((&2.5, &1.5)));
    assert_eq!(top_two(&["pear", "apple", "plum"]), Some((&"plum", &"pear")));`,
        },
        {
          label: "Works for a type you can only compare",
          code: `#[derive(PartialEq, PartialOrd)]
    struct Weight(u32);
    let list = [Weight(1), Weight(3), Weight(2)];
    let (first, second) = top_two(&list).expect("Got None for three values");
    assert_eq!((first.0, second.0), (3, 2));`,
        },
        {
          label: "Needs at least two values",
          code: `assert_eq!(top_two::<i32>(&[]), None);
    assert_eq!(top_two(&[5]), None);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "different-types-together",
    title: "Different types together",
    steps: [
      {
        text: "There's a short way to write a bound: `&impl Loud` is a reference to any type that is `Loud`. It's the same as `<T: Loud>` with a `&T`.",
        code: `trait Loud {
    fn sound(&self) -> &str;
}

struct Dog;
struct Duck;
impl Loud for Dog {
    fn sound(&self) -> &str { "woof" }
}
impl Loud for Duck {
    fn sound(&self) -> &str { "quack" }
}

fn main() {
    listen(&Dog);
    listen(&Duck);
}

fn listen(animal: &impl Loud) {
    println!("{}", animal.sound());
}`,
        focus: [15, 16, 19],
        seconds: 11,
      },
      {
        text: "Now we want both in one list. A `Vec` has one type for all its values, and a `Dog` isn't a `Duck`. So this doesn't compile.",
        code: `trait Loud {
    fn sound(&self) -> &str;
}

struct Dog;
struct Duck;
impl Loud for Dog {
    fn sound(&self) -> &str { "woof" }
}
impl Loud for Duck {
    fn sound(&self) -> &str { "quack" }
}

fn main() {
    let farm = vec![Dog, Duck];
    for animal in &farm {
        println!("{}", animal.sound());
    }
}`,
        focus: [15],
        seconds: 9,
        fails: true,
      },
      {
        text: "`dyn Loud` is some type that is `Loud`, and you only find out which one while the program runs. It has no fixed size, so it goes in a `Box`: a value on the heap that you own.",
        code: `trait Loud {
    fn sound(&self) -> &str;
}

struct Dog;
struct Duck;
impl Loud for Dog {
    fn sound(&self) -> &str { "woof" }
}
impl Loud for Duck {
    fn sound(&self) -> &str { "quack" }
}

fn main() {
    let farm: Vec<Box<dyn Loud>> =
        vec![Box::new(Dog), Box::new(Duck)];
    for animal in &farm {
        println!("{}", animal.sound());
    }
}`,
        focus: [15, 16],
        seconds: 13,
      },
      {
        text: "With each `Box` comes a small table with the functions of that type. `sound` is looked up in there. That's called dynamic dispatch, and it takes a tiny bit of time.",
        code: `trait Loud {
    fn sound(&self) -> &str;
}

struct Dog;
struct Duck;
impl Loud for Dog {
    fn sound(&self) -> &str { "woof" }
}
impl Loud for Duck {
    fn sound(&self) -> &str { "quack" }
}

fn main() {
    let farm: Vec<Box<dyn Loud>> =
        vec![Box::new(Dog), Box::new(Duck)];
    for animal in &farm {
        println!("{}", animal.sound());
    }
}`,
        focus: [17, 18],
        seconds: 11,
      },
      {
        text: "If you only borrow, you don't need a `Box`. `&dyn Loud` works too. So use `impl` or `T` if the type is known, and `dyn` if you want to mix types.",
        code: `trait Loud {
    fn sound(&self) -> &str;
}

struct Dog;
struct Duck;
impl Loud for Dog {
    fn sound(&self) -> &str { "woof" }
}
impl Loud for Duck {
    fn sound(&self) -> &str { "quack" }
}

fn main() {
    let farm: [&dyn Loud; 2] = [&Dog, &Duck];
    for animal in farm {
        println!("{}", animal.sound());
    }
}`,
        focus: [15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "message-filters",
    title: "Message filters",
    assignment:
      'A chat app changes messages before it shows them. Everything that can do that is a `Filter`. Write `apply` for these four:\n\n- `Shout` makes all letters capitals. `text.to_uppercase()` does that.\n- `Hide("darn")` puts a `*` in place of every letter of that word, wherever it is in the text: `oh darn` becomes `oh ****`. `text.replace(from, to)` helps, and `"*".repeat(3)` gives `***`. Count letters, not bytes. The word is never empty.\n- `Chain` has a list of filters. It uses them one after the other, and each gets the result of the one before. Without filters, the text stays the same.\n- `Longer { than, filter }` only uses its filter if the text has more than `than` letters. Otherwise, the text stays the same.\n\nFilters can be inside each other: a `Chain` can have a `Longer` with another `Chain` in it. You don\'t have to do anything special for that.',
    starter: `trait Filter {
    fn apply(&self, text: &str) -> String;
}

struct Shout;

struct Hide(String);

struct Chain(Vec<Box<dyn Filter>>);

struct Longer {
    than: usize,
    filter: Box<dyn Filter>,
}

impl Filter for Shout {
    fn apply(&self, text: &str) -> String {
        todo!()
    }
}

fn main() {
    println!("{}", Shout.apply("hello"));

    // Try these when you're ready:
    // let hide = Hide(String::from("darn"));
    // let shout = Longer { than: 10, filter: Box::new(Shout) };
    // let filters = Chain(vec![Box::new(hide), Box::new(shout)]);
    // println!("{}", filters.apply("oh darn"));
    // println!("{}", filters.apply("oh darn it all"));
}
`,
    solution: `trait Filter {
    fn apply(&self, text: &str) -> String;
}

struct Shout;

struct Hide(String);

struct Chain(Vec<Box<dyn Filter>>);

struct Longer {
    than: usize,
    filter: Box<dyn Filter>,
}

impl Filter for Shout {
    fn apply(&self, text: &str) -> String {
        text.to_uppercase()
    }
}

impl Filter for Hide {
    fn apply(&self, text: &str) -> String {
        let stars = "*".repeat(self.0.chars().count());
        text.replace(&self.0, &stars)
    }
}

impl Filter for Chain {
    fn apply(&self, text: &str) -> String {
        let mut result = String::from(text);
        for filter in &self.0 {
            result = filter.apply(&result);
        }
        result
    }
}

impl Filter for Longer {
    fn apply(&self, text: &str) -> String {
        if text.chars().count() > self.than {
            self.filter.apply(text)
        } else {
            String::from(text)
        }
    }
}

fn main() {
    println!("{}", Shout.apply("hello"));

    // Try these when you're ready:
    let hide = Hide(String::from("darn"));
    let shout = Longer { than: 10, filter: Box::new(Shout) };
    let filters = Chain(vec![Box::new(hide), Box::new(shout)]);
    println!("{}", filters.apply("oh darn"));
    println!("{}", filters.apply("oh darn it all"));
}
`,
    checks: {
      tests: [
        {
          label: "Shouts and hides",
          code: `assert_eq!(Shout.apply("Hi you"), "HI YOU");
    let hide = Hide("darn".into());
    assert_eq!(hide.apply("darn, oh darned"), "****, oh ****ed");
    assert_eq!(hide.apply("fine"), "fine");`,
        },
        {
          label: "Hides letters, not bytes",
          code: `assert_eq!(Hide("zoë".into()).apply("hi zoë"), "hi ***");`,
        },
        {
          label: "Chains filters in the right order",
          code: `let first = Chain(vec![Box::new(Hide("a".into())), Box::new(Shout)]);
    assert_eq!(first.apply("banana"), "B*N*N*");
    let last = Chain(vec![Box::new(Shout), Box::new(Hide("a".into()))]);
    assert_eq!(last.apply("banana"), "BANANA");
    assert_eq!(Chain(vec![]).apply("Same"), "Same");`,
        },
        {
          label: "Only changes longer texts",
          code: `let filter = Longer { than: 3, filter: Box::new(Shout) };
    assert_eq!(filter.apply("abc"), "abc");
    assert_eq!(filter.apply("abcd"), "ABCD");
    assert_eq!(filter.apply("zoë"), "zoë");`,
        },
        {
          label: "Works with filters inside filters",
          code: `let inner = Chain(vec![Box::new(Shout), Box::new(Hide("B".into()))]);
    let longer = Longer { than: 2, filter: Box::new(inner) };
    let filter = Chain(vec![Box::new(Hide("x".into())), Box::new(longer)]);
    assert_eq!(filter.apply("abx"), "A**");
    assert_eq!(filter.apply("bx"), "b*");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "operators-are-traits",
    title: "Operators are traits",
    steps: [
      {
        text: "You can't just add two of your own types. Rust doesn't know what that means, so this doesn't compile.",
        code: `struct Money {
    cents: u32,
}

fn main() {
    let tea = Money { cents: 250 };
    let cake = Money { cents: 400 };
    let total = tea + cake;
    println!("{}", total.cents);
}`,
        focus: [8],
        seconds: 8,
        fails: true,
      },
      {
        text: "But `+` is a trait: `Add`. With `add`, you say what happens. `self` is the left side, and `other` is the right side.",
        code: `use std::ops::Add;

struct Money {
    cents: u32,
}

impl Add for Money {
    type Output = Money;
    fn add(self, other: Money) -> Money {
        Money { cents: self.cents + other.cents }
    }
}

fn main() {
    let tea = Money { cents: 250 };
    let cake = Money { cents: 400 };
    let total = tea + cake;
    println!("{}", total.cents);
}`,
        focus: [1, 7, 9, 10, 17],
        seconds: 10,
      },
      {
        text: "`type Output` is an associated type: a type that the trait leaves open, and you fill in. Two times `Money` gives `Money`. But two dates minus each other could give a number of days.",
        code: `use std::ops::Add;

struct Money {
    cents: u32,
}

impl Add for Money {
    type Output = Money;
    fn add(self, other: Money) -> Money {
        Money { cents: self.cents + other.cents }
    }
}

fn main() {
    let tea = Money { cents: 250 };
    let cake = Money { cents: 400 };
    let total = tea + cake;
    println!("{}", total.cents);
}`,
        focus: [8],
        seconds: 13,
      },
      {
        text: "`add` takes `self`, so adding moves both values. For something small like this, derive `Clone` and `Copy`. Then you can use `tea` again.",
        code: `use std::ops::Add;

#[derive(Clone, Copy)]
struct Money {
    cents: u32,
}

impl Add for Money {
    type Output = Money;
    fn add(self, other: Money) -> Money {
        Money { cents: self.cents + other.cents }
    }
}

fn main() {
    let tea = Money { cents: 250 };
    let cake = Money { cents: 400 };
    let total = tea + cake + tea;
    println!("{}", total.cents);
}`,
        focus: [3, 18],
        seconds: 10,
      },
      {
        text: "`==` is `PartialEq`, and `<` is `PartialOrd`. You can derive those. With more fields, it compares the first one first, and only looks at the next if they're equal.",
        code: `use std::ops::Add;

#[derive(Clone, Copy, PartialEq, PartialOrd)]
struct Money {
    cents: u32,
}

impl Add for Money {
    type Output = Money;
    fn add(self, other: Money) -> Money {
        Money { cents: self.cents + other.cents }
    }
}

fn main() {
    let tea = Money { cents: 250 };
    let cake = Money { cents: 400 };
    println!("{}", tea + tea > cake);
}`,
        focus: [3, 18],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "lap-times",
    title: "Lap times",
    assignment:
      "A runner writes down lap times in minutes and seconds. Make `Time` easy to work with:\n\n- `a + b` adds two times. The seconds stay below 60, so 1:40 plus 0:35 is 2:15.\n- `a * 3` is three times as long. The trait is `std::ops::Mul`. The right side is another type here, so you write `impl Mul<u32> for Time`.\n- `a < b` is true if `a` is faster. The `struct` derives `PartialOrd` already, but something is wrong: it says that 2:10 is faster than 1:50.\n- `{}` shows it like `2:05`.\n\nThen fill in `fastest`, which gives the fastest lap, or `None` if there are no laps.\n\nYou may change the `struct`, as long as it keeps these two fields.",
    starter: `#[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
struct Time {
    seconds: u32,
    minutes: u32,
}

fn main() {
    let laps = [
        Time { minutes: 2, seconds: 10 },
        Time { minutes: 1, seconds: 50 },
    ];
    println!("Is 2:10 faster? {}", laps[0] < laps[1]);
    println!("{:?}", fastest(&laps));

    // Try these when you're ready:
    // println!("{}", laps[0] + laps[1]);
    // println!("{}", laps[1] * 3);
}

fn fastest(laps: &[Time]) -> Option<Time> {
    todo!()
}
`,
    solution: `use std::fmt;
use std::ops::{Add, Mul};

#[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
struct Time {
    minutes: u32,
    seconds: u32,
}

impl Time {
    fn from_seconds(seconds: u32) -> Time {
        Time { minutes: seconds / 60, seconds: seconds % 60 }
    }

    fn total(self) -> u32 {
        self.minutes * 60 + self.seconds
    }
}

impl Add for Time {
    type Output = Time;

    fn add(self, other: Time) -> Time {
        Time::from_seconds(self.total() + other.total())
    }
}

impl Mul<u32> for Time {
    type Output = Time;

    fn mul(self, times: u32) -> Time {
        Time::from_seconds(self.total() * times)
    }
}

impl fmt::Display for Time {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}:{:02}", self.minutes, self.seconds)
    }
}

fn main() {
    let laps = [
        Time { minutes: 2, seconds: 10 },
        Time { minutes: 1, seconds: 50 },
    ];
    println!("Is 2:10 faster? {}", laps[0] < laps[1]);
    println!("{:?}", fastest(&laps));

    // Try these when you're ready:
    println!("{}", laps[0] + laps[1]);
    println!("{}", laps[1] * 3);
}

fn fastest(laps: &[Time]) -> Option<Time> {
    let mut best = *laps.first()?;
    for lap in laps {
        if *lap < best {
            best = *lap;
        }
    }
    Some(best)
}
`,
    checks: {
      tests: [
        {
          label: "Adds times",
          code: `let time = |minutes, seconds| Time { minutes, seconds };
    assert_eq!(time(1, 40) + time(0, 35), time(2, 15));
    assert_eq!(time(1, 20) + time(2, 5), time(3, 25));
    assert_eq!(time(0, 30) + time(0, 30), time(1, 0));`,
        },
        {
          label: "Multiplies a time",
          code: `let time = |minutes, seconds| Time { minutes, seconds };
    assert_eq!(time(1, 50) * 3, time(5, 30));
    assert_eq!(time(0, 59) * 10, time(9, 50));
    assert_eq!(time(1, 50) * 0, time(0, 0));`,
        },
        {
          label: "Knows which time is faster",
          code: `let time = |minutes, seconds| Time { minutes, seconds };
    assert!(time(1, 50) < time(2, 10), "1:50 should be faster than 2:10");
    assert!(time(1, 50) < time(1, 51), "1:50 should be faster than 1:51");`,
        },
        {
          label: "Shows a time",
          code: `assert_eq!(Time { minutes: 2, seconds: 5 }.to_string(), "2:05");
    assert_eq!(Time { minutes: 12, seconds: 30 }.to_string(), "12:30");`,
        },
        {
          label: "Finds the fastest lap",
          code: `let time = |minutes, seconds| Time { minutes, seconds };
    let laps = [time(2, 10), time(1, 50), time(3, 1)];
    assert_eq!(fastest(&laps), Some(time(1, 50)));
    assert_eq!(fastest(&[]), None);`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "running-totals",
    title: "Running totals",
    assignment:
      "Fill in `running`. It gives a list with the total so far at each place, so `[5, 2, 10]` becomes `[5, 7, 17]`. An empty list stays empty.\n\nIt should work for everything that you can add up: whole numbers, decimal numbers, and types of your own. So you need bounds. The type has to be `Copy`, and you have to be able to use `+`.\n\n`T: Add` alone isn't enough. That says you can add two of them, but not what comes out. With `Add<Output = T>`, you ask for a type where that's a `T` again.\n\nThere's no 0 that fits every type, so you have to start with something else.",
    starter: `use std::ops::Add;

fn main() {
    println!("{:?}", running(&[5, 2, 10]));
    println!("{:?}", running(&[0.5, 0.25]));
}

fn running<T>(list: &[T]) -> Vec<T> {
    todo!()
}
`,
    solution: `use std::ops::Add;

fn main() {
    println!("{:?}", running(&[5, 2, 10]));
    println!("{:?}", running(&[0.5, 0.25]));
}

fn running<T>(list: &[T]) -> Vec<T>
where
    T: Add<Output = T> + Copy,
{
    let [first, rest @ ..] = list else {
        return Vec::new();
    };
    let mut total = *first;
    let mut totals = vec![total];
    for item in rest {
        total = total + *item;
        totals.push(total);
    }
    totals
}
`,
    checks: {
      tests: [
        {
          label: "Adds up whole numbers",
          code: `assert_eq!(running(&[5, 2, 10]), [5, 7, 17]);
    assert_eq!(running(&[3, -4, 1]), [3, -1, 0]);`,
        },
        {
          label: "Works for decimal numbers",
          code: `assert_eq!(running(&[0.5, 0.25, 1.0]), [0.5, 0.75, 1.75]);`,
        },
        {
          label: "Works for a type of your own",
          code: `#[derive(Debug, Clone, Copy, PartialEq)]
    struct Step(i32, i32);
    impl Add for Step {
        type Output = Step;
        fn add(self, other: Step) -> Step {
            Step(self.0 + other.0, self.1 + other.1)
        }
    }
    let path = running(&[Step(1, 0), Step(0, 2), Step(-1, 1)]);
    assert_eq!(path, [Step(1, 0), Step(1, 2), Step(0, 3)]);`,
        },
        {
          label: "Works with one value and with none",
          code: `assert_eq!(running(&[8]), [8]);
    assert!(running::<i32>(&[]).is_empty());`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "for-every-type-at-once",
    title: "For every type at once",
    steps: [
      {
        text: "You can add your own method to a number, with a trait. `5.shout()` gives “5!”.",
        code: `trait Shout {
    fn shout(&self) -> String;
}

impl Shout for i32 {
    fn shout(&self) -> String {
        format!("{self}!")
    }
}

fn main() {
    println!("{}", 5.shout());
}`,
        focus: [5, 6, 7, 12],
        seconds: 7,
      },
      {
        text: "For a letter, you'd write exactly the same code again. And then for texts, decimal numbers, and so on.",
        code: `trait Shout {
    fn shout(&self) -> String;
}

impl Shout for i32 {
    fn shout(&self) -> String {
        format!("{self}!")
    }
}

impl Shout for char {
    fn shout(&self) -> String {
        format!("{self}!")
    }
}

fn main() {
    println!("{} {}", 5.shout(), 'a'.shout());
}`,
        focus: [11, 12, 13],
        seconds: 8,
      },
      {
        text: "This says: for every type `T` that is `Display`, here is `Shout`. That's a blanket implementation. One `impl`, and everything you can print can shout.",
        code: `use std::fmt::Display;

trait Shout {
    fn shout(&self) -> String;
}

impl<T: Display> Shout for T {
    fn shout(&self) -> String {
        format!("{self}!")
    }
}

fn main() {
    println!("{} {}", 5.shout(), 'a'.shout());
}`,
        focus: [1, 7, 8, 9],
        seconds: 11,
      },
      {
        text: "Rust's own library does this too. Every type with `Display` has `to_string`, because of one `impl` like this. So your own types get it for free.",
        code: `use std::fmt::Display;

trait Shout {
    fn shout(&self) -> String;
}

impl<T: Display> Shout for T {
    fn shout(&self) -> String {
        self.to_string().to_uppercase() + "!"
    }
}

fn main() {
    println!("{} {}", 5.shout(), 'a'.shout());
}`,
        focus: [9],
        seconds: 11,
      },
      {
        text: "There can only be one implementation for each type. A `char` is `Display`, so it already has `Shout`, and Rust wouldn't know which to take. This doesn't compile.",
        code: `use std::fmt::Display;

trait Shout {
    fn shout(&self) -> String;
}

impl<T: Display> Shout for T {
    fn shout(&self) -> String {
        self.to_string().to_uppercase() + "!"
    }
}

impl Shout for char {
    fn shout(&self) -> String {
        format!("{self}!")
    }
}

fn main() {
    println!("{} {}", 5.shout(), 'a'.shout());
}`,
        focus: [7, 13],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "in-a-frame",
    title: "In a frame",
    assignment:
      "Write a trait `Framed` with one function, `framed`. It returns a `String` with a frame around the value. It should work for **everything that you can print** with `{}`, so `42.framed()` gives:\n\n```\n+----+\n| 42 |\n+----+\n```\n\nThe text can have more lines. Then the frame is as wide as the longest one:\n\n```\n+-------+\n| Hello |\n| you   |\n+-------+\n```\n\n- There's always one space between the frame and the longest line.\n- Count letters, not bytes, so that `é` doesn't make the frame too wide.\n- There's no new line at the end.\n- An empty text gives a frame without lines in between: `+--+` and again `+--+`.\n\n`text.lines()` gives the lines, and `\"-\".repeat(4)` gives `----`. You know `{line:<8}`. With a dollar sign, the number comes from a variable: `{line:<width$}`.",
    starter: `fn main() {
    println!("{}", 42.framed());
    println!("{}", "Hello\\nyou".framed());
}
`,
    solution: `use std::fmt::Display;

trait Framed {
    fn framed(&self) -> String;
}

impl<T: Display> Framed for T {
    fn framed(&self) -> String {
        let text = self.to_string();
        let mut width = 0;
        for line in text.lines() {
            width = width.max(line.chars().count());
        }

        let border = format!("+-{}-+", "-".repeat(width));
        let mut result = format!("{border}\\n");
        for line in text.lines() {
            result.push_str(&format!("| {line:<width$} |\\n"));
        }
        result + &border
    }
}

fn main() {
    println!("{}", 42.framed());
    println!("{}", "Hello\\nyou".framed());
}
`,
    checks: {
      tests: [
        {
          label: "Frames numbers and texts",
          code: `assert_eq!(42.framed(), "+----+\\n| 42 |\\n+----+");
    assert_eq!("tea".framed(), "+-----+\\n| tea |\\n+-----+");
    assert_eq!(String::from("x").framed(), "+---+\\n| x |\\n+---+");`,
        },
        {
          label: "Works for everything you can print",
          code: `struct Cat;
    impl std::fmt::Display for Cat {
        fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
            write!(f, "meow")
        }
    }
    assert_eq!(Cat.framed(), "+------+\\n| meow |\\n+------+");
    assert_eq!(true.framed(), "+------+\\n| true |\\n+------+");
    assert_eq!(2.5.framed(), "+-----+\\n| 2.5 |\\n+-----+");`,
        },
        {
          label: "Lines up more lines",
          code: `assert_eq!(
        "Hello\\nyou".framed(),
        "+-------+\\n| Hello |\\n| you   |\\n+-------+"
    );
    assert_eq!("a\\n\\nbcd".framed(), "+-----+\\n| a   |\\n|     |\\n| bcd |\\n+-----+");`,
        },
        {
          label: "Counts letters, not bytes",
          code: `assert_eq!("café".framed(), "+------+\\n| café |\\n+------+");`,
        },
        {
          label: "Works for an empty text",
          code: `assert_eq!("".framed(), "+--+\\n+--+");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "built-from-other-types",
    title: "Built from other types",
    steps: [
      {
        text: "Everything with this trait can say how heavy it is. An apple is easy: 150 grams.",
        code: `trait Weight {
    fn grams(&self) -> u32;
}

struct Apple;
impl Weight for Apple {
    fn grams(&self) -> u32 { 150 }
}

fn main() {
    println!("{}", Apple.grams());
}`,
        focus: [1, 2, 3, 6, 7, 8],
        seconds: 7,
      },
      {
        text: "What about a list? We don't know what's in it. But if we can weigh one, we can weigh them all. So: a `Vec<T>` has a `Weight`, if `T` has one.",
        code: `trait Weight {
    fn grams(&self) -> u32;
}

struct Apple;
impl Weight for Apple {
    fn grams(&self) -> u32 { 150 }
}

impl<T: Weight> Weight for Vec<T> {
    fn grams(&self) -> u32 {
        let mut total = 0;
        for item in self {
            total += item.grams();
        }
        total
    }
}

fn main() {
    println!("{}", vec![Apple, Apple].grams());
}`,
        focus: [10, 13, 14, 21],
        seconds: 12,
      },
      {
        text: "And now something nice happens. A `Vec<Apple>` has a `Weight`, so a list of those has one too. This prints 450. You get every depth for free.",
        code: `trait Weight {
    fn grams(&self) -> u32;
}

struct Apple;
impl Weight for Apple {
    fn grams(&self) -> u32 { 150 }
}

impl<T: Weight> Weight for Vec<T> {
    fn grams(&self) -> u32 {
        let mut total = 0;
        for item in self {
            total += item.grams();
        }
        total
    }
}

fn main() {
    let bags = vec![vec![Apple], vec![Apple, Apple]];
    println!("{}", bags.grams());
}`,
        focus: [10, 21, 22],
        seconds: 11,
      },
      {
        text: "A list of texts has no weight, because a text has none. This doesn't compile. In JavaScript, you'd get a strange answer or an error while it runs.",
        code: `trait Weight {
    fn grams(&self) -> u32;
}

struct Apple;
impl Weight for Apple {
    fn grams(&self) -> u32 { 150 }
}

impl<T: Weight> Weight for Vec<T> {
    fn grams(&self) -> u32 {
        let mut total = 0;
        for item in self {
            total += item.grams();
        }
        total
    }
}

fn main() {
    let bags = vec!["one apple", "two apples"];
    println!("{}", bags.grams());
}`,
        focus: [21, 22],
        seconds: 10,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "write-json",
    title: "Write JSON",
    assignment:
      '`JSON.stringify` works for almost everything. Make your own, with a trait. Write `to_json` for these types:\n\n- `bool` and `i32`: `true` and `-5`.\n- `&str`: the text between double quotes. If there\'s a `"` or a `\\` in the text, put a `\\` in front of it.\n- `Option<T>`: `null` for `None`, and otherwise just the value inside.\n- `Vec<T>`: `[1,2,3]`, with commas and no spaces.\n- `BTreeMap<&str, T>`: `{"a":1,"b":2}`. The keys follow the same rules as texts.\n\nThe last three should work for every `T` that has `to_json` itself. So `vec![Some(1), None]` gives `[1,null]`.\n\nIn a Rust text, you write a double quote as `\\"` and a backslash as `\\\\`. And in `format!`, a brace that you want to see has to be there twice: `{{`.',
    starter: `use std::collections::BTreeMap;

trait ToJson {
    fn to_json(&self) -> String;
}

impl ToJson for bool {
    fn to_json(&self) -> String {
        todo!()
    }
}

fn main() {
    println!("{}", true.to_json());

    // Try these when you're ready:
    // println!("{}", vec![Some(1), None].to_json());
    // let words = BTreeMap::from([("hi", vec!["a \\"b\\""])]);
    // println!("{}", words.to_json());
}
`,
    solution: `use std::collections::BTreeMap;

trait ToJson {
    fn to_json(&self) -> String;
}

impl ToJson for bool {
    fn to_json(&self) -> String {
        self.to_string()
    }
}

impl ToJson for i32 {
    fn to_json(&self) -> String {
        self.to_string()
    }
}

impl ToJson for &str {
    fn to_json(&self) -> String {
        let mut result = String::from("\\"");
        for letter in self.chars() {
            if letter == '"' || letter == '\\\\' {
                result.push('\\\\');
            }
            result.push(letter);
        }
        result.push('"');
        result
    }
}

impl<T: ToJson> ToJson for Option<T> {
    fn to_json(&self) -> String {
        match self {
            Some(value) => value.to_json(),
            None => String::from("null"),
        }
    }
}

impl<T: ToJson> ToJson for Vec<T> {
    fn to_json(&self) -> String {
        let mut items = Vec::new();
        for item in self {
            items.push(item.to_json());
        }
        format!("[{}]", items.join(","))
    }
}

impl<T: ToJson> ToJson for BTreeMap<&str, T> {
    fn to_json(&self) -> String {
        let mut items = Vec::new();
        for (key, value) in self {
            items.push(format!("{}:{}", key.to_json(), value.to_json()));
        }
        format!("{{{}}}", items.join(","))
    }
}

fn main() {
    println!("{}", true.to_json());

    // Try these when you're ready:
    println!("{}", vec![Some(1), None].to_json());
    let words = BTreeMap::from([("hi", vec!["a \\"b\\""])]);
    println!("{}", words.to_json());
}
`,
    checks: {
      tests: [
        {
          label: "Writes simple values",
          code: `assert_eq!(true.to_json(), "true");
    assert_eq!((-5).to_json(), "-5");
    assert_eq!("hello".to_json(), "\\"hello\\"");
    assert_eq!("".to_json(), "\\"\\"");`,
        },
        {
          label: "Marks quotes and backslashes in a text",
          code: `assert_eq!(r#"say "hi""#.to_json(), r#""say \\"hi\\"""#);
    assert_eq!(r"C:\\temp".to_json(), r#""C:\\\\temp""#);
    assert_eq!(r#"\\""#.to_json(), r#""\\\\\\"""#);`,
        },
        {
          label: "Writes lists and options",
          code: `assert_eq!(vec![1, 2, 3].to_json(), "[1,2,3]");
    assert_eq!(vec![Some(1), None].to_json(), "[1,null]");
    assert_eq!(Some("a").to_json(), "\\"a\\"");
    assert_eq!(Vec::<bool>::new().to_json(), "[]");`,
        },
        {
          label: "Writes maps",
          code: `let map = BTreeMap::from([("b", 2), ("a", 1)]);
    assert_eq!(map.to_json(), r#"{"a":1,"b":2}"#);
    let map = BTreeMap::from([(r#"a "b""#, true)]);
    assert_eq!(map.to_json(), r#"{"a \\"b\\"":true}"#);
    assert_eq!(BTreeMap::<&str, i32>::new().to_json(), "{}");`,
        },
        {
          label: "Writes everything inside everything",
          code: `let map = BTreeMap::from([
        ("x", vec![Some(vec![true, false]), None]),
        ("y", vec![]),
    ]);
    assert_eq!(vec![map].to_json(), r#"[{"x":[[true,false],null],"y":[]}]"#);`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-scoreboard",
    title: "The scoreboard",
    assignment:
      "The last one. You make a scoreboard that works for any game, and for any kind of name.\n\n**The trait `Score`** is there already, but its functions are empty. `trait Score: Copy + PartialOrd + Display` means that only a type with those three can be a `Score`. So inside the trait, you can use them.\n\n- `plus` adds two scores. Every score writes that itself.\n- `beats` says if a score is better than another one. By default, the higher one is better.\n\nWrite it for two types. A `u32` is just points. `Strokes` is for golf: it shows as `71 strokes`, and there the **lower** one is better.\n\n**The type `Board<N, S>`** has names of the type `N` and scores of the type `S`:\n\n- `Board::new()` makes an empty one.\n- `add(name, score)` adds a score to what that player already has. A new player starts with that score.\n\n**Showing it** with `{}` gives a line for each player, the best first:\n\n```\n1. Ada: 30\n1. Grace: 30\n3. Linus: 12\n```\n\nEqual players share a place, and stand in the order in which they joined. The number is always 1 plus how many players are better, so there's no second place here. There's no new line at the end.\n\n**`show_all`** gets boards of different kinds, and puts them together, with one empty line in between.\n\nYou decide which bounds `N` and `S` need, and where. Names can be a `&str`, but also a `String` or a number. Don't ask for `Clone` or `Copy` for the names.",
    starter: `use std::fmt::{self, Display};

trait Score: Copy + PartialOrd + Display {
    fn plus(self, other: Self) -> Self;

    fn beats(self, other: Self) -> bool {
        todo!()
    }
}

#[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
struct Strokes(u32);

struct Board<N, S> {
    players: Vec<(N, S)>,
}

fn main() {
    // Try this when you're ready:
    // let mut quiz = Board::new();
    // quiz.add("Linus", 12);
    // quiz.add("Ada", 10);
    // quiz.add("Grace", 30);
    // quiz.add("Ada", 20);
    // let mut golf = Board::new();
    // golf.add(7, Strokes(74));
    // golf.add(12, Strokes(71));
    // println!("{}", show_all(&[Box::new(quiz), Box::new(golf)]));
    println!("{}", show_all(&[Box::new("a"), Box::new("b")]));
}

fn show_all(boards: &[Box<dyn Display>]) -> String {
    todo!()
}
`,
    solution: `use std::fmt::{self, Display};

trait Score: Copy + PartialOrd + Display {
    fn plus(self, other: Self) -> Self;

    fn beats(self, other: Self) -> bool {
        self > other
    }
}

#[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
struct Strokes(u32);

impl Display for Strokes {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} strokes", self.0)
    }
}

impl Score for u32 {
    fn plus(self, other: u32) -> u32 {
        self + other
    }
}

impl Score for Strokes {
    fn plus(self, other: Strokes) -> Strokes {
        Strokes(self.0 + other.0)
    }

    fn beats(self, other: Strokes) -> bool {
        self < other
    }
}

struct Board<N, S> {
    players: Vec<(N, S)>,
}

impl<N: PartialEq, S: Score> Board<N, S> {
    fn new() -> Board<N, S> {
        Board { players: Vec::new() }
    }

    fn add(&mut self, name: N, score: S) {
        for (player, total) in &mut self.players {
            if *player == name {
                *total = total.plus(score);
                return;
            }
        }
        self.players.push((name, score));
    }
}

impl<N: Display, S: Score> Display for Board<N, S> {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        let mut lines = Vec::new();
        // Each round shows the players on one place. Some places are empty.
        for place in 1..=self.players.len() {
            for (name, score) in &self.players {
                let mut better = 0;
                for (_, other) in &self.players {
                    if other.beats(*score) {
                        better += 1;
                    }
                }
                if better + 1 == place {
                    lines.push(format!("{place}. {name}: {score}"));
                }
            }
        }
        write!(f, "{}", lines.join("\\n"))
    }
}

fn main() {
    // Try this when you're ready:
    let mut quiz = Board::new();
    quiz.add("Linus", 12);
    quiz.add("Ada", 10);
    quiz.add("Grace", 30);
    quiz.add("Ada", 20);
    let mut golf = Board::new();
    golf.add(7, Strokes(74));
    golf.add(12, Strokes(71));
    println!("{}", show_all(&[Box::new(quiz), Box::new(golf)]));
    println!("{}", show_all(&[Box::new("a"), Box::new("b")]));
}

fn show_all(boards: &[Box<dyn Display>]) -> String {
    let mut texts = Vec::new();
    for board in boards {
        texts.push(board.to_string());
    }
    texts.join("\\n\\n")
}
`,
    checks: {
      tests: [
        {
          label: "Compares and adds scores",
          code: `assert!(5.beats(3) && !3.beats(5) && !5.beats(5), "Higher points should win");
    assert!(Strokes(3).beats(Strokes(5)), "Fewer strokes should win");
    assert!(!Strokes(5).beats(Strokes(3)), "Fewer strokes should win");
    assert!(!Strokes(5).beats(Strokes(5)), "Equal strokes should be a draw");
    assert_eq!(5.plus(3), 8);
    assert_eq!(Strokes(5).plus(Strokes(3)), Strokes(8));`,
        },
        {
          label: "Adds up the scores of each player",
          code: `let mut board = Board::new();
    board.add("Linus", 12);
    board.add("Ada", 10);
    board.add("Ada", 20);
    assert_eq!(board.to_string(), "1. Ada: 30\\n2. Linus: 12");
    assert_eq!(Board::<String, u32>::new().to_string(), "");`,
        },
        {
          label: "Lets equal players share a place",
          code: `let mut board = Board::new();
    for (name, score) in [("D", 1), ("A", 7), ("C", 5), ("B", 7), ("E", 5), ("F", 0)] {
        board.add(name, score);
    }
    assert_eq!(
        board.to_string(),
        "1. A: 7\\n1. B: 7\\n3. C: 5\\n3. E: 5\\n5. D: 1\\n6. F: 0"
    );`,
        },
        {
          label: "Works for golf, and for other names",
          code: `struct Team(&'static str);
    impl PartialEq for Team {
        fn eq(&self, other: &Team) -> bool {
            self.0 == other.0
        }
    }
    impl Display for Team {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            write!(f, "Team {}", self.0)
        }
    }
    let mut board = Board::new();
    board.add(Team("Red"), Strokes(70));
    board.add(Team("Blue"), Strokes(30));
    board.add(Team("Blue"), Strokes(35));
    assert_eq!(
        board.to_string(),
        "1. Team Blue: 65 strokes\\n2. Team Red: 70 strokes"
    );`,
        },
        {
          label: "Shows different boards together",
          code: `let mut quiz = Board::new();
    quiz.add("Ada", 3);
    let mut golf = Board::new();
    golf.add(7, Strokes(74));
    golf.add(12, Strokes(71));
    assert_eq!(
        show_all(&[Box::new(quiz), Box::new(golf)]),
        "1. Ada: 3\\n\\n1. 12: 71 strokes\\n2. 7: 74 strokes"
    );
    assert_eq!(show_all(&[]), "");`,
        },
      ],
    },
  },
]
