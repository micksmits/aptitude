import type { Item } from "@/lib/roadmaps/types"

export const traitsAndGenerics: Item[] = [
  {
    kind: "lesson",
    slug: "one-function-many-types",
    title: "One function, many types",
    steps: [
      {
        text: "`middle` returns a view of the element in the middle of a list. It works for numbers, because the signature says `u64`.",
        code: `namespace lab

fn middle(list: Vec<u64>) -> view u64 {
    list[list.len() / 2]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [36, 21, 45]
    std.sys.Stdio.write_out("\${middle(ages)}\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 8,
      },
      {
        text: "A list of names has a middle too, but this doesn't compile. A `Vec<str>` isn't a `Vec<u64>`, even though the code would be exactly the same.",
        code: `namespace lab

fn middle(list: Vec<u64>) -> view u64 {
    list[list.len() / 2]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [36, 21, 45]
    std.sys.Stdio.write_out("\${middle(ages)}\\n")?
    let names: Vec<str> = ["Ada", "Bo", "Cy"]
    std.sys.Stdio.write_out("\${middle(names)}\\n")?
}`,
        focus: [3, 11],
        seconds: 9,
        fails: true,
      },
      {
        text: "`<T>` makes the function generic, as in TypeScript. `T` is a type that you fill in later. Now it says: from a list of any type, you get a view of that same type.",
        code: `namespace lab

fn middle<T>(list: Vec<T>) -> view T {
    list[list.len() / 2]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [36, 21, 45]
    std.sys.Stdio.write_out("\${middle(ages)}\\n")?
    let names: Vec<str> = ["Ada", "Bo", "Cy"]
    std.sys.Stdio.write_out("\${middle(names)}\\n")?
}`,
        focus: [3],
        seconds: 11,
      },
      {
        text: "You don't have to say what `T` is when you call it. Blood sees that from the list: first it's `u64`, then it's `str`.",
        code: `namespace lab

fn middle<T>(list: Vec<T>) -> view T {
    list[list.len() / 2]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [36, 21, 45]
    std.sys.Stdio.write_out("\${middle(ages)}\\n")?
    let names: Vec<str> = ["Ada", "Bo", "Cy"]
    std.sys.Stdio.write_out("\${middle(names)}\\n")?
}`,
        focus: [9, 11],
        seconds: 9,
      },
      {
        text: "There can be more than one, for example for a pair. `swap` turns a pair around, and the two types change places with it.",
        code: `namespace lab

fn swap<A, B>(move pair: (A, B)) -> (B, A) {
    let (a, b) = move pair
    (b, a)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let (age, name) = swap(("Ada", 36u64))
    std.sys.Stdio.write_out("$name is $age\\n")?
}`,
        focus: [3, 4, 5, 6],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-coat-check",
    title: "The coat check",
    assignment:
      "`last_in` returns the thing that was added last. It was written for numbers, but the coat check also wants to use it for names.\n\nIt doesn't compile. Make the function generic, so the program prints:\n\n```\nNumber 23\nCoat of Bo\n```\n\nLeave `main` as it is.",
    starter: `namespace lab

fn last_in(things: Vec<u64>) -> view u64 {
    things[things.len() - 1]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let numbers: Vec<u64> = [21, 22, 23]
    let names: Vec<str> = ["Ada", "Bo"]
    std.sys.Stdio.write_out("Number \${last_in(numbers)}\\n")?
    std.sys.Stdio.write_out("Coat of \${last_in(names)}\\n")?
}
`,
    solution: `namespace lab

fn last_in<T>(things: Vec<T>) -> view T {
    things[things.len() - 1]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let numbers: Vec<u64> = [21, 22, 23]
    let names: Vec<str> = ["Ada", "Bo"]
    std.sys.Stdio.write_out("Number \${last_in(numbers)}\\n")?
    std.sys.Stdio.write_out("Coat of \${last_in(names)}\\n")?
}
`,
    checks: { output: "Number 23\nCoat of Bo" },
  },
  {
    kind: "challenge",
    slug: "whose-turn",
    title: "Whose turn is it?",
    assignment:
      'Write `next_turn`. It moves the first element of a list to the end, and does that `times` times. It has to work for a list of any type.\n\n- `["Ada", "Bo", "Cy"]` after 1 turn is `["Bo", "Cy", "Ada"]`.\n- After 3 turns, everyone is back in place.\n- An empty list stays empty.\n\n`list.try_remove(0)` takes the first element out, and gives you an `Option`. Try `.clone()` too if you like, and read what the compiler says about it.',
    starter: `namespace lab

fn next_turn<T>(mut list: Vec<T>, times: u64) {
    // Write this.
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Bo", "Cy"]
    next_turn(mut names, 1)
    std.sys.Stdio.write_out("$names\\n")?
    let numbers: Vec<u64> = [1, 2, 3, 4]
    next_turn(mut numbers, 2)
    std.sys.Stdio.write_out("$numbers\\n")?
}
`,
    solution: `namespace lab

fn next_turn<T>(mut list: Vec<T>, times: u64) {
    for _ in 0..times {
        if list.try_remove(0) is .Some(first) { list.push(first) }
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Bo", "Cy"]
    next_turn(mut names, 1)
    std.sys.Stdio.write_out("$names\\n")?
    let numbers: Vec<u64> = [1, 2, 3, 4]
    next_turn(mut numbers, 2)
    std.sys.Stdio.write_out("$numbers\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Moves the first one to the end",
          code: `let names: Vec<str> = ["Ada", "Bo", "Cy"]
    next_turn(mut names, 1)
    assert names == ["Bo", "Cy", "Ada"]`,
        },
        {
          label: "Can do that more than once",
          code: `let numbers: Vec<u64> = [1, 2, 3, 4]
    next_turn(mut numbers, 3)
    assert numbers == [4, 1, 2, 3]`,
        },
        {
          label: "Goes round and round",
          code: `let names: Vec<str> = ["Ada", "Bo"]
    next_turn(mut names, 5)
    assert names == ["Bo", "Ada"]`,
        },
        {
          label: "Leaves the list alone if there is nothing to do",
          code: `let names: Vec<str> = ["Ada", "Bo"]
    next_turn(mut names, 0)
    assert names == ["Ada", "Bo"]
    let empty: Vec<bool> = []
    next_turn(mut empty, 3)
    assert empty.len() == 0`,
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
        text: "`T` can be any type, so Blood knows nothing about it. Can you compare two of them? Not always. That's why `>` doesn't compile here.",
        code: `namespace lab

fn highest<T>(list: Vec<T>) -> view T {
    let best: u64 = 0
    for i in 0..list.len() {
        if list[i] > list[best] { best = i }
    }
    list[best]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [36, 21, 45]
    std.sys.Stdio.write_out("\${highest(ages)}\\n")?
}`,
        focus: [6],
        seconds: 10,
        fails: true,
      },
      {
        text: "So you ask for it. `T: Ord` means: any type, as long as its values have an order. `Ord` is a trait, a list of things that a type can do. This is called a bound.",
        code: `namespace lab

fn highest<T: Ord>(list: Vec<T>) -> view T {
    let best: u64 = 0
    for i in 0..list.len() {
        if list[i] > list[best] { best = i }
    }
    list[best]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [36, 21, 45]
    std.sys.Stdio.write_out("\${highest(ages)}\\n")?
}`,
        focus: [3, 6],
        seconds: 11,
      },
      {
        text: "Numbers have an order, and texts too: from a to z. So this works for both, and prints 45 and Cy.",
        code: `namespace lab

fn highest<T: Ord>(list: Vec<T>) -> view T {
    let best: u64 = 0
    for i in 0..list.len() {
        if list[i] > list[best] { best = i }
    }
    list[best]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [36, 21, 45]
    std.sys.Stdio.write_out("\${highest(ages)}\\n")?
    let names: Vec<str> = ["Ada", "Cy", "Bo"]
    std.sys.Stdio.write_out("\${highest(names)}\\n")?
}`,
        focus: [13, 15],
        seconds: 8,
      },
      {
        text: "Every ability has its own trait. `Eq` is for `==`, and `Show` is for putting a value in a text. With `+` you ask for more than one.",
        code: `namespace lab

fn report<T: Ord + Show>(a: T, b: T) -> str {
    if a > b { "$a wins" } else { "$b wins" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${report(36u64, 21u64)}\\n")?
    std.sys.Stdio.write_out("\${report("Ada", "Bo")}\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 10,
      },
      {
        text: "A type of your own can't do any of this yet. `Cat` has no order and no text, so it doesn't fit, and this doesn't compile. In the next lesson, you'll fix that.",
        code: `namespace lab

struct Cat { name: str }

fn report<T: Ord + Show>(a: T, b: T) -> str {
    if a > b { "$a wins" } else { "$b wins" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let tom = Cat { name: "Tom" }
    let kit = Cat { name: "Kit" }
    std.sys.Stdio.write_out("\${report(tom, kit)}\\n")?
}`,
        focus: [5, 12],
        seconds: 10,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-longest-climb",
    title: "The longest climb",
    assignment:
      "Write `longest_climb`. It looks for the longest stretch of a list in which every element is higher than the one before, and returns how many elements that stretch has.\n\nIn `[5, 1, 3, 8, 8, 9]`, that's `1, 3, 8`, so the answer is 3. Two equal elements end the stretch.\n\n- It works for every type that has an order. You have to change the signature for that.\n- A list with one element gives 1, and an empty list gives 0.",
    starter: `namespace lab

fn longest_climb<T>(list: Vec<T>) -> u64 {
    // Write this.
    0
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let heights: Vec<u64> = [5, 1, 3, 8, 8, 9]
    std.sys.Stdio.write_out("\${longest_climb(heights)}\\n")?
    let names: Vec<str> = ["Ada", "Bo", "Cy", "Ada"]
    std.sys.Stdio.write_out("\${longest_climb(names)}\\n")?
}
`,
    solution: `namespace lab

fn longest_climb<T: Ord>(list: Vec<T>) -> u64 {
    let best: u64 = 0
    let current: u64 = 0
    for i in 0..list.len() {
        if i > 0 && list[i] > list[i - 1] {
            current += 1
        } else {
            current = 1
        }
        if current > best { best = current }
    }
    best
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let heights: Vec<u64> = [5, 1, 3, 8, 8, 9]
    std.sys.Stdio.write_out("\${longest_climb(heights)}\\n")?
    let names: Vec<str> = ["Ada", "Bo", "Cy", "Ada"]
    std.sys.Stdio.write_out("\${longest_climb(names)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Finds the longest stretch",
          code: `let list: Vec<u64> = [5, 1, 3, 8, 2, 9]
    assert longest_climb(list) == 3`,
        },
        {
          label: "Finds it at the end of the list",
          code: `let list: Vec<i64> = [4, 5, -3, -2, 0, 6]
    assert longest_climb(list) == 4`,
        },
        {
          label: "Stops at equal elements",
          code: `let list: Vec<u64> = [7, 7, 7]
    assert longest_climb(list) == 1`,
        },
        {
          label: "Works with text",
          code: `let list: Vec<str> = ["b", "a", "b", "c", "d", "a"]
    assert longest_climb(list) == 4`,
        },
        {
          label: "Works with one element, or none",
          code: `let one: Vec<u64> = [9]
    assert longest_climb(one) == 1
    let none: Vec<u64> = []
    assert longest_climb(none) == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "abilities-for-free",
    title: "Abilities for free",
    steps: [
      {
        text: "Two seats with the same row look equal to us. But Blood doesn't guess what equal means for your type, so `==` doesn't compile.",
        code: `namespace lab

struct Seat { row: u64, letter: str }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mine = Seat { row: 12, letter: "A" }
    let yours = Seat { row: 12, letter: "C" }
    std.sys.Stdio.write_out("\${mine == yours}\\n")?
}`,
        focus: [3, 8],
        seconds: 9,
        fails: true,
      },
      {
        text: "`@derive(Eq)` lets the compiler write it for you. Two seats are equal if all their fields are. In JavaScript, `===` only asks if it's the same object.",
        code: `namespace lab

@derive(Eq)
struct Seat { row: u64, letter: str }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mine = Seat { row: 12, letter: "A" }
    let yours = Seat { row: 12, letter: "C" }
    std.sys.Stdio.write_out("\${mine == yours}\\n")?
}`,
        focus: [3, 9],
        seconds: 10,
      },
      {
        text: "With `Show` you can print a seat. You get the name of the type and all its fields. That's mostly useful for yourself, while you're programming.",
        code: `namespace lab

@derive(Eq, Show)
struct Seat { row: u64, letter: str }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mine = Seat { row: 12, letter: "A" }
    let yours = Seat { row: 12, letter: "C" }
    std.sys.Stdio.write_out("\${mine == yours}\\n")?
    std.sys.Stdio.write_out("$mine\\n")?
}`,
        focus: [3, 10],
        seconds: 9,
      },
      {
        text: "`Ord` compares the fields from top to bottom. First the rows. Only if those are the same, it looks at the letters. So the order of your fields matters.",
        code: `namespace lab

@derive(Eq, Show, Ord)
struct Seat { row: u64, letter: str }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mine = Seat { row: 12, letter: "A" }
    let yours = Seat { row: 12, letter: "C" }
    std.sys.Stdio.write_out("\${mine == yours}\\n")?
    std.sys.Stdio.write_out("\${mine < yours}\\n")?
}`,
        focus: [3, 4, 10],
        seconds: 11,
      },
      {
        text: "And now seats fit everywhere a trait is asked for. `sort` wants a type with `Ord`, so it works for a list of seats too.",
        code: `namespace lab

@derive(Eq, Show, Ord)
struct Seat { row: u64, letter: str }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let seats: Vec<Seat> = [
        Seat { row: 12, letter: "C" },
        Seat { row: 9, letter: "F" },
        Seat { row: 12, letter: "A" },
    ]
    seats.sort()
    for seat in seats { std.sys.Stdio.write_out("$seat\\n")? }
}`,
        focus: [12],
        seconds: 9,
      },
      {
        text: "For an enum, the order is that of its variants: `Low` is lower than `High`. To use a type as the key of a `Map` or in a `Set`, derive `Hash` as well, next to `Eq`.",
        code: `namespace lab

@derive(Eq, Show, Ord, Hash)
enum Level { Low, Middle, High }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let levels: Set<Level> = Set.new()
    levels.insert(.High)
    levels.insert(.High)
    std.sys.Stdio.write_out("\${levels.len()}\\n")?
    std.sys.Stdio.write_out("\${Level.Low < Level.High}\\n")?
}`,
        focus: [3, 4, 11],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "first-things-first",
    title: "First things first",
    assignment:
      "A list of chores should be sorted by urgency: first `Now`, then `Soon`, then `Later`. With the same urgency, they go from a to z. The program should print:\n\n```\nNow: call the plumber\nSoon: buy bread\nSoon: wash the car\nLater: clean the attic\n```\n\nIt doesn't compile, because the types can't do enough yet. And once it does, the order is still wrong. You only have to change the lines above `main`.",
    starter: `namespace lab

enum Urgency { Later, Now, Soon }

struct Chore { name: str, urgency: Urgency }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let chores: Vec<Chore> = [
        Chore { name: "wash the car", urgency: .Soon },
        Chore { name: "clean the attic", urgency: .Later },
        Chore { name: "buy bread", urgency: .Soon },
        Chore { name: "call the plumber", urgency: .Now },
    ]
    chores.sort()
    for chore in chores {
        let urgency = match chore.urgency {
            .Now => "Now",
            .Soon => "Soon",
            .Later => "Later",
        }
        std.sys.Stdio.write_out("$urgency: \${chore.name}\\n")?
    }
}
`,
    solution: `namespace lab

@derive(Eq, Ord)
enum Urgency { Now, Soon, Later }

@derive(Eq, Ord)
struct Chore { urgency: Urgency, name: str }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let chores: Vec<Chore> = [
        Chore { name: "wash the car", urgency: .Soon },
        Chore { name: "clean the attic", urgency: .Later },
        Chore { name: "buy bread", urgency: .Soon },
        Chore { name: "call the plumber", urgency: .Now },
    ]
    chores.sort()
    for chore in chores {
        let urgency = match chore.urgency {
            .Now => "Now",
            .Soon => "Soon",
            .Later => "Later",
        }
        std.sys.Stdio.write_out("$urgency: \${chore.name}\\n")?
    }
}
`,
    checks: {
      output:
        "Now: call the plumber\nSoon: buy bread\nSoon: wash the car\nLater: clean the attic",
    },
  },
  {
    kind: "lesson",
    slug: "your-own-trait",
    title: "Your own trait",
    steps: [
      {
        text: "You can make a trait yourself, a bit like an `interface` in TypeScript. This one says: whoever has `Sound` can give you a text. `Self` is the type that gets the trait.",
        code: `namespace lab

trait Sound {
    fn sound(animal: Self) -> str
}

struct Dog { name: str }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rex = Dog { name: "Rex" }
    std.sys.Stdio.write_out("\${rex.name}\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 11,
      },
      {
        text: "With `impl` you give a type that trait, and write the function. In TypeScript, an object fits if it happens to have the right functions. In Blood, you always say so.",
        code: `namespace lab

trait Sound {
    fn sound(animal: Self) -> str
}

struct Dog { name: str }

impl Sound for Dog {
    fn sound(dog: Dog) -> str { "\${dog.name} says woof" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rex = Dog { name: "Rex" }
    std.sys.Stdio.write_out("\${rex.sound()}\\n")?
}`,
        focus: [9, 10, 11, 15],
        seconds: 11,
      },
      {
        text: "Now you can use it as a bound. `twice` works with every type that has `Sound`, also with types that you only make next year.",
        code: `namespace lab

trait Sound {
    fn sound(animal: Self) -> str
}

struct Dog { name: str }

impl Sound for Dog {
    fn sound(dog: Dog) -> str { "\${dog.name} says woof" }
}

fn twice<T: Sound>(animal: T) -> str {
    "\${animal.sound()}, \${animal.sound()}"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rex = Dog { name: "Rex" }
    std.sys.Stdio.write_out("\${twice(rex)}\\n")?
}`,
        focus: [13, 14, 15],
        seconds: 9,
      },
      {
        text: "A trait can also have a function that is already written. Every type gets that for free. Here, `twice` moves into the trait, and uses `sound`.",
        code: `namespace lab

trait Sound {
    fn sound(animal: Self) -> str
    fn twice(animal: Self) -> str {
        "\${animal.sound()}, \${animal.sound()}"
    }
}

struct Dog { name: str }

impl Sound for Dog {
    fn sound(dog: Dog) -> str { "\${dog.name} says woof" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rex = Dog { name: "Rex" }
    std.sys.Stdio.write_out("\${rex.twice()}\\n")?
}`,
        focus: [5, 6, 7, 18],
        seconds: 10,
      },
      {
        text: "If that doesn't suit a type, it can write its own version. This dog is too lazy to do it twice.",
        code: `namespace lab

trait Sound {
    fn sound(animal: Self) -> str
    fn twice(animal: Self) -> str {
        "\${animal.sound()}, \${animal.sound()}"
    }
}

struct Dog { name: str }

impl Sound for Dog {
    fn sound(dog: Dog) -> str { "\${dog.name} says woof" }
    fn twice(dog: Dog) -> str { "\${dog.sound()}, zzz" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let rex = Dog { name: "Rex" }
    std.sys.Stdio.write_out("\${rex.twice()}\\n")?
}`,
        focus: [14],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "songs-and-podcasts",
    title: "Songs and podcasts",
    assignment:
      "A music app has songs, with a length in seconds, and podcasts, with a length in minutes. Give both the trait `Playable`, and write `total`.\n\n- `seconds` returns how long something takes, in seconds.\n- `total` returns the length of a whole list as a text, with minutes and seconds: `7:05`. The seconds always have two digits. An empty list gives `0:00`.\n\nA song of 200 seconds and one of 225 seconds take `7:05` together.\n\n`total` has to work for a list of songs, for a list of podcasts, and for every other type with `Playable`.",
    starter: `namespace lab

trait Playable {
    fn seconds(item: Self) -> u64
}

struct Song { length: u64 }
struct Podcast { minutes: u64 }

// Give Song and Podcast the trait here.

fn total<T>(list: Vec<T>) -> str {
    // Write this.
    ""
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let songs: Vec<Song> = [Song { length: 200 }, Song { length: 225 }]
    std.sys.Stdio.write_out("Songs: \${total(songs)}\\n")?
    let podcasts: Vec<Podcast> = [Podcast { minutes: 45 }]
    std.sys.Stdio.write_out("Podcasts: \${total(podcasts)}\\n")?
}
`,
    solution: `namespace lab

trait Playable {
    fn seconds(item: Self) -> u64
}

struct Song { length: u64 }
struct Podcast { minutes: u64 }

impl Playable for Song {
    fn seconds(song: Song) -> u64 { song.length }
}

impl Playable for Podcast {
    fn seconds(podcast: Podcast) -> u64 { podcast.minutes * 60 }
}

fn total<T: Playable>(list: Vec<T>) -> str {
    let sum: u64 = 0
    for item in list { sum += item.seconds() }
    let seconds = sum % 60
    let zero = if seconds < 10 { "0" } else { "" }
    "\${sum / 60}:$zero$seconds"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let songs: Vec<Song> = [Song { length: 200 }, Song { length: 225 }]
    std.sys.Stdio.write_out("Songs: \${total(songs)}\\n")?
    let podcasts: Vec<Podcast> = [Podcast { minutes: 45 }]
    std.sys.Stdio.write_out("Podcasts: \${total(podcasts)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Knows how long one thing takes",
          code: `assert Song { length: 200 }.seconds() == 200
    assert Podcast { minutes: 45 }.seconds() == 2700`,
        },
        {
          label: "Adds up songs",
          code: `let songs: Vec<Song> = [Song { length: 200 }, Song { length: 230 }]
    assert total(songs) == "7:10"`,
        },
        {
          label: "Writes seconds with two digits",
          code: `let songs: Vec<Song> = [Song { length: 200 }, Song { length: 225 }]
    assert total(songs) == "7:05"
    let short: Vec<Song> = [Song { length: 9 }]
    assert total(short) == "0:09"`,
        },
        {
          label: "Adds up podcasts",
          code: `let podcasts: Vec<Podcast> = [Podcast { minutes: 45 }, Podcast { minutes: 30 }]
    assert total(podcasts) == "75:00"`,
        },
        {
          label: "Works with an empty list",
          code: `let songs: Vec<Song> = []
    assert total(songs) == "0:00"`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "writing-it-yourself",
    title: "Writing it yourself",
    steps: [
      {
        text: "What `@derive(Show)` makes is fine for you, but not for a customer. This prints `Price { cents: 250 }`.",
        code: `namespace lab

@derive(Show)
struct Price { cents: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let tea = Price { cents: 250 }
    std.sys.Stdio.write_out("Tea: $tea\\n")?
}`,
        focus: [3],
        seconds: 8,
      },
      {
        text: "`Show` is a normal trait, so you can write it yourself. `show` gets the value, and a text that is being built. You push your part behind it. This prints 2 euros.",
        code: `namespace lab

struct Price { cents: u64 }

impl Show for Price {
    fn show(price: Price, mut text: str) {
        text.push("\${price.cents / 100} euros")
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let tea = Price { cents: 250 }
    std.sys.Stdio.write_out("Tea: $tea\\n")?
}`,
        focus: [5, 6, 7, 8, 9],
        seconds: 11,
      },
      {
        text: "From now on it works wherever a value becomes text, also for a whole list. It prints `[2 euros, 4 euros]`.",
        code: `namespace lab

struct Price { cents: u64 }

impl Show for Price {
    fn show(price: Price, mut text: str) {
        text.push("\${price.cents / 100} euros")
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let menu: Vec<Price> = [
        Price { cents: 250 },
        Price { cents: 400 },
    ]
    std.sys.Stdio.write_out("Menu: $menu\\n")?
}`,
        focus: [12, 13, 14, 15],
        seconds: 10,
      },
      {
        text: "You can write `Ord` too, if comparing the fields isn't what you want. `cmp` says how `a` relates to `b`. Here `b` goes first, so a lower number is the better rank.",
        code: `namespace lab

@derive(Eq)
struct Rank { place: u64 }

impl Ord for Rank {
    fn cmp(a: Rank, b: Rank) -> Ordering { b.place.cmp(a.place) }
    fn unordered(rank: Rank) -> bool { false }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let gold = Rank { place: 1 }
    let silver = Rank { place: 2 }
    std.sys.Stdio.write_out("\${gold > silver}\\n")?
}`,
        focus: [6, 7],
        seconds: 12,
      },
      {
        text: "`Ord` also asks for `unordered`. That's for values you can't compare with anything, like `NaN` for numbers with a decimal point. A rank is never like that, so it's always `false`.",
        code: `namespace lab

@derive(Eq)
struct Rank { place: u64 }

impl Ord for Rank {
    fn cmp(a: Rank, b: Rank) -> Ordering { b.place.cmp(a.place) }
    fn unordered(rank: Rank) -> bool { false }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let gold = Rank { place: 1 }
    let silver = Rank { place: 2 }
    std.sys.Stdio.write_out("\${gold > silver}\\n")?
}`,
        focus: [8],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "minutes-for-people",
    title: "Minutes for people",
    assignment:
      "Give `Duration` a `Show` that people like to read:\n\n- 125 minutes is `2h 5m`\n- 120 minutes is `2h`\n- 45 minutes is `45m`\n- 0 minutes is `0m`\n\nA flight of 125 minutes then prints as `Flight: 2h 5m`.",
    starter: `namespace lab

struct Duration { minutes: u64 }

impl Show for Duration {
    fn show(duration: Duration, mut text: str) {
        // Write this.
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let flight = Duration { minutes: 125 }
    std.sys.Stdio.write_out("Flight: $flight\\n")?
}
`,
    solution: `namespace lab

struct Duration { minutes: u64 }

impl Show for Duration {
    fn show(duration: Duration, mut text: str) {
        let hours = duration.minutes / 60
        let minutes = duration.minutes % 60
        if hours > 0 { text.push("\${hours}h") }
        if hours > 0 && minutes > 0 { text.push(" ") }
        if minutes > 0 || hours == 0 { text.push("\${minutes}m") }
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let flight = Duration { minutes: 125 }
    std.sys.Stdio.write_out("Flight: $flight\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Shows hours and minutes",
          code: `let d = Duration { minutes: 125 }
    assert "$d" == "2h 5m"`,
        },
        {
          label: "Leaves out what is zero",
          code: `let hours = Duration { minutes: 120 }
    assert "$hours" == "2h"
    let minutes = Duration { minutes: 45 }
    assert "$minutes" == "45m"`,
        },
        {
          label: "Shows something for no time at all",
          code: `let d = Duration { minutes: 0 }
    assert "$d" == "0m"`,
        },
        {
          label: "Works inside a longer text and a list",
          code: `let list: Vec<Duration> = [Duration { minutes: 60 }, Duration { minutes: 61 }]
    assert "Trips: $list" == "Trips: [1h, 1h 1m]"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-medal-table",
    title: "The medal table",
    assignment:
      "Give `Country` an order of its own. The better country is the **higher** one:\n\n- More gold medals is better.\n- With the same gold, more silver is better. And with the same silver, more bronze.\n- If all medals are the same, the name that comes first from a to z is the better one.\n\nSo 2 gold beats 1 gold and 9 silver.\n\nThen write `best`, which returns a view of the highest element. It works for a list of every type that has an order, not only for countries. There is always at least one element.",
    starter: `namespace lab

@derive(Eq)
struct Country { name: str, gold: u64, silver: u64, bronze: u64 }

impl Ord for Country {
    fn cmp(a: Country, b: Country) -> Ordering {
        // Write this.
        .Equal
    }
    fn unordered(country: Country) -> bool { false }
}

fn best<T: Ord>(list: Vec<T>) -> view T {
    // Write this.
    list[0]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let countries: Vec<Country> = [
        Country { name: "Norway", gold: 1, silver: 9, bronze: 0 },
        Country { name: "Peru", gold: 2, silver: 0, bronze: 1 },
        Country { name: "Chile", gold: 2, silver: 0, bronze: 1 },
    ]
    std.sys.Stdio.write_out("\${best(countries).name}\\n")?
}
`,
    solution: `namespace lab

@derive(Eq)
struct Country { name: str, gold: u64, silver: u64, bronze: u64 }

impl Ord for Country {
    fn cmp(a: Country, b: Country) -> Ordering {
        a.gold.cmp(b.gold)
            .then(a.silver.cmp(b.silver))
            .then(a.bronze.cmp(b.bronze))
            .then(b.name.cmp(a.name))
    }
    fn unordered(country: Country) -> bool { false }
}

fn best<T: Ord>(list: Vec<T>) -> view T {
    let place: u64 = 0
    for i in 0..list.len() {
        if list[i] > list[place] { place = i }
    }
    list[place]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let countries: Vec<Country> = [
        Country { name: "Norway", gold: 1, silver: 9, bronze: 0 },
        Country { name: "Peru", gold: 2, silver: 0, bronze: 1 },
        Country { name: "Chile", gold: 2, silver: 0, bronze: 1 },
    ]
    std.sys.Stdio.write_out("\${best(countries).name}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Looks at gold first",
          code: `let a = Country { name: "a", gold: 2, silver: 0, bronze: 0 }
    let b = Country { name: "b", gold: 1, silver: 9, bronze: 9 }
    assert a > b
    assert b < a`,
        },
        {
          label: "Then at silver, and then at bronze",
          code: `let a = Country { name: "a", gold: 1, silver: 3, bronze: 9 }
    let b = Country { name: "b", gold: 1, silver: 4, bronze: 0 }
    let c = Country { name: "c", gold: 1, silver: 4, bronze: 2 }
    assert b > a
    assert c > b`,
        },
        {
          label: "Uses the name if all medals are the same",
          code: `let peru = Country { name: "Peru", gold: 1, silver: 1, bronze: 1 }
    let chile = Country { name: "Chile", gold: 1, silver: 1, bronze: 1 }
    assert chile > peru`,
        },
        {
          label: "Finds the best country",
          code: `let countries: Vec<Country> = [
        Country { name: "Peru", gold: 1, silver: 0, bronze: 0 },
        Country { name: "Norway", gold: 3, silver: 0, bronze: 0 },
        Country { name: "Chile", gold: 2, silver: 8, bronze: 0 },
    ]
    assert best(countries).name == "Norway"`,
        },
        {
          label: "Finds the best of other types",
          code: `let numbers: Vec<i64> = [-8, -3, -5]
    assert best(numbers) == -3
    let words: Vec<str> = ["tea", "zoo", "ant"]
    assert best(words) == "zoo"`,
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
        text: "A struct can be generic too. A `Stack<T>` keeps things of one type, and you choose which. `Vec` and `Option` are made the same way.",
        code: `namespace lab

struct Stack<T> { items: Vec<T> }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let plates: Stack<str> = Stack { items: ["blue"] }
    std.sys.Stdio.write_out("\${plates.items.len()} plate\\n")?
}`,
        focus: [3, 6],
        seconds: 9,
      },
      {
        text: "Its functions get the `<T>` as well. `add` takes ownership of something of the same type as what is already in there.",
        code: `namespace lab

struct Stack<T> { items: Vec<T> }

fn Stack.add<T>(mut stack: Stack<T>, move item: T) {
    stack.items.push(item)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let plates: Stack<str> = Stack { items: ["blue"] }
    plates.add("red")
    std.sys.Stdio.write_out("\${plates.items.len()} plates\\n")?
}`,
        focus: [5, 6, 7, 11],
        seconds: 10,
      },
      {
        text: "So a number doesn't fit on a stack of texts. The compiler sees that, and not your customer.",
        code: `namespace lab

struct Stack<T> { items: Vec<T> }

fn Stack.add<T>(mut stack: Stack<T>, move item: T) {
    stack.items.push(item)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let plates: Stack<str> = Stack { items: ["blue"] }
    plates.add(5u64)
    std.sys.Stdio.write_out("\${plates.items.len()} plates\\n")?
}`,
        focus: [11],
        seconds: 9,
        fails: true,
      },
      {
        text: "`top` returns a view of the last one, if there is one. `get_view` gives you an `Option`, so you can pass that on.",
        code: `namespace lab

struct Stack<T> { items: Vec<T> }

fn Stack.add<T>(mut stack: Stack<T>, move item: T) {
    stack.items.push(item)
}

fn Stack.top<T>(stack: Stack<T>) -> Option<view T> {
    if stack.items.is_empty() { return .None }
    stack.items.get_view(stack.items.len() - 1)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let plates: Stack<str> = Stack { items: ["blue"] }
    plates.add("red")
    if plates.top() is .Some(plate) {
        std.sys.Stdio.write_out("$plate\\n")?
    }
}`,
        focus: [9, 10, 11, 12],
        seconds: 9,
      },
      {
        text: "Only ask for a bound where you need it. `has` compares, so it wants `Eq`. You can still make a stack of things that can't be compared. It just doesn't have `has`.",
        code: `namespace lab

struct Stack<T> { items: Vec<T> }

fn Stack.add<T>(mut stack: Stack<T>, move item: T) {
    stack.items.push(item)
}

fn Stack.has<T: Eq>(stack: Stack<T>, item: T) -> bool {
    stack.items.contains(item)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let plates: Stack<str> = Stack { items: ["blue"] }
    plates.add("red")
    std.sys.Stdio.write_out("\${plates.has("blue")}\\n")?
}`,
        focus: [9, 10, 11],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "recently-opened",
    title: "Recently opened",
    assignment:
      'Many programs have a list of what you opened recently. `Recent<T>` is that list, for files, songs, or anything else. Write `Recent.open`.\n\n- What you open goes to the front of `items`.\n- If it\'s already in the list, it moves to the front. It\'s never in there twice.\n- There are never more than `max` items. The oldest one falls off.\n\nWith a `max` of 3 and `["c", "b", "a"]`, opening `a` gives `["a", "c", "b"]`. Opening `d` after that gives `["d", "a", "c"]`.\n\nYou have to change the signature a bit too. `list.insert(0, item) ?? ()` puts something at the front, and `list.retain { x => ... }` keeps only the elements for which you return `true`.',
    starter: `namespace lab

struct Recent<T> { max: u64, items: Vec<T> }

fn Recent.open<T>(mut recent: Recent<T>, move item: T) {
    // Write this.
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let files: Recent<str> = Recent { max: 3, items: [] }
    for name in ["a", "b", "c", "a", "d"] {
        files.open(name.clone())
        std.sys.Stdio.write_out("\${files.items}\\n")?
    }
}
`,
    solution: `namespace lab

struct Recent<T> { max: u64, items: Vec<T> }

fn Recent.open<T: Eq>(mut recent: Recent<T>, move item: T) {
    recent.items.retain { other => other != item }
    recent.items.insert(0, move item) ?? ()
    recent.items.truncate(recent.max)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let files: Recent<str> = Recent { max: 3, items: [] }
    for name in ["a", "b", "c", "a", "d"] {
        files.open(name.clone())
        std.sys.Stdio.write_out("\${files.items}\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Puts new things at the front",
          code: `let files: Recent<str> = Recent { max: 3, items: [] }
    files.open("a")
    files.open("b")
    assert files.items == ["b", "a"]`,
        },
        {
          label: "Moves something it already has to the front",
          code: `let files: Recent<str> = Recent { max: 3, items: ["c", "b", "a"] }
    files.open("a")
    assert files.items == ["a", "c", "b"]
    files.open("c")
    assert files.items == ["c", "a", "b"]`,
        },
        {
          label: "Drops the oldest one",
          code: `let files: Recent<str> = Recent { max: 3, items: ["c", "b", "a"] }
    files.open("d")
    assert files.items == ["d", "c", "b"]`,
        },
        {
          label: "Changes nothing if you open the same thing again",
          code: `let files: Recent<str> = Recent { max: 3, items: ["c", "b", "a"] }
    files.open("c")
    assert files.items == ["c", "b", "a"]`,
        },
        {
          label: "Works with other types",
          code: `let numbers: Recent<u64> = Recent { max: 2, items: [] }
    for n in [1u64, 2, 1, 3] { numbers.open(n) }
    assert numbers.items == [3, 1]`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "enum-or-trait",
    title: "Enum or trait?",
    steps: [
      {
        text: "In TypeScript, you can have a list of everything that fits an interface. Blood can't do that yet. A `Vec` holds one type, and `Area` is a trait, not a type. So this doesn't compile.",
        code: `namespace lab

trait Area { fn area(shape: Self) -> u64 }
struct Tile { w: u64 }
struct Room { w: u64, d: u64 }
impl Area for Tile { fn area(t: Tile) -> u64 { t.w * t.w } }
impl Area for Room { fn area(r: Room) -> u64 { r.w * r.d } }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let shapes: Vec<Area> = [
        Tile { w: 3 },
        Room { w: 2, d: 5 },
    ]
    std.sys.Stdio.write_out("\${shapes.len()}\\n")?
}`,
        focus: [10, 11, 12, 13],
        seconds: 11,
        fails: true,
      },
      {
        text: "Do you know all the kinds? Then an enum solves it. `Shape` is one type, so it fits in a list. Each variant can hold one of your structs.",
        code: `namespace lab

trait Area { fn area(shape: Self) -> u64 }
struct Tile { w: u64 }
struct Room { w: u64, d: u64 }
impl Area for Tile { fn area(t: Tile) -> u64 { t.w * t.w } }
impl Area for Room { fn area(r: Room) -> u64 { r.w * r.d } }
enum Shape { Tile(Tile), Room(Room) }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let shapes: Vec<Shape> = [
        .Tile(Tile { w: 3 }),
        .Room(Room { w: 2, d: 5 }),
    ]
    std.sys.Stdio.write_out("\${shapes.len()}\\n")?
}`,
        focus: [8, 12, 13],
        seconds: 11,
      },
      {
        text: "The enum can have the trait too. A `match` finds out which one it is, and asks that one. Now the loop doesn't have to know what is in the list.",
        code: `namespace lab

trait Area { fn area(shape: Self) -> u64 }
struct Tile { w: u64 }
struct Room { w: u64, d: u64 }
impl Area for Tile { fn area(t: Tile) -> u64 { t.w * t.w } }
impl Area for Room { fn area(r: Room) -> u64 { r.w * r.d } }
enum Shape { Tile(Tile), Room(Room) }

impl Area for Shape {
    fn area(shape: Shape) -> u64 {
        match shape { .Tile(t) => t.area(), .Room(r) => r.area() }
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let shapes: Vec<Shape> = [
        .Tile(Tile { w: 3 }),
        .Room(Room { w: 2, d: 5 }),
    ]
    for shape in shapes {
        std.sys.Stdio.write_out("\${shape.area()}\\n")?
    }
}`,
        focus: [10, 11, 12, 13, 14, 21, 22],
        seconds: 11,
      },
      {
        text: "So how do you choose? An enum is for a fixed set of kinds, that you mix. With a new one, the compiler shows you every `match` that misses it.",
        code: `namespace lab

trait Area { fn area(shape: Self) -> u64 }
struct Tile { w: u64 }
struct Room { w: u64, d: u64 }
impl Area for Tile { fn area(t: Tile) -> u64 { t.w * t.w } }
impl Area for Room { fn area(r: Room) -> u64 { r.w * r.d } }
enum Shape { Tile(Tile), Room(Room) }

impl Area for Shape {
    fn area(shape: Shape) -> u64 {
        match shape { .Tile(t) => t.area(), .Room(r) => r.area() }
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let shapes: Vec<Shape> = [
        .Tile(Tile { w: 3 }),
        .Room(Room { w: 2, d: 5 }),
    ]
    for shape in shapes {
        std.sys.Stdio.write_out("\${shape.area()}\\n")?
    }
}`,
        focus: [8, 12],
        seconds: 12,
      },
      {
        text: "A trait is for code that others can use with types you don't know yet. `double` works for a `Room`, a `Shape`, and whatever comes later. But in one call, `T` is always one type.",
        code: `namespace lab

trait Area { fn area(shape: Self) -> u64 }
struct Tile { w: u64 }
struct Room { w: u64, d: u64 }
impl Area for Tile { fn area(t: Tile) -> u64 { t.w * t.w } }
impl Area for Room { fn area(r: Room) -> u64 { r.w * r.d } }

fn double<T: Area>(shape: T) -> u64 { shape.area() * 2 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${double(Tile { w: 3 })}\\n")?
    std.sys.Stdio.write_out("\${double(Room { w: 2, d: 5 })}\\n")?
}`,
        focus: [9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-smart-home",
    title: "The smart home",
    assignment:
      "A house has lamps and heaters. Both have the trait `Device`, but you want them in one list.\n\n1. Make `Any` hold a lamp or a heater, as `.Lamp(...)` and `.Heater(...)`. It now only knows lamps.\n2. Give `Any` the trait `Device`.\n3. Write `hungriest`. It returns the name of the device that uses the most power, for a list of every type with `Device`. If two use the same, the first one counts. An empty list gives `nothing`.\n\n`name` returns a new text, so you own it.",
    starter: `namespace lab

trait Device {
    fn name(device: Self) -> str
    fn watts(device: Self) -> u64
}

struct Lamp { room: str, on: bool }
struct Heater { degrees: u64 }

impl Device for Lamp {
    fn name(lamp: Lamp) -> str { "lamp in the \${lamp.room}" }
    fn watts(lamp: Lamp) -> u64 { if lamp.on { 9 } else { 0 } }
}

impl Device for Heater {
    fn name(heater: Heater) -> str { "heater" }
    fn watts(heater: Heater) -> u64 { heater.degrees * 50 }
}

enum Any { Lamp(Lamp) }

// Give Any the trait here.

fn hungriest<T: Device>(devices: Vec<T>) -> str {
    // Write this.
    "nothing"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lamps: Vec<Lamp> = [
        Lamp { room: "hall", on: false },
        Lamp { room: "attic", on: true },
    ]
    std.sys.Stdio.write_out("\${hungriest(lamps)}\\n")?
    // When Any is ready, try a list with a lamp and a heater here.
}
`,
    solution: `namespace lab

trait Device {
    fn name(device: Self) -> str
    fn watts(device: Self) -> u64
}

struct Lamp { room: str, on: bool }
struct Heater { degrees: u64 }

impl Device for Lamp {
    fn name(lamp: Lamp) -> str { "lamp in the \${lamp.room}" }
    fn watts(lamp: Lamp) -> u64 { if lamp.on { 9 } else { 0 } }
}

impl Device for Heater {
    fn name(heater: Heater) -> str { "heater" }
    fn watts(heater: Heater) -> u64 { heater.degrees * 50 }
}

enum Any { Lamp(Lamp), Heater(Heater) }

impl Device for Any {
    fn name(any: Any) -> str {
        match any { .Lamp(l) => l.name(), .Heater(h) => h.name() }
    }
    fn watts(any: Any) -> u64 {
        match any { .Lamp(l) => l.watts(), .Heater(h) => h.watts() }
    }
}

fn hungriest<T: Device>(devices: Vec<T>) -> str {
    if devices.is_empty() { return "nothing" }
    let most: u64 = 0
    for i in 0..devices.len() {
        if devices[i].watts() > devices[most].watts() { most = i }
    }
    devices[most].name()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lamps: Vec<Lamp> = [
        Lamp { room: "hall", on: false },
        Lamp { room: "attic", on: true },
    ]
    std.sys.Stdio.write_out("\${hungriest(lamps)}\\n")?
    // When Any is ready, try a list with a lamp and a heater here.
}
`,
    checks: {
      tests: [
        {
          label: "Finds the lamp that is on",
          code: `let lamps: Vec<Lamp> = [
        Lamp { room: "hall", on: false },
        Lamp { room: "attic", on: true },
    ]
    assert hungriest(lamps) == "lamp in the attic"`,
        },
        {
          label: "Gives Any the right name and power",
          code: `let lamp = Any.Lamp(Lamp { room: "hall", on: true })
    let heater = Any.Heater(Heater { degrees: 20 })
    assert lamp.name() == "lamp in the hall"
    assert lamp.watts() == 9
    assert heater.name() == "heater"
    assert heater.watts() == 1000`,
        },
        {
          label: "Works with lamps and heaters in one list",
          code: `let devices: Vec<Any> = [
        .Lamp(Lamp { room: "hall", on: true }),
        .Heater(Heater { degrees: 20 }),
        .Lamp(Lamp { room: "attic", on: true }),
    ]
    assert hungriest(devices) == "heater"`,
        },
        {
          label: "Picks the first one if two use the same",
          code: `let lamps: Vec<Lamp> = [
        Lamp { room: "hall", on: false },
        Lamp { room: "attic", on: false },
    ]
    assert hungriest(lamps) == "lamp in the hall"`,
        },
        {
          label: "Works without devices",
          code: `let heaters: Vec<Heater> = []
    assert hungriest(heaters) == "nothing"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-checkout",
    title: "The checkout",
    assignment:
      "The last one, and you need almost everything from this topic. A `Cart<T>` holds what a customer wants to buy. It has to work for every shop, so for every type with the right traits.\n\nWrite `Cart.add`. It adds one item. If an equal item is already in the cart, its `count` goes up by 1 instead. The lines keep the order in which they were added.\n\nWrite `Cart.receipt`. It returns a text with a line for each kind of item, and the total below it:\n\n```\n2 x Coffee (large) = 600\n1 x Cake = 350\nTotal: 950\n```\n\n- The text of an item comes from its `Show`, and its price from `Priced`.\n- The line with the highest amount goes first. With the same amount, the lines keep the order of the cart.\n- An empty cart gives only `Total: 0`.\n\nGive `Snack` what it needs as well. A large coffee costs 300 and a small one 200. They print as `Coffee (large)` and `Coffee (small)`. A cake costs 350 and prints as `Cake`.\n\nYou decide which bounds the two functions need.",
    starter: `namespace lab

trait Priced { fn price(item: Self) -> u64 }

struct Line<T> { item: T, count: u64 }
struct Cart<T> { lines: Vec<Line<T>> }

@derive(Eq, Show)
struct Ticket { row: u64 }

impl Priced for Ticket {
    fn price(ticket: Ticket) -> u64 { if ticket.row < 5 { 80 } else { 50 } }
}

enum Snack { Coffee { large: bool }, Cake }

fn Cart.add<T>(mut cart: Cart<T>, move item: T) {
    // Write this.
}

fn Cart.receipt<T>(cart: Cart<T>) -> str {
    // Write this.
    ""
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let cart: Cart<Snack> = Cart { lines: [] }
    cart.add(.Coffee { large: true })
    cart.add(.Cake)
    cart.add(.Coffee { large: true })
    std.sys.Stdio.write_out("\${cart.receipt()}\\n")?
}
`,
    solution: `namespace lab

trait Priced { fn price(item: Self) -> u64 }

struct Line<T> { item: T, count: u64 }
struct Cart<T> { lines: Vec<Line<T>> }

@derive(Eq, Show)
struct Ticket { row: u64 }

impl Priced for Ticket {
    fn price(ticket: Ticket) -> u64 { if ticket.row < 5 { 80 } else { 50 } }
}

@derive(Eq)
enum Snack { Coffee { large: bool }, Cake }

impl Priced for Snack {
    fn price(snack: Snack) -> u64 {
        match snack {
            .Coffee { large } => if large { 300 } else { 200 },
            .Cake => 350,
        }
    }
}

impl Show for Snack {
    fn show(snack: Snack, mut text: str) {
        text.push(match snack {
            .Coffee { large } => if large {
                "Coffee (large)"
            } else {
                "Coffee (small)"
            },
            .Cake => "Cake",
        })
    }
}

fn Cart.add<T: Eq>(mut cart: Cart<T>, move item: T) {
    for line in mut cart.lines {
        if line.item == item {
            line.count += 1
            return
        }
    }
    cart.lines.push(Line { item: move item, count: 1 })
}

fn Cart.receipt<T: Priced + Show>(cart: Cart<T>) -> str {
    let rows: Vec<(u64, str)> = []
    let total: u64 = 0
    for line in cart.lines {
        let amount = line.item.price() * line.count
        total += amount
        rows.push((amount, "\${line.count} x \${line.item} = $amount\\n"))
    }
    rows.sort_by { a, b => b.0.cmp(a.0) }

    let text = ""
    for row in rows { text.push(row.1) }
    "\${text}Total: $total"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let cart: Cart<Snack> = Cart { lines: [] }
    cart.add(.Coffee { large: true })
    cart.add(.Cake)
    cart.add(.Coffee { large: true })
    std.sys.Stdio.write_out("\${cart.receipt()}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Counts equal items together",
          code: `let cart: Cart<Snack> = Cart { lines: [] }
    cart.add(.Cake)
    cart.add(.Coffee { large: true })
    cart.add(.Coffee { large: false })
    cart.add(.Cake)
    assert cart.lines.len() == 3
    assert cart.lines[0].count == 2
    assert cart.lines[1].count == 1`,
        },
        {
          label: "Makes the receipt from the example",
          code: `let cart: Cart<Snack> = Cart { lines: [] }
    cart.add(.Coffee { large: true })
    cart.add(.Cake)
    cart.add(.Coffee { large: true })
    assert cart.receipt() == "2 x Coffee (large) = 600\\n1 x Cake = 350\\nTotal: 950"`,
        },
        {
          label: "Puts the highest amount first",
          code: `let cart: Cart<Snack> = Cart { lines: [] }
    cart.add(.Coffee { large: false })
    cart.add(.Cake)
    assert cart.receipt() == "1 x Cake = 350\\n1 x Coffee (small) = 200\\nTotal: 550"`,
        },
        {
          label: "Works for another shop, and keeps equal amounts in order",
          code: `let cart: Cart<Ticket> = Cart { lines: [] }
    cart.add(Ticket { row: 9 })
    cart.add(Ticket { row: 7 })
    cart.add(Ticket { row: 1 })
    assert cart.receipt() == "1 x Ticket { row: 1 } = 80\\n1 x Ticket { row: 9 } = 50\\n1 x Ticket { row: 7 } = 50\\nTotal: 180"`,
        },
        {
          label: "Prints only the total of an empty cart",
          code: `let cart: Cart<Snack> = Cart { lines: [] }
    assert cart.receipt() == "Total: 0"`,
        },
      ],
    },
  },
]
