import type { Item } from "@/lib/roadmaps/types"

export const ownership: Item[] = [
  {
    kind: "lesson",
    slug: "look-or-change",
    title: "Look or change",
    steps: [
      {
        text: "`count` gets a list of prices. A parameter is a borrow: the function may look at the value, but `main` stays its owner.",
        code: `namespace lab

fn count(prices: Vec<u64>) -> u64 {
    prices.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [12, 8]
    let n = count(prices)
    std.sys.Stdio.write_out("$n prices\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 9,
      },
      {
        text: "Nothing is copied and nothing is given away. So after the call, `main` can still use `prices`.",
        code: `namespace lab

fn count(prices: Vec<u64>) -> u64 {
    prices.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [12, 8]
    let n = count(prices)
    std.sys.Stdio.write_out("$n prices\\n")?
    std.sys.Stdio.write_out("The first is \${prices[0]}\\n")?
}`,
        focus: [9, 11],
        seconds: 8,
      },
      {
        text: "Looking is all it may do. In JavaScript, a function can push to your array without telling you. Here, that doesn't compile.",
        code: `namespace lab

fn count(prices: Vec<u64>) -> u64 {
    prices.push(5)
    prices.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [12, 8]
    let n = count(prices)
    std.sys.Stdio.write_out("$n prices\\n")?
    std.sys.Stdio.write_out("The first is \${prices[0]}\\n")?
}`,
        focus: [4],
        seconds: 11,
        fails: true,
      },
      {
        text: "`mut` before the parameter allows it. It still doesn't compile, because now the call has to say it too.",
        code: `namespace lab

fn count(mut prices: Vec<u64>) -> u64 {
    prices.push(5)
    prices.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [12, 8]
    let n = count(prices)
    std.sys.Stdio.write_out("$n prices\\n")?
    std.sys.Stdio.write_out("The first is \${prices[0]}\\n")?
}`,
        focus: [3, 10],
        seconds: 10,
        fails: true,
      },
      {
        text: "With `mut` in both places, it works, and prints 3 prices. The function changed the list of `main` itself, not a copy.",
        code: `namespace lab

fn count(mut prices: Vec<u64>) -> u64 {
    prices.push(5)
    prices.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [12, 8]
    let n = count(mut prices)
    std.sys.Stdio.write_out("$n prices\\n")?
    std.sys.Stdio.write_out("The first is \${prices[0]}\\n")?
}`,
        focus: [3, 10],
        seconds: 9,
      },
      {
        text: "So every call shows you whether your value can change. Only before a dot you leave it out: `push` changes the list, but you don't write `mut` there.",
        code: `namespace lab

fn count(mut prices: Vec<u64>) -> u64 {
    prices.push(5)
    prices.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [12, 8]
    let n = count(mut prices)
    std.sys.Stdio.write_out("$n prices\\n")?
    std.sys.Stdio.write_out("The first is \${prices[0]}\\n")?
}`,
        focus: [4, 10],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "two-missing-words",
    title: "Two missing words",
    assignment:
      "A thermometer keeps a list of temperatures. `measure` should add a new one, and return how many there are now. The program should print `3 temperatures, the last is 21`.\n\nIt doesn't compile. Read the error, fix it, and run it again. You may only see the second mistake after you fixed the first.",
    starter: `namespace lab

fn measure(log: Vec<i64>, degrees: i64) -> u64 {
    log.push(degrees)
    log.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let log: Vec<i64> = [18, 19]
    let n = measure(log, 21)
    std.sys.Stdio.write_out("$n temperatures, the last is \${log[n - 1]}\\n")?
}
`,
    solution: `namespace lab

fn measure(mut log: Vec<i64>, degrees: i64) -> u64 {
    log.push(degrees)
    log.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let log: Vec<i64> = [18, 19]
    let n = measure(mut log, 21)
    std.sys.Stdio.write_out("$n temperatures, the last is \${log[n - 1]}\\n")?
}
`,
    checks: { output: "3 temperatures, the last is 21" },
  },
  {
    kind: "challenge",
    slug: "share-the-battery",
    title: "Share the battery",
    assignment:
      "Some phones can charge another phone. Write `share`, which moves `amount` percent from one phone to the other, and returns how much really moved.\n\n- A phone can't give more than it has.\n- A phone can't go above 100.\n\nIf `from` has 30 percent, `to` has 50, and `amount` is 40, then 30 percent moves. They end with 0 and 80, and `share` returns 30.\n\n`std.num.min(a, b)` gives the lowest of two numbers. Remember that a `u64` can't go below 0: the program stops if you try.",
    starter: `namespace lab

struct Phone { battery: u64 }

fn share(mut from: Phone, mut to: Phone, amount: u64) -> u64 {
    // Write this.
    0
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mine = Phone { battery: 30 }
    let yours = Phone { battery: 50 }
    let moved = share(mut mine, mut yours, 40)
    std.sys.Stdio.write_out("Moved $moved\\n")?
    std.sys.Stdio.write_out("Mine: \${mine.battery}\\n")?
    std.sys.Stdio.write_out("Yours: \${yours.battery}\\n")?
}
`,
    solution: `namespace lab

struct Phone { battery: u64 }

fn share(mut from: Phone, mut to: Phone, amount: u64) -> u64 {
    let room = 100 - to.battery
    let moved = std.num.min(amount, std.num.min(from.battery, room))
    from.battery -= moved
    to.battery += moved
    moved
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let mine = Phone { battery: 30 }
    let yours = Phone { battery: 50 }
    let moved = share(mut mine, mut yours, 40)
    std.sys.Stdio.write_out("Moved $moved\\n")?
    std.sys.Stdio.write_out("Mine: \${mine.battery}\\n")?
    std.sys.Stdio.write_out("Yours: \${yours.battery}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Moves the whole amount if it fits",
          code: `let a = Phone { battery: 80 }
    let b = Phone { battery: 10 }
    assert share(mut a, mut b, 25) == 25
    assert a.battery == 55
    assert b.battery == 35`,
        },
        {
          label: "Gives no more than the phone has",
          code: `let a = Phone { battery: 30 }
    let b = Phone { battery: 50 }
    assert share(mut a, mut b, 40) == 30
    assert a.battery == 0
    assert b.battery == 80`,
        },
        {
          label: "Never goes above 100",
          code: `let a = Phone { battery: 90 }
    let b = Phone { battery: 95 }
    assert share(mut a, mut b, 40) == 5
    assert a.battery == 85
    assert b.battery == 100`,
        },
        {
          label: "Moves nothing to a full phone",
          code: `let a = Phone { battery: 20 }
    let b = Phone { battery: 100 }
    assert share(mut a, mut b, 10) == 0
    assert a.battery == 20`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "giving-it-away",
    title: "Giving it away",
    steps: [
      {
        text: "Every value has one owner. With `move`, a parameter becomes the new owner of what you pass in, so the function can keep it.",
        code: `namespace lab

fn send(move letter: str) -> str {
    "Sent: $letter"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let letter = "Dear Ada"
    let result = send(move letter)
    std.sys.Stdio.write_out("$result\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 8,
      },
      {
        text: "The call says `move` too. From that line on, `letter` is gone from `main`.",
        code: `namespace lab

fn send(move letter: str) -> str {
    "Sent: $letter"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let letter = "Dear Ada"
    let result = send(move letter)
    std.sys.Stdio.write_out("$result\\n")?
}`,
        focus: [9],
        seconds: 8,
      },
      {
        text: "So this doesn't compile. The compiler calls it use after move: the value now belongs to somebody else.",
        code: `namespace lab

fn send(move letter: str) -> str {
    "Sent: $letter"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let letter = "Dear Ada"
    let result = send(move letter)
    std.sys.Stdio.write_out("$result\\n")?
    std.sys.Stdio.write_out("I wrote: $letter\\n")?
}`,
        focus: [11],
        seconds: 9,
        fails: true,
      },
      {
        text: "Do you need it twice? Then make a copy with `.clone()`. Now there are two texts, and each has its own owner.",
        code: `namespace lab

fn send(move letter: str) -> str {
    "Sent: $letter"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let letter = "Dear Ada"
    let result = send(letter.clone())
    std.sys.Stdio.write_out("$result\\n")?
    std.sys.Stdio.write_out("I wrote: $letter\\n")?
}`,
        focus: [9, 11],
        seconds: 8,
      },
      {
        text: "A list owns what is in it, so `push` also takes the text over. After this line, the letter belongs to `sent`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let letter = "Dear Ada"
    let sent: Vec<str> = []
    sent.push(move letter)
    std.sys.Stdio.write_out("\${sent.len()} letter sent\\n")?
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "JavaScript has a garbage collector, which searches for values nobody uses. Blood doesn't need one. The owner is known, so memory is freed when the owner is done with it.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let letter = "Dear Ada"
    let sent: Vec<str> = []
    sent.push(move letter)
    std.sys.Stdio.write_out("\${sent.len()} letter sent\\n")?
}`,
        focus: [5, 7],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-last-guest",
    title: "The last guest",
    assignment:
      "A hotel checks out all its guests at once, and then prints how many there were. It should print:\n\n```\nGoodbye, Ada, Linus!\n2 rooms to clean\n```\n\nIt doesn't compile. Find out who owns the list when the last line runs, and fix it. `check_out` really needs to own the list, so leave that function as it is.\n\nCan you do it without copying the list?",
    starter: `namespace lab

fn check_out(move guests: Vec<str>) -> str {
    "Goodbye, \${std.text.join(guests, ", ")}!"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let guests: Vec<str> = ["Ada", "Linus"]
    let message = check_out(move guests)
    std.sys.Stdio.write_out("$message\\n")?
    std.sys.Stdio.write_out("\${guests.len()} rooms to clean\\n")?
}
`,
    solution: `namespace lab

fn check_out(move guests: Vec<str>) -> str {
    "Goodbye, \${std.text.join(guests, ", ")}!"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let guests: Vec<str> = ["Ada", "Linus"]
    let rooms = guests.len()
    let message = check_out(move guests)
    std.sys.Stdio.write_out("$message\\n")?
    std.sys.Stdio.write_out("$rooms rooms to clean\\n")?
}
`,
    checks: { output: "Goodbye, Ada, Linus!\n2 rooms to clean" },
  },
  {
    kind: "challenge",
    slug: "the-guest-book",
    title: "The guest book",
    assignment:
      "Write `sign`. It puts a name in the guest book, and returns the place of that name, counting from 1.\n\n- A new name goes at the end.\n- If the name is already in the book, the book stays the same, and you return the place it already has.\n\nWith `Ada` and `Linus` in the book, signing `Grace` returns 3, and signing `Ada` returns 1.\n\nThe parameter `name` owns its text, so you don't need `.clone()`.",
    starter: `namespace lab

fn sign(mut book: Vec<str>, move name: str) -> u64 {
    // Write this.
    0
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let book: Vec<str> = ["Ada", "Linus"]
    let place = sign(mut book, "Grace")
    std.sys.Stdio.write_out("Grace is number $place\\n")?
    std.sys.Stdio.write_out("$book\\n")?
}
`,
    solution: `namespace lab

fn sign(mut book: Vec<str>, move name: str) -> u64 {
    for i in 0..book.len() {
        if book[i] == name { return i + 1 }
    }
    book.push(move name)
    book.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let book: Vec<str> = ["Ada", "Linus"]
    let place = sign(mut book, "Grace")
    std.sys.Stdio.write_out("Grace is number $place\\n")?
    std.sys.Stdio.write_out("$book\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Adds a new name at the end",
          code: `let book: Vec<str> = ["Ada", "Linus"]
    assert sign(mut book, "Grace") == 3
    assert book == ["Ada", "Linus", "Grace"]`,
        },
        {
          label: "Finds a name that is already there",
          code: `let book: Vec<str> = ["Ada", "Linus", "Grace"]
    assert sign(mut book, "Ada") == 1
    assert sign(mut book, "Linus") == 2
    assert book.len() == 3`,
        },
        {
          label: "Starts with an empty book",
          code: `let book: Vec<str> = []
    assert sign(mut book, "Ada") == 1
    assert sign(mut book, "Ada") == 1
    assert book == ["Ada"]`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "views",
    title: "Views",
    steps: [
      {
        text: "`names[0]` doesn't copy the text, and doesn't take it out of the list. `first` is a view: it looks at the text inside the list.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Linus"]
    let first = names[0]
    std.sys.Stdio.write_out("First: $first\\n")?
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "As long as you use the view, the list can't change. This doesn't compile, because `first` is used again after the `push`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Linus"]
    let first = names[0]
    names.push("Grace")
    std.sys.Stdio.write_out("First: $first\\n")?
}`,
        focus: [6, 7],
        seconds: 9,
        fails: true,
      },
      {
        text: "There is a good reason. A list that grows may have to move to a bigger place in memory. Then `first` would look at a place where nothing is left.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Linus"]
    let first = names[0]
    names.push("Grace")
    std.sys.Stdio.write_out("First: $first\\n")?
}`,
        focus: [5, 6],
        seconds: 11,
        fails: true,
      },
      {
        text: "A view ends after the last line that uses it. So if you print first and push later, it's fine.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Linus"]
    let first = names[0]
    std.sys.Stdio.write_out("First: $first\\n")?
    names.push("Grace")
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "Do you want to keep the text, whatever happens to the list? Then `.clone()` gives you one of your own.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Linus"]
    let first = names[0].clone()
    names.push("Grace")
    std.sys.Stdio.write_out("First: $first\\n")?
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "Numbers and booleans are so small that Blood always copies them. With a list of ages, you don't have to think about this.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [36, 21]
    let first = ages[0]
    ages.push(45)
    std.sys.Stdio.write_out("First: $first\\n")?
}`,
        focus: [5],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-new-captain",
    title: "A new captain",
    assignment:
      "The first name on the list is the captain of the team. `replace_captain` puts a new name in that place, and returns a sentence about it:\n\n```\nAda makes way for Grace\n```\n\nIt doesn't compile. Find the view, find the line that gets in its way, and fix it.",
    starter: `namespace lab

fn replace_captain(mut team: Vec<str>, move name: str) -> str {
    let old = team[0]
    team[0] = move name
    "$old makes way for \${team[0]}"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let team: Vec<str> = ["Ada", "Linus"]
    let news = replace_captain(mut team, "Grace")
    std.sys.Stdio.write_out("$news\\n")?
}
`,
    solution: `namespace lab

fn replace_captain(mut team: Vec<str>, move name: str) -> str {
    let old = team[0].clone()
    team[0] = move name
    "$old makes way for \${team[0]}"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let team: Vec<str> = ["Ada", "Linus"]
    let news = replace_captain(mut team, "Grace")
    std.sys.Stdio.write_out("$news\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Names the old and the new captain",
          code: `let team: Vec<str> = ["Ada", "Linus"]
    assert replace_captain(mut team, "Grace") == "Ada makes way for Grace"`,
        },
        {
          label: "Changes the first place of the list",
          code: `let team: Vec<str> = ["Ada", "Linus"]
    let _ = replace_captain(mut team, "Grace")
    assert team == ["Grace", "Linus"]`,
        },
        {
          label: "Works with a team of one",
          code: `let team: Vec<str> = ["Bo"]
    assert replace_captain(mut team, "Cy") == "Bo makes way for Cy"
    assert team == ["Cy"]`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "returning-a-view",
    title: "Returning a view",
    steps: [
      {
        text: "A function can return a view too. `line[0..end]` is a piece of `line`, called a slice. `view str` says that the caller gets to look at it, but doesn't own it.",
        code: `namespace lab

fn first_word(line: str) -> view str {
    let end = line.find(" ") ?? line.len()
    line[0..end]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "buy milk"
    let word = first_word(line)
    std.sys.Stdio.write_out("$word\\n")?
}`,
        focus: [3, 4, 5, 6],
        seconds: 10,
      },
      {
        text: "Blood remembers that `word` looks into `line`, even though a function made it. So changing `line` while you still need `word` doesn't compile.",
        code: `namespace lab

fn first_word(line: str) -> view str {
    let end = line.find(" ") ?? line.len()
    line[0..end]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "buy milk"
    let word = first_word(line)
    line.push(" and eggs")
    std.sys.Stdio.write_out("$word\\n")?
}`,
        focus: [10, 11],
        seconds: 10,
        fails: true,
      },
      {
        text: "You didn't have to write any of that down. Some languages, like Rust, can ask for lifetimes: extra notes about how long a view may be used. Blood works it out itself.",
        code: `namespace lab

fn first_word(line: str) -> view str {
    let end = line.find(" ") ?? line.len()
    line[0..end]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "buy milk"
    let word = first_word(line)
    line.push(" and eggs")
    std.sys.Stdio.write_out("$word\\n")?
}`,
        focus: [3],
        seconds: 11,
        fails: true,
      },
      {
        text: "If you get a view back and want to keep the text, use `.to_owned()`. It copies what the view shows into a text of your own. Then `line` can change.",
        code: `namespace lab

fn first_word(line: str) -> view str {
    let end = line.find(" ") ?? line.len()
    line[0..end]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "buy milk"
    let word = first_word(line).to_owned()
    line.push(" and eggs")
    std.sys.Stdio.write_out("$word\\n")?
}`,
        focus: [10],
        seconds: 10,
      },
      {
        text: "Now `first_word` makes a new text without the spaces around it. `clean` belongs to the function and is gone when it ends, so you can't return a view of it.",
        code: `namespace lab

fn first_word(line: str) -> view str {
    let clean = line.trim()
    let end = clean.find(" ") ?? clean.len()
    clean[0..end]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "buy milk"
    let word = first_word(line).to_owned()
    line.push(" and eggs")
    std.sys.Stdio.write_out("$word\\n")?
}`,
        focus: [4, 6],
        seconds: 11,
        fails: true,
      },
      {
        text: "Then return a text of your own: a plain `str`. The rule is simple. A view can only look at something that the caller already has.",
        code: `namespace lab

fn first_word(line: str) -> str {
    let clean = line.trim()
    let end = clean.find(" ") ?? clean.len()
    clean[0..end].clone()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "buy milk"
    let word = first_word(line)
    line.push(" and eggs")
    std.sys.Stdio.write_out("$word\\n")?
}`,
        focus: [3, 6],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "file-extension",
    title: "File extension",
    assignment:
      'Write `extension`. It returns what comes after the last dot of a file name, as a view.\n\n- `photo.png` gives `png`, and `backup.tar.gz` gives `gz`.\n- Without a dot, or with nothing after it, you return an empty text.\n\n`file.rfind(".")` gives the place of the last dot. Like `find`, it fails if there is none, so you can put `??` behind it. `file[a..]` is a slice from `a` to the end, and that may be empty.',
    starter: `namespace lab

fn extension(file: str) -> view str {
    // Write this.
    file
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${extension("photo.png")}\\n")?
    std.sys.Stdio.write_out("\${extension("backup.tar.gz")}\\n")?
}
`,
    solution: `namespace lab

fn extension(file: str) -> view str {
    if !file.contains(".") { return "" }
    let dot = file.rfind(".") ?? 0
    file[dot + 1..]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${extension("photo.png")}\\n")?
    std.sys.Stdio.write_out("\${extension("backup.tar.gz")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Returns what is after the dot",
          code: `assert extension("photo.png") == "png"`,
        },
        {
          label: "Uses the last dot",
          code: `assert extension("backup.tar.gz") == "gz"`,
        },
        {
          label: "Is empty without a dot",
          code: `assert extension("README") == ""
    assert extension("") == ""`,
        },
        {
          label: "Is empty if the name ends with a dot",
          code: `assert extension("strange.") == ""`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "best-within-budget",
    title: "Best within budget",
    assignment:
      "You want the most expensive bike you can pay for. Write `best_buy`. It returns a view of that bike, so nothing is copied.\n\n- A bike that costs exactly your budget is fine.\n- If two bikes cost the same, return the first one.\n- If you can't pay for any of them, return `.None`.\n\nWith bikes of 300, 550 and 900 euros and a budget of 600, you get the one of 550.\n\nTip: remember the place of the best one so far, as a number. Then make the view at the end.",
    starter: `namespace lab

struct Bike { name: str, price: u64 }

fn best_buy(bikes: Vec<Bike>, budget: u64) -> Option<view Bike> {
    // Write this.
    .None
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let bikes: Vec<Bike> = [
        Bike { name: "Swift", price: 300 },
        Bike { name: "Comet", price: 900 },
        Bike { name: "Breeze", price: 550 },
    ]
    match best_buy(bikes, 600) {
        .Some(bike) => std.sys.Stdio.write_out("\${bike.name}\\n")?,
        .None => std.sys.Stdio.write_out("Nothing\\n")?,
    }
}
`,
    solution: `namespace lab

struct Bike { name: str, price: u64 }

fn best_buy(bikes: Vec<Bike>, budget: u64) -> Option<view Bike> {
    let best: Option<u64> = .None
    for i in 0..bikes.len() {
        if bikes[i].price > budget { continue }
        let better = match best {
            .Some(b) => bikes[i].price > bikes[b].price,
            .None => true,
        }
        if better { best = .Some(i) }
    }
    match best {
        .Some(b) => .Some(bikes[b]),
        .None => .None,
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let bikes: Vec<Bike> = [
        Bike { name: "Swift", price: 300 },
        Bike { name: "Comet", price: 900 },
        Bike { name: "Breeze", price: 550 },
    ]
    match best_buy(bikes, 600) {
        .Some(bike) => std.sys.Stdio.write_out("\${bike.name}\\n")?,
        .None => std.sys.Stdio.write_out("Nothing\\n")?,
    }
}
`,
    checks: {
      tests: [
        {
          label: "Finds the most expensive one you can pay for",
          code: `let bikes: Vec<Bike> = [
        Bike { name: "a", price: 300 },
        Bike { name: "b", price: 900 },
        Bike { name: "c", price: 550 },
        Bike { name: "d", price: 400 },
    ]
    let .Some(bike) = best_buy(bikes, 600) else { assert false; return }
    assert bike.name == "c"`,
        },
        {
          label: "Accepts a price that is exactly the budget",
          code: `let bikes: Vec<Bike> = [
        Bike { name: "a", price: 300 },
        Bike { name: "b", price: 600 },
    ]
    let .Some(bike) = best_buy(bikes, 600) else { assert false; return }
    assert bike.name == "b"`,
        },
        {
          label: "Returns the first of two equal prices",
          code: `let bikes: Vec<Bike> = [
        Bike { name: "a", price: 100 },
        Bike { name: "b", price: 500 },
        Bike { name: "c", price: 500 },
    ]
    let .Some(bike) = best_buy(bikes, 800) else { assert false; return }
    assert bike.name == "b"`,
        },
        {
          label: "Returns nothing if everything is too expensive",
          code: `let bikes: Vec<Bike> = [Bike { name: "a", price: 300 }]
    assert best_buy(bikes, 299).is_none()
    assert best_buy([], 500).is_none()`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "leaving-something-behind",
    title: "Leaving something behind",
    steps: [
      {
        text: "You can move one field out of a struct. The drawer loses its notes, but its name is still there.",
        code: `namespace lab

struct Drawer { name: str, notes: Vec<str> }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let desk = Drawer { name: "Desk", notes: ["call Bo"] }
    let notes = move desk.notes
    std.sys.Stdio.write_out("\${desk.name}: \${notes.len()}\\n")?
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "In a function that borrows with `mut`, that isn't enough. The caller gets the drawer back and expects all of it, so you can't leave a hole. This doesn't compile.",
        code: `namespace lab

struct Drawer { name: str, notes: Vec<str> }

fn empty(mut d: Drawer) -> Vec<str> {
    move d.notes
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let desk = Drawer { name: "Desk", notes: ["call Bo"] }
    let notes = empty(mut desk)
    std.sys.Stdio.write_out("\${desk.name}: \${notes.len()}\\n")?
}`,
        focus: [5, 6, 7],
        seconds: 11,
        fails: true,
      },
      {
        text: '`std.mem.take` solves it. It takes the value out, and leaves an empty one of the same type behind. For a list that\'s `[]`, for a text `""`.',
        code: `namespace lab

struct Drawer { name: str, notes: Vec<str> }

fn empty(mut d: Drawer) -> Vec<str> {
    std.mem.take(mut d.notes)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let desk = Drawer { name: "Desk", notes: ["call Bo"] }
    let notes = empty(mut desk)
    std.sys.Stdio.write_out("\${desk.name}: \${notes.len()}\\n")?
}`,
        focus: [6],
        seconds: 11,
      },
      {
        text: "Afterwards the drawer is whole again. It just has no notes. This prints 1 and then 0.",
        code: `namespace lab

struct Drawer { name: str, notes: Vec<str> }

fn empty(mut d: Drawer) -> Vec<str> {
    std.mem.take(mut d.notes)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let desk = Drawer { name: "Desk", notes: ["call Bo"] }
    let notes = empty(mut desk)
    std.sys.Stdio.write_out("\${desk.name}: \${notes.len()}\\n")?
    std.sys.Stdio.write_out("Left: \${desk.notes.len()}\\n")?
}`,
        focus: [13],
        seconds: 8,
      },
      {
        text: "`std.mem.replace` puts something of your choice in its place, and gives you what was there before.",
        code: `namespace lab

struct Drawer { name: str, notes: Vec<str> }

fn rename(mut d: Drawer, move name: str) -> str {
    std.mem.replace(mut d.name, move name)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let desk = Drawer { name: "Desk", notes: ["call Bo"] }
    let old = rename(mut desk, "Table")
    std.sys.Stdio.write_out("$old is now \${desk.name}\\n")?
}`,
        focus: [5, 6, 7],
        seconds: 9,
      },
      {
        text: "`take` also works on an `Option`. You get what was in it, and `.None` stays behind. This prints false.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let seat: Option<str> = .Some("Ada")
    let guest = std.mem.take(mut seat) ?? "nobody"
    std.sys.Stdio.write_out("$guest gets up\\n")?
    std.sys.Stdio.write_out("\${seat.is_some()}\\n")?
}`,
        focus: [5, 7],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "empty-the-mailbox",
    title: "Empty the mailbox",
    assignment:
      "Write `collect`. It takes all letters out of a mailbox and returns them. The mailbox stays, but it's empty.\n\nIt also keeps `total` up to date: how many letters were ever collected from this mailbox.\n\nA mailbox that has 2 letters and a `total` of 5 ends with no letters and a `total` of 7.\n\nLetters can be long, so don't copy them. A check counts that.",
    starter: `namespace lab

struct Mailbox { letters: Vec<str>, total: u64 }

fn collect(mut box: Mailbox) -> Vec<str> {
    // Write this.
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let box = Mailbox { letters: ["Dear Ada", "Dear Bo"], total: 5 }
    let letters = collect(mut box)
    std.sys.Stdio.write_out("Collected $letters\\n")?
    std.sys.Stdio.write_out("\${box.letters.len()} left\\n")?
    std.sys.Stdio.write_out("\${box.total} in total\\n")?
}
`,
    solution: `namespace lab

struct Mailbox { letters: Vec<str>, total: u64 }

fn collect(mut box: Mailbox) -> Vec<str> {
    box.total += box.letters.len()
    std.mem.take(mut box.letters)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let box = Mailbox { letters: ["Dear Ada", "Dear Bo"], total: 5 }
    let letters = collect(mut box)
    std.sys.Stdio.write_out("Collected $letters\\n")?
    std.sys.Stdio.write_out("\${box.letters.len()} left\\n")?
    std.sys.Stdio.write_out("\${box.total} in total\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Returns the letters in the same order",
          code: `let box = Mailbox { letters: ["a", "b", "c"], total: 0 }
    assert collect(mut box) == ["a", "b", "c"]`,
        },
        {
          label: "Leaves an empty mailbox behind",
          code: `let box = Mailbox { letters: ["a", "b"], total: 0 }
    let _ = collect(mut box)
    assert box.letters.len() == 0`,
        },
        {
          label: "Counts all letters ever collected",
          code: `let box = Mailbox { letters: ["a", "b"], total: 5 }
    let _ = collect(mut box)
    assert box.total == 7
    box.letters.push("c")
    let _ = collect(mut box)
    let _ = collect(mut box)
    assert box.total == 8`,
        },
        {
          label: "Doesn't copy the letters",
          code: `let box = Mailbox { letters: [], total: 0 }
    for i in 0u64..50 {
        box.letters.push("This is a letter with quite a lot of text, number $i")
    }
    let before = std.perf.heap_allocs()
    let letters = collect(mut box)
    let copies = std.perf.heap_allocs() - before
    assert letters.len() == 50
    assert copies < 10`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-print-queue",
    title: "The print queue",
    assignment:
      "A printer works on one page at a time. The other pages wait in a list. Write `finish`, which is called when the current page is done.\n\n- It returns the page that was being printed, or `.None` if the printer did nothing.\n- The first page that waits becomes the current one.\n- If no page waits, `current` becomes `.None`.\n\nSo if `A` is printing and `B` and `C` wait, `finish` returns `A`. Now `B` is printing, and only `C` waits.\n\n`waiting.try_remove(0)` takes the first page out of the list. It gives you an `Option`, which is `.None` if the list is empty.",
    starter: `namespace lab

struct Printer { current: Option<str>, waiting: Vec<str> }

fn finish(mut printer: Printer) -> Option<str> {
    // Write this.
    .None
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let printer = Printer { current: .Some("A"), waiting: ["B", "C"] }
    for _ in 0..4 {
        let page = finish(mut printer) ?? "nothing"
        std.sys.Stdio.write_out("Printed $page\\n")?
    }
}
`,
    solution: `namespace lab

struct Printer { current: Option<str>, waiting: Vec<str> }

fn finish(mut printer: Printer) -> Option<str> {
    let next = printer.waiting.try_remove(0)
    std.mem.replace(mut printer.current, move next)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let printer = Printer { current: .Some("A"), waiting: ["B", "C"] }
    for _ in 0..4 {
        let page = finish(mut printer) ?? "nothing"
        std.sys.Stdio.write_out("Printed $page\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Returns the page that is done",
          code: `let printer = Printer { current: .Some("A"), waiting: ["B", "C"] }
    assert (finish(mut printer) ?? "nothing") == "A"`,
        },
        {
          label: "Starts with the next page",
          code: `let printer = Printer { current: .Some("A"), waiting: ["B", "C"] }
    let _ = finish(mut printer)
    assert (printer.current.clone() ?? "nothing") == "B"
    assert printer.waiting == ["C"]`,
        },
        {
          label: "Stops after the last page",
          code: `let printer = Printer { current: .Some("A"), waiting: [] }
    let _ = finish(mut printer)
    assert printer.current.is_none()
    assert finish(mut printer).is_none()`,
        },
        {
          label: "Starts again if a page waits and nothing is printing",
          code: `let printer = Printer { current: .None, waiting: ["B"] }
    assert finish(mut printer).is_none()
    assert (printer.current.clone() ?? "nothing") == "B"
    assert printer.waiting.len() == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "taking-a-list-apart",
    title: "Taking a list apart",
    steps: [
      {
        text: "A list owns its elements. Moving one out by its index would leave a hole in the list, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let jobs: Vec<str> = ["wash", "dry", "fold"]
    let first = move jobs[0]
    std.sys.Stdio.write_out("$first\\n")?
}`,
        focus: [5],
        seconds: 9,
        fails: true,
      },
      {
        text: "`remove` takes it out and closes the gap. If the index doesn't exist, it fails, and `??` gives you something else.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let jobs: Vec<str> = ["wash", "dry", "fold"]
    let first = jobs.remove(0) ?? "nothing"
    std.sys.Stdio.write_out("$first, then $jobs\\n")?
}`,
        focus: [5],
        seconds: 10,
      },
      {
        text: "You can also trade it for something else with `std.mem.replace`. Then there is no gap, and the rest stays where it is.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let jobs: Vec<str> = ["wash", "dry", "fold"]
    let first = std.mem.replace(mut jobs[0], "rest")
    std.sys.Stdio.write_out("$first, then $jobs\\n")?
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "In a normal loop, `job` is only a view of what is in the list. You can't give it to another list, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let jobs: Vec<str> = ["wash", "dry", "fold"]
    let short: Vec<str> = []
    for job in jobs {
        if job.len() < 4 { short.push(job) }
    }
    std.sys.Stdio.write_out("$short\\n")?
}`,
        focus: [6, 7],
        seconds: 9,
        fails: true,
      },
      {
        text: "With `move` before the list, every round makes `job` the owner of one element. Now you can give it away without copying.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let jobs: Vec<str> = ["wash", "dry", "fold"]
    let short: Vec<str> = []
    for job in move jobs {
        if job.len() < 4 { short.push(job) }
    }
    std.sys.Stdio.write_out("$short\\n")?
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "After that loop, the list is gone. The jobs that nobody took are freed. Using `jobs` again doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let jobs: Vec<str> = ["wash", "dry", "fold"]
    let short: Vec<str> = []
    for job in move jobs {
        if job.len() < 4 { short.push(job) }
    }
    std.sys.Stdio.write_out("$short of \${jobs.len()}\\n")?
}`,
        focus: [6, 9],
        seconds: 9,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "sort-the-parcels",
    title: "Sort the parcels",
    assignment:
      "Write `sort_parcels`. It takes over a list of parcels, and returns two lists: first the parcels that fit in a van, then those that need a truck. Both keep the order of the original list.\n\nA parcel fits in a van if it weighs at most `max`.\n\nYou own all the parcels, so don't copy any. A check counts that.",
    starter: `namespace lab

struct Parcel { address: str, kilos: u64 }

fn sort_parcels(
    move parcels: Vec<Parcel>,
    max: u64,
) -> (Vec<Parcel>, Vec<Parcel>) {
    // Write this.
    ([], [])
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let parcels: Vec<Parcel> = [
        Parcel { address: "Main Street 1", kilos: 4 },
        Parcel { address: "Park Lane 22", kilos: 80 },
        Parcel { address: "Hill Road 7", kilos: 20 },
    ]
    let (van, truck) = sort_parcels(move parcels, 20)
    std.sys.Stdio.write_out("Van: \${van.len()}, truck: \${truck.len()}\\n")?
}
`,
    solution: `namespace lab

struct Parcel { address: str, kilos: u64 }

fn sort_parcels(
    move parcels: Vec<Parcel>,
    max: u64,
) -> (Vec<Parcel>, Vec<Parcel>) {
    let van: Vec<Parcel> = []
    let truck: Vec<Parcel> = []
    for parcel in move parcels {
        if parcel.kilos <= max {
            van.push(parcel)
        } else {
            truck.push(parcel)
        }
    }
    (van, truck)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let parcels: Vec<Parcel> = [
        Parcel { address: "Main Street 1", kilos: 4 },
        Parcel { address: "Park Lane 22", kilos: 80 },
        Parcel { address: "Hill Road 7", kilos: 20 },
    ]
    let (van, truck) = sort_parcels(move parcels, 20)
    std.sys.Stdio.write_out("Van: \${van.len()}, truck: \${truck.len()}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Splits them, in the same order",
          code: `let parcels: Vec<Parcel> = [
        Parcel { address: "a", kilos: 9 },
        Parcel { address: "b", kilos: 50 },
        Parcel { address: "c", kilos: 3 },
        Parcel { address: "d", kilos: 40 },
    ]
    let (van, truck) = sort_parcels(move parcels, 10)
    assert van.map { p => p.address.clone() } == ["a", "c"]
    assert truck.map { p => p.address.clone() } == ["b", "d"]`,
        },
        {
          label: "Puts a parcel of exactly the maximum in the van",
          code: `let (van, truck) = sort_parcels([Parcel { address: "a", kilos: 20 }], 20)
    assert van.len() == 1
    assert truck.len() == 0`,
        },
        {
          label: "Works without parcels",
          code: `let (van, truck) = sort_parcels([], 20)
    assert van.len() == 0
    assert truck.len() == 0`,
        },
        {
          label: "Doesn't copy the parcels",
          code: `let parcels: Vec<Parcel> = []
    for i in 0u64..60 {
        let address = "A very long street name in a small town, number $i"
        parcels.push(Parcel { address: move address, kilos: i })
    }
    let before = std.perf.heap_allocs()
    let (van, truck) = sort_parcels(move parcels, 29)
    let copies = std.perf.heap_allocs() - before
    assert van.len() == 30
    assert truck.len() == 30
    assert copies < 25`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-repair-shop",
    title: "The repair shop",
    assignment:
      "The last one, and you need almost everything from this topic. A shop repairs bikes. Every fault on a bike takes one hour. Write `work`, which does one day of `hours` hours.\n\nGo through the waiting bikes, from first to last:\n\n- If there is enough time left for all faults of the bike, repair it. It moves to `done`, and has no faults anymore.\n- If not, it stays in `waiting`, with all its faults. A later bike with fewer faults may still get its turn.\n\nReturn the faults that you repaired, in the order you did them. Both lists keep the order of the bikes, and bikes that were already in `done` stay first.\n\nWith 3 hours, and bikes of Ada (2 faults), Bo (2 faults) and Cy (1 fault), the bikes of Ada and Cy are repaired. Bo has to wait.\n\nDon't copy bikes or faults. Think about who owns every bike while you decide where it goes.",
    starter: `namespace lab

struct Bike { owner: str, faults: Vec<str> }
struct Shop { waiting: Vec<Bike>, done: Vec<Bike> }

fn work(mut shop: Shop, hours: u64) -> Vec<str> {
    // Write this.
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let shop = Shop {
        waiting: [
            Bike { owner: "Ada", faults: ["flat tire", "loose chain"] },
            Bike { owner: "Bo", faults: ["bent wheel", "no light"] },
            Bike { owner: "Cy", faults: ["old brakes"] },
        ],
        done: [],
    }
    let repaired = work(mut shop, 3)
    std.sys.Stdio.write_out("Repaired: \${std.text.join(repaired, ", ")}\\n")?
    for bike in shop.waiting {
        std.sys.Stdio.write_out("\${bike.owner} waits\\n")?
    }
    for bike in shop.done {
        std.sys.Stdio.write_out("\${bike.owner} can go\\n")?
    }
}
`,
    solution: `namespace lab

struct Bike { owner: str, faults: Vec<str> }
struct Shop { waiting: Vec<Bike>, done: Vec<Bike> }

fn work(mut shop: Shop, hours: u64) -> Vec<str> {
    let left = hours
    let repaired: Vec<str> = []
    let bikes = std.mem.take(mut shop.waiting)
    for bike in move bikes {
        if bike.faults.len() > left {
            shop.waiting.push(bike)
            continue
        }
        left -= bike.faults.len()
        for fault in move bike.faults { repaired.push(fault) }
        bike.faults = []
        shop.done.push(bike)
    }
    repaired
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let shop = Shop {
        waiting: [
            Bike { owner: "Ada", faults: ["flat tire", "loose chain"] },
            Bike { owner: "Bo", faults: ["bent wheel", "no light"] },
            Bike { owner: "Cy", faults: ["old brakes"] },
        ],
        done: [],
    }
    let repaired = work(mut shop, 3)
    std.sys.Stdio.write_out("Repaired: \${std.text.join(repaired, ", ")}\\n")?
    for bike in shop.waiting {
        std.sys.Stdio.write_out("\${bike.owner} waits\\n")?
    }
    for bike in shop.done {
        std.sys.Stdio.write_out("\${bike.owner} can go\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Repairs the bikes that fit in the day",
          code: `let shop = Shop {
        waiting: [
            Bike { owner: "Ada", faults: ["a1", "a2"] },
            Bike { owner: "Bo", faults: ["b1", "b2"] },
            Bike { owner: "Cy", faults: ["c1"] },
        ],
        done: [],
    }
    assert work(mut shop, 3) == ["a1", "a2", "c1"]
    assert shop.done.map { b => b.owner.clone() } == ["Ada", "Cy"]
    assert shop.waiting.map { b => b.owner.clone() } == ["Bo"]`,
        },
        {
          label: "Leaves the faults of a waiting bike alone",
          code: `let shop = Shop {
        waiting: [
            Bike { owner: "Ada", faults: ["a1", "a2"] },
            Bike { owner: "Bo", faults: ["b1"] },
        ],
        done: [],
    }
    assert work(mut shop, 1) == ["b1"]
    assert shop.waiting[0].faults == ["a1", "a2"]
    assert shop.done[0].faults.len() == 0`,
        },
        {
          label: "Keeps the bikes that were already done",
          code: `let shop = Shop {
        waiting: [Bike { owner: "Bo", faults: ["b1"] }],
        done: [Bike { owner: "Ada", faults: [] }],
    }
    assert work(mut shop, 8) == ["b1"]
    assert shop.done.map { b => b.owner.clone() } == ["Ada", "Bo"]
    assert shop.waiting.len() == 0`,
        },
        {
          label: "Finishes a bike without faults, even without time",
          code: `let shop = Shop {
        waiting: [
            Bike { owner: "Ada", faults: ["a1"] },
            Bike { owner: "Bo", faults: [] },
        ],
        done: [],
    }
    assert work(mut shop, 0).len() == 0
    assert shop.done.map { b => b.owner.clone() } == ["Bo"]
    assert shop.waiting.map { b => b.owner.clone() } == ["Ada"]`,
        },
        {
          label: "Doesn't copy the bikes or their faults",
          code: `let shop = Shop { waiting: [], done: [] }
    for i in 0u64..100 {
        let fault = "A very long story about what is wrong, number $i"
        shop.waiting.push(Bike { owner: "Bo", faults: [move fault] })
    }
    let before = std.perf.heap_allocs()
    let repaired = work(mut shop, 50)
    let copies = std.perf.heap_allocs() - before
    assert repaired.len() == 50
    assert copies < 45`,
        },
      ],
    },
  },
]
