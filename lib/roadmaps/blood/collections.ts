import type { Item } from "@/lib/roadmaps/types"

export const collections: Item[] = [
  {
    kind: "lesson",
    slug: "a-list-that-grows",
    title: "A list that grows",
    steps: [
      {
        text: "An array has a length that never changes. `[u64; 2]` means: two numbers, always. So it has no `push`, and this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let marks: [u64; 2] = [7, 9]
    marks.push(8)
    std.sys.Stdio.write_out("$marks\\n")?
}`,
        focus: [4, 5],
        seconds: 10,
        fails: true,
      },
      {
        text: "A `Vec` can grow, like an array in JavaScript. `u64` is the type of its elements. Everything in one `Vec` has the same type.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let marks: Vec<u64> = [7, 9]
    marks.push(8)
    std.sys.Stdio.write_out("$marks\\n")?
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "`pop` takes the last one out and gives it to you. The list could be empty, so `pop` can fail. With `??` you say what you want instead.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let marks: Vec<u64> = [7, 9]
    marks.push(8)
    let last = marks.pop() ?? 0
    std.sys.Stdio.write_out("$last, then $marks\\n")?
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "In JavaScript, a place that doesn't exist gives `undefined`. In Blood, `marks[5]` stops the program. `get` fails instead, so you can use `??` again.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let marks: Vec<u64> = [7, 9]
    marks.push(8)
    let sixth = marks.get(5) ?? 0
    std.sys.Stdio.write_out("$sixth from $marks\\n")?
}`,
        focus: [6],
        seconds: 11,
      },
      {
        text: "`remove` takes out one element by its place, and closes the gap. This also fails if there is nothing there.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let marks: Vec<u64> = [7, 9]
    marks.push(8)
    let first = marks.remove(0) ?? 0
    std.sys.Stdio.write_out("$first, then $marks\\n")?
}`,
        focus: [6],
        seconds: 9,
      },
      {
        text: "`[1..]` is a slice: a view of everything from place 1. It copies nothing. A second number would be the end, which isn't included.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let marks: Vec<u64> = [7, 9]
    marks.push(8)
    for mark in marks[1..] {
        std.sys.Stdio.write_out("$mark\\n")?
    }
}`,
        focus: [6],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-dart-board",
    title: "The dart board",
    assignment:
      "A player throws three darts, but the second one doesn't count. The program should print:\n\n```\nOut: 5\nPoints: [20, 18]\n```\n\nIt doesn't compile, and there are two mistakes in it. Fix them, and leave the numbers as they are.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let points: [u64; 2] = [20, 5]
    points.push(18)
    let out = points.remove(1)
    std.sys.Stdio.write_out("Out: $out\\n")?
    std.sys.Stdio.write_out("Points: $points\\n")?
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let points: Vec<u64> = [20, 5]
    points.push(18)
    let out = points.remove(1) ?? 0
    std.sys.Stdio.write_out("Out: $out\\n")?
    std.sys.Stdio.write_out("Points: $points\\n")?
}
`,
    checks: { output: "Out: 5\nPoints: [20, 18]" },
  },
  {
    kind: "challenge",
    slug: "undo",
    title: "Undo",
    assignment:
      'A drawing app keeps a list of everything you did. Write `undo`, which takes the last `times` steps off that list, and returns them.\n\n- The newest step comes first in the result.\n- If there are fewer steps than `times`, you undo all of them.\n\nWith the steps `line`, `circle` and `text`, undoing 2 returns `["text", "circle"]`, and only `line` is left.',
    starter: `namespace lab

fn undo(mut steps: Vec<str>, times: u64) -> Vec<str> {
    // Write this.
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<str> = ["line", "circle", "text"]
    let undone = undo(mut steps, 2)
    std.sys.Stdio.write_out("Undone: $undone\\n")?
    std.sys.Stdio.write_out("Left: $steps\\n")?
}
`,
    solution: `namespace lab

fn undo(mut steps: Vec<str>, times: u64) -> Vec<str> {
    let undone: Vec<str> = []
    for _ in 0..std.num.min(times, steps.len()) {
        undone.push(steps.pop() ?? "")
    }
    undone
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<str> = ["line", "circle", "text"]
    let undone = undo(mut steps, 2)
    std.sys.Stdio.write_out("Undone: $undone\\n")?
    std.sys.Stdio.write_out("Left: $steps\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Returns the newest step first",
          code: `let steps: Vec<str> = ["line", "circle", "text"]
    assert undo(mut steps, 2) == ["text", "circle"]`,
        },
        {
          label: "Takes them off the list",
          code: `let steps: Vec<str> = ["line", "circle", "text"]
    let _ = undo(mut steps, 2)
    assert steps == ["line"]`,
        },
        {
          label: "Stops when the list is empty",
          code: `let steps: Vec<str> = ["line", "circle"]
    assert undo(mut steps, 5) == ["circle", "line"]
    assert steps.len() == 0`,
        },
        {
          label: "Does nothing for zero times",
          code: `let steps: Vec<str> = ["line"]
    assert undo(mut steps, 0).len() == 0
    assert steps == ["line"]`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "look-change-or-pick",
    title: "Look, change, or pick",
    steps: [
      {
        text: "A normal loop only looks. `price` is a view of what is in the list, so changing it doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [10, 25, 40]
    for price in prices {
        price += 1
    }
    std.sys.Stdio.write_out("$prices\\n")?
}`,
        focus: [5, 6],
        seconds: 9,
        fails: true,
      },
      {
        text: "With `mut` before the list, you change the elements where they are. No new list is made.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [10, 25, 40]
    for price in mut prices {
        price += 1
    }
    std.sys.Stdio.write_out("$prices\\n")?
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "For a new list, there is a short form called a comprehension. You read it as: twice the price, for every price in the list.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [10, 25, 40]
    let double = [price * 2 for price in prices]
    std.sys.Stdio.write_out("$double\\n")?
}`,
        focus: [5],
        seconds: 10,
      },
      {
        text: "`if` at the end picks only some of them. It does what `filter` and `map` do together in JavaScript.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let prices: Vec<u64> = [10, 25, 40]
    let double = [price * 2 for price in prices if price > 20]
    std.sys.Stdio.write_out("$double\\n")?
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "With text, you have to say `.clone()`. The new list owns its texts, and `name` is only a view of a text in the old one. That way you always see where something is copied.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Bo", "Grace"]
    let long = [name.clone() for name in names if name.len() > 2]
    std.sys.Stdio.write_out("$long\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "To throw elements out of the list itself, there is `retain`. Between the braces is a small function: `name` goes in, and `true` means that it stays.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Bo", "Grace"]
    names.retain { name => name.len() > 2 }
    std.sys.Stdio.write_out("$names\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "thirsty-plants",
    title: "Thirsty plants",
    assignment:
      'Write `next_day`. Every plant uses 1 water a day.\n\n- Lower the water of every plant by 1, in the list itself. A plant that already has 0 stays at 0.\n- Return the names of all plants that have no water left, in the order of the list.\n\nWith a fern that has 1 water and a cactus that has 5, you return `["fern"]`. The fern now has 0, and the cactus 4.',
    starter: `namespace lab

struct Plant { name: str, water: u64 }

fn next_day(mut plants: Vec<Plant>) -> Vec<str> {
    // Write this.
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let plants: Vec<Plant> = [
        Plant { name: "fern", water: 1 },
        Plant { name: "cactus", water: 5 },
    ]
    let dry = next_day(mut plants)
    std.sys.Stdio.write_out("Give water to $dry\\n")?
    std.sys.Stdio.write_out("The cactus has \${plants[1].water}\\n")?
}
`,
    solution: `namespace lab

struct Plant { name: str, water: u64 }

fn next_day(mut plants: Vec<Plant>) -> Vec<str> {
    for plant in mut plants {
        if plant.water > 0 { plant.water -= 1 }
    }
    [plant.name.clone() for plant in plants if plant.water == 0]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let plants: Vec<Plant> = [
        Plant { name: "fern", water: 1 },
        Plant { name: "cactus", water: 5 },
    ]
    let dry = next_day(mut plants)
    std.sys.Stdio.write_out("Give water to $dry\\n")?
    std.sys.Stdio.write_out("The cactus has \${plants[1].water}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Lowers the water of every plant",
          code: `let plants: Vec<Plant> = [
        Plant { name: "fern", water: 3 },
        Plant { name: "cactus", water: 5 },
    ]
    let _ = next_day(mut plants)
    assert plants[0].water == 2
    assert plants[1].water == 4`,
        },
        {
          label: "Returns the plants that just ran out",
          code: `let plants: Vec<Plant> = [
        Plant { name: "fern", water: 1 },
        Plant { name: "cactus", water: 5 },
        Plant { name: "ivy", water: 1 },
    ]
    assert next_day(mut plants) == ["fern", "ivy"]`,
        },
        {
          label: "Leaves a dry plant at 0",
          code: `let plants: Vec<Plant> = [Plant { name: "fern", water: 0 }]
    assert next_day(mut plants) == ["fern"]
    assert plants[0].water == 0`,
        },
        {
          label: "Works without plants",
          code: `let plants: Vec<Plant> = []
    assert next_day(mut plants).len() == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "sorting",
    title: "Sorting",
    steps: [
      {
        text: "`sort` changes the list itself. Numbers go from low to high. In JavaScript, `[10, 9]` stays that way, because it compares them as text.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [10, 9, 36]
    ages.sort()
    std.sys.Stdio.write_out("$ages\\n")?
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "For your own order, use `sort_by`. You give it a small function that gets two elements, and says which goes first. `a.cmp(b)` compares them, from low to high.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [10, 9, 36]
    ages.sort_by { a, b => a.cmp(b) }
    std.sys.Stdio.write_out("$ages\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "Turn `a` and `b` around, and the highest goes first.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [10, 9, 36]
    ages.sort_by { a, b => b.cmp(a) }
    std.sys.Stdio.write_out("$ages\\n")?
}`,
        focus: [5],
        seconds: 7,
      },
      {
        text: "With a struct, you choose which field to compare. Here that's the age, so the youngest goes first.",
        code: `namespace lab

struct Person { name: str, age: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let people: Vec<Person> = [
        Person { name: "Cy", age: 36 },
        Person { name: "Bo", age: 9 },
        Person { name: "Ada", age: 36 },
    ]
    people.sort_by { a, b => a.age.cmp(b.age) }
    for person in people {
        std.sys.Stdio.write_out("\${person.name}\\n")?
    }
}`,
        focus: [11],
        seconds: 9,
      },
      {
        text: "This prints Bo, Cy, Ada. Cy and Ada are equally old, and then they keep the order they had in the list. That's called a stable sort.",
        code: `namespace lab

struct Person { name: str, age: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let people: Vec<Person> = [
        Person { name: "Cy", age: 36 },
        Person { name: "Bo", age: 9 },
        Person { name: "Ada", age: 36 },
    ]
    people.sort_by { a, b => a.age.cmp(b.age) }
    for person in people {
        std.sys.Stdio.write_out("\${person.name}\\n")?
    }
}`,
        focus: [7, 9],
        seconds: 10,
      },
      {
        text: "`then` decides what happens if the first comparison is equal. Now people of the same age are sorted by name, and it's Bo, Ada, Cy.",
        code: `namespace lab

struct Person { name: str, age: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let people: Vec<Person> = [
        Person { name: "Cy", age: 36 },
        Person { name: "Bo", age: 9 },
        Person { name: "Ada", age: 36 },
    ]
    people.sort_by { a, b =>
        a.age.cmp(b.age).then(a.name.cmp(b.name))
    }
    for person in people {
        std.sys.Stdio.write_out("\${person.name}\\n")?
    }
}`,
        focus: [12],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-podium",
    title: "The podium",
    assignment:
      "Write `podium`. It returns the names of the three best players, the best one first.\n\n- The highest score wins.\n- With the same score, the one with the fewest turns wins.\n- If both are the same, they keep the order of the list.\n- With fewer than three players, you return them all.\n\n`players` is a borrow, so you can't sort it. Think about what you sort instead. `list.truncate(3)` drops everything after the third element, and does nothing if there are fewer.",
    starter: `namespace lab

struct Player { name: str, score: u64, turns: u64 }

fn podium(players: Vec<Player>) -> Vec<str> {
    // Write this.
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let players: Vec<Player> = [
        Player { name: "Ada", score: 50, turns: 9 },
        Player { name: "Bo", score: 80, turns: 12 },
        Player { name: "Cy", score: 50, turns: 7 },
        Player { name: "Di", score: 20, turns: 3 },
    ]
    std.sys.Stdio.write_out("\${podium(players)}\\n")?
}
`,
    solution: `namespace lab

struct Player { name: str, score: u64, turns: u64 }

fn podium(players: Vec<Player>) -> Vec<str> {
    let sorted = players.clone()
    sorted.sort_by { a, b =>
        b.score.cmp(a.score).then(a.turns.cmp(b.turns))
    }
    sorted.truncate(3)
    [player.name.clone() for player in sorted]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let players: Vec<Player> = [
        Player { name: "Ada", score: 50, turns: 9 },
        Player { name: "Bo", score: 80, turns: 12 },
        Player { name: "Cy", score: 50, turns: 7 },
        Player { name: "Di", score: 20, turns: 3 },
    ]
    std.sys.Stdio.write_out("\${podium(players)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Puts the highest scores first",
          code: `let players: Vec<Player> = [
        Player { name: "Ada", score: 10, turns: 1 },
        Player { name: "Bo", score: 40, turns: 1 },
        Player { name: "Cy", score: 30, turns: 1 },
        Player { name: "Di", score: 20, turns: 1 },
    ]
    assert podium(players) == ["Bo", "Cy", "Di"]`,
        },
        {
          label: "Looks at the turns if scores are the same",
          code: `let players: Vec<Player> = [
        Player { name: "Ada", score: 50, turns: 9 },
        Player { name: "Bo", score: 50, turns: 12 },
        Player { name: "Cy", score: 50, turns: 7 },
    ]
    assert podium(players) == ["Cy", "Ada", "Bo"]`,
        },
        {
          label: "Keeps the order if everything is the same",
          code: `let players: Vec<Player> = [
        Player { name: "Di", score: 50, turns: 9 },
        Player { name: "Cy", score: 50, turns: 9 },
        Player { name: "Bo", score: 50, turns: 9 },
        Player { name: "Ada", score: 50, turns: 9 },
    ]
    assert podium(players) == ["Di", "Cy", "Bo"]`,
        },
        {
          label: "Works with fewer than three players",
          code: `let players: Vec<Player> = [
        Player { name: "Ada", score: 1, turns: 1 },
        Player { name: "Bo", score: 2, turns: 1 },
    ]
    assert podium(players) == ["Bo", "Ada"]
    assert podium([]).len() == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "text-in-pieces",
    title: "Text in pieces",
    steps: [
      {
        text: "`split` cuts a text at every comma and gives you a list. The space before `eggs` is still there.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "milk, eggs,tea"
    let items = line.split(",")
    for item in items {
        std.sys.Stdio.write_out("[$item]\\n")?
    }
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "`trim` gives you the text without the spaces around it. The comprehension does that for every piece.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "milk, eggs,tea"
    let items = [item.trim() for item in line.split(",")]
    for item in items {
        std.sys.Stdio.write_out("[$item]\\n")?
    }
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "`std.text.join` goes the other way. It makes one text out of a list, with something of your choice in between.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "milk, eggs,tea"
    let items = [item.trim() for item in line.split(",")]
    std.sys.Stdio.write_out("\${std.text.join(items, " + ")}\\n")?
}`,
        focus: [6],
        seconds: 8,
      },
      {
        text: "Text is stored as bytes: small numbers from 0 to 255. `len` counts those. A plain letter is one byte, but `é` takes two, so this prints 5.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "café"
    std.sys.Stdio.write_out("\${word.len()} bytes\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "To go through the letters themselves, use `chars`. There are 4 of them.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "café"
    let count: u64 = 0
    for letter in word.chars() {
        count += 1
    }
    std.sys.Stdio.write_out("\${word.len()} bytes\\n$count letters\\n")?
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "Every `letter` is a number, the code of that letter. You compare it with a letter between single quotes, and `push_char` puts it behind a text. This prints `cfé`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "café"
    let result = ""
    for letter in word.chars() {
        if letter != 'a' { result.push_char(letter) }
    }
    std.sys.Stdio.write_out("$result\\n")?
}`,
        focus: [7],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "clean-tags",
    title: "Clean tags",
    assignment:
      'People type tags for a photo in one text field, and they do it in all kinds of ways. Write `clean_tags`, which makes a tidy list of it.\n\n- Tags are separated by commas.\n- Remove the spaces around every tag, and leave out empty ones.\n- Make them lowercase, with `std.text.lower(text)`.\n- Sort them from a to z.\n\nSo `" Sun, beach,,SEA "` becomes `["beach", "sea", "sun"]`.',
    starter: `namespace lab

fn clean_tags(input: str) -> Vec<str> {
    // Write this.
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${clean_tags(" Sun, beach,,SEA ")}\\n")?
}
`,
    solution: `namespace lab

fn clean_tags(input: str) -> Vec<str> {
    let tags: Vec<str> = []
    for piece in input.split(",") {
        let tag = std.text.lower(piece.trim())
        if tag.len() > 0 { tags.push(move tag) }
    }
    tags.sort()
    tags
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${clean_tags(" Sun, beach,,SEA ")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Splits, trims, and sorts",
          code: `assert clean_tags("sun, beach ,  sea") == ["beach", "sea", "sun"]`,
        },
        {
          label: "Makes them lowercase before it sorts",
          code: `assert clean_tags("apple,Zoo,Bear") == ["apple", "bear", "zoo"]`,
        },
        {
          label: "Leaves out empty tags",
          code: `assert clean_tags("sun,,sea, ,") == ["sea", "sun"]
    assert clean_tags("").len() == 0`,
        },
        {
          label: "Keeps spaces inside a tag",
          code: `assert clean_tags(" New York ") == ["new york"]`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "shorter-text",
    title: "Shorter text",
    assignment:
      'Drawings made of text have many of the same letters in a row. You can store them in less space, by writing each letter once with a number behind it.\n\nWrite `shorten`. A letter that comes more than once in a row becomes the letter and the count. A single letter stays as it is.\n\n- `"aaabcc"` becomes `"a3bc2"`.\n- `"aba"` stays `"aba"`, because the two a\'s aren\'t next to each other.\n- It also works for letters such as `é`, so go through the letters and not the bytes.\n\nThe input has no digits. `result.push("$count")` puts a number behind a text. If you want to keep a letter in a variable of its own, give that the type `std.text.Char`.',
    starter: `namespace lab

fn shorten(text: str) -> str {
    // Write this.
    ""
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${shorten("aaabcc")}\\n")?
    std.sys.Stdio.write_out("\${shorten("~~~~/\\\\~~~~")}\\n")?
}
`,
    solution: `namespace lab

fn shorten(text: str) -> str {
    let result = ""
    let previous: std.text.Char = ' '
    let count: u64 = 0
    for letter in text.chars() {
        if count > 0 && letter == previous {
            count += 1
            continue
        }
        if count > 1 { result.push("$count") }
        result.push_char(letter)
        previous = letter
        count = 1
    }
    if count > 1 { result.push("$count") }
    result
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${shorten("aaabcc")}\\n")?
    std.sys.Stdio.write_out("\${shorten("~~~~/\\\\~~~~")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Counts letters in a row",
          code: `assert shorten("aaabcc") == "a3bc2"
    assert shorten("zzzzzzzzzzzz") == "z12"`,
        },
        {
          label: "Leaves single letters alone",
          code: `assert shorten("abc") == "abc"
    assert shorten("aba") == "aba"`,
        },
        {
          label: "Works with every letter",
          code: `assert shorten("ééé") == "é3"
    assert shorten("caféé!!") == "café2!2"`,
        },
        { label: "Works with an empty text", code: `assert shorten("") == ""` },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "maps",
    title: "Maps",
    steps: [
      {
        text: "A `Map` finds a value by its key, like `Map` in JavaScript. Its type says what the keys are and what the values are: here text and numbers.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    stock.insert("milk", 1)
    std.sys.Stdio.write_out("\${stock.len()} products\\n")?
}`,
        focus: [4],
        seconds: 10,
      },
      {
        text: "`lookup` gives you an `Option`, because the key may not be there. `??` works for that too. This prints 3 and 0.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    stock.insert("milk", 1)
    let tea = stock.lookup("tea") ?? 0
    let rice = stock.lookup("rice") ?? 0
    std.sys.Stdio.write_out("$tea tea, $rice rice\\n")?
}`,
        focus: [7, 8],
        seconds: 9,
      },
      {
        text: "Every key is in the map only once. If you insert it again, the new value replaces the old one. Now there are 5 tea.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    stock.insert("milk", 1)
    stock.insert("tea", 5)
    let tea = stock.lookup("tea") ?? 0
    std.sys.Stdio.write_out("$tea tea\\n")?
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "`entries` gives you a list of pairs, in the order in which the keys were first added. So tea still comes before milk.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    stock.insert("milk", 1)
    stock.insert("tea", 5)
    for (name, count) in stock.entries() {
        std.sys.Stdio.write_out("$name: $count\\n")?
    }
}`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "`remove` is fast, but it puts the last key in the gap. Without tea, this prints rice before milk.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    stock.insert("milk", 1)
    stock.insert("rice", 8)
    stock.remove("tea")
    for (name, count) in stock.entries() {
        std.sys.Stdio.write_out("$name: $count\\n")?
    }
}`,
        focus: [8],
        seconds: 11,
      },
      {
        text: "If the order matters, use `shift_remove`. It moves everything up, so milk comes first again. That takes longer with a large map.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    stock.insert("milk", 1)
    stock.insert("rice", 8)
    stock.shift_remove("tea")
    for (name, count) in stock.entries() {
        std.sys.Stdio.write_out("$name: $count\\n")?
    }
}`,
        focus: [8],
        seconds: 9,
      },
      {
        text: "`lookup` copies the value. For a number that's nothing, but this one is a whole list. `get_view` only looks at it, so nothing is copied.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let orders: Map<str, Vec<str>> = Map.new()
    orders.insert("Ada", ["tea", "cake"])
    if orders.get_view("Ada") is .Some(items) {
        std.sys.Stdio.write_out("\${items.len()} items\\n")?
    }
}`,
        focus: [6],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "out-of-stock",
    title: "Out of stock",
    assignment:
      "Write `sell`. It takes `amount` pieces of a product out of the stock, and says whether that worked.\n\n- If the product isn't there, or there aren't enough, it returns `false` and nothing changes.\n- If there is nothing left, the product disappears from the map.\n- The other products keep their order.\n\nWith 3 tea and 1 milk, selling 2 tea leaves 1. Selling 1 milk removes the milk.",
    starter: `namespace lab

fn sell(mut stock: Map<str, u64>, name: str, amount: u64) -> bool {
    // Write this.
    false
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    stock.insert("milk", 1)
    let tea = sell(mut stock, "tea", 2)
    let milk = sell(mut stock, "milk", 5)
    std.sys.Stdio.write_out("tea: $tea, milk: $milk\\n")?
    std.sys.Stdio.write_out("\${stock.entries()}\\n")?
}
`,
    solution: `namespace lab

fn sell(mut stock: Map<str, u64>, name: str, amount: u64) -> bool {
    let count = stock.lookup(name) ?? 0
    if count == 0 || count < amount { return false }
    if count == amount {
        stock.shift_remove(name)
    } else {
        stock.insert(name.clone(), count - amount)
    }
    true
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    stock.insert("milk", 1)
    let tea = sell(mut stock, "tea", 2)
    let milk = sell(mut stock, "milk", 5)
    std.sys.Stdio.write_out("tea: $tea, milk: $milk\\n")?
    std.sys.Stdio.write_out("\${stock.entries()}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Lowers the count",
          code: `let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    assert sell(mut stock, "tea", 2)
    assert stock.entries() == [("tea", 1)]`,
        },
        {
          label: "Refuses if there aren't enough",
          code: `let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    assert !sell(mut stock, "tea", 4)
    assert stock.entries() == [("tea", 3)]`,
        },
        {
          label: "Refuses a product that isn't there",
          code: `let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    assert !sell(mut stock, "rice", 1)
    assert stock.entries() == [("tea", 3)]`,
        },
        {
          label: "Removes a product, and keeps the order",
          code: `let stock: Map<str, u64> = Map.new()
    stock.insert("tea", 3)
    stock.insert("milk", 1)
    stock.insert("rice", 8)
    stock.insert("eggs", 6)
    assert sell(mut stock, "tea", 3)
    assert stock.keys() == ["milk", "rice", "eggs"]`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "counting-and-grouping",
    title: "Counting and grouping",
    steps: [
      {
        text: "To count, look up the number you have so far, and put it back with one more. A word that is new starts at 0, so it becomes 1.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["red", "blue", "red"]
    let counts: Map<str, u64> = Map.new()
    for word in words {
        let count = counts.lookup(word) ?? 0
        counts.insert(word.clone(), count + 1)
    }
    std.sys.Stdio.write_out("\${counts.entries()}\\n")?
}`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "`word` is a view of a text in the list, but the map wants to own its keys. That's why there is a `.clone()`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["red", "blue", "red"]
    let counts: Map<str, u64> = Map.new()
    for word in words {
        let count = counts.lookup(word) ?? 0
        counts.insert(word.clone(), count + 1)
    }
    std.sys.Stdio.write_out("\${counts.entries()}\\n")?
}`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "Now we want the words themselves, grouped by their length. Each value is a list. `push_entry` adds a word to the list of that key, and makes the list if there is none.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["red", "blue", "tan"]
    let groups: Map<u64, Vec<str>> = Map.new()
    for word in words {
        groups.push_entry(word.len(), word.clone())
    }
    std.sys.Stdio.write_out("\${groups.entries()}\\n")?
}`,
        focus: [5, 7],
        seconds: 11,
      },
      {
        text: "Go through the pairs to use the groups. The key is the length, and the value is the list.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["red", "blue", "tan"]
    let groups: Map<u64, Vec<str>> = Map.new()
    for word in words {
        groups.push_entry(word.len(), word.clone())
    }
    for (size, group) in groups.entries() {
        let list = std.text.join(group, " ")
        std.sys.Stdio.write_out("$size: $list\\n")?
    }
}`,
        focus: [9, 10, 11],
        seconds: 8,
      },
      {
        text: "A map can't be sorted, but the list of pairs can. `.0` is the key of a pair and `.1` the value. This puts the largest group first.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["blue", "red", "tan"]
    let groups: Map<u64, Vec<str>> = Map.new()
    for word in words {
        groups.push_entry(word.len(), word.clone())
    }
    let pairs = groups.entries()
    pairs.sort_by { a, b => b.1.len().cmp(a.1.len()) }
    for (size, group) in pairs {
        let list = std.text.join(group, " ")
        std.sys.Stdio.write_out("$size: $list\\n")?
    }
}`,
        focus: [9, 10],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-vote",
    title: "The vote",
    assignment:
      'Everyone votes for a name for the new office cat. Write `winner`, which returns the name with the most votes.\n\n- If names have equally many votes, the one that got its first vote earlier wins.\n- Without votes, you return an empty text.\n\nIn `["Tom", "Kit", "Kit", "Tom", "Moo"]`, Tom and Kit both have two votes. Tom was first, so Tom wins.',
    starter: `namespace lab

fn winner(votes: Vec<str>) -> str {
    // Write this.
    ""
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let votes: Vec<str> = ["Tom", "Kit", "Kit", "Tom", "Moo"]
    std.sys.Stdio.write_out("The cat is called \${winner(votes)}\\n")?
}
`,
    solution: `namespace lab

fn winner(votes: Vec<str>) -> str {
    let counts: Map<str, u64> = Map.new()
    for vote in votes {
        let count = counts.lookup(vote) ?? 0
        counts.insert(vote.clone(), count + 1)
    }
    let best = ""
    let most: u64 = 0
    for (name, count) in counts.entries() {
        if count > most {
            best = name.clone()
            most = count
        }
    }
    best
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let votes: Vec<str> = ["Tom", "Kit", "Kit", "Tom", "Moo"]
    std.sys.Stdio.write_out("The cat is called \${winner(votes)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Finds the name with the most votes",
          code: `assert winner(["Tom", "Kit", "Moo", "Kit"]) == "Kit"`,
        },
        {
          label: "Picks the first one if it's a tie",
          code: `assert winner(["Tom", "Kit", "Kit", "Tom", "Moo"]) == "Tom"
    assert winner(["Moo", "Kit", "Ace"]) == "Moo"`,
        },
        {
          label: "Works with one vote",
          code: `assert winner(["Kit"]) == "Kit"`,
        },
        {
          label: "Returns an empty text without votes",
          code: `assert winner([]) == ""`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "same-letters",
    title: "Same letters",
    assignment:
      '`listen` and `silent` have exactly the same letters in another order. Write `same_letters`, which puts such words together.\n\nIt returns a list of groups. The groups are in the order in which their first word appears, and the words in a group keep their order too. A word that matches no other word gets a group of its own.\n\n`["tea", "cup", "eat", "ate"]` becomes `[["tea", "eat", "ate"], ["cup"]]`.\n\nAll words are lowercase, from a to z. `std.bytes.of_str(word)` gives you the letters of a word as a `Vec<u8>`. A `Vec` can be the key of a map, and `map.values()` gives you a list of all values.\n\nWhich key is the same for all words in a group?',
    starter: `namespace lab

fn same_letters(words: Vec<str>) -> Vec<Vec<str>> {
    // Write this.
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["tea", "cup", "eat", "ate"]
    for group in same_letters(words) {
        std.sys.Stdio.write_out("$group\\n")?
    }
}
`,
    solution: `namespace lab

fn same_letters(words: Vec<str>) -> Vec<Vec<str>> {
    let groups: Map<Vec<u8>, Vec<str>> = Map.new()
    for word in words {
        let key = std.bytes.of_str(word)
        key.sort()
        groups.push_entry(move key, word.clone())
    }
    groups.values()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["tea", "cup", "eat", "ate"]
    for group in same_letters(words) {
        std.sys.Stdio.write_out("$group\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Puts words with the same letters together",
          code: `let groups = same_letters(["tea", "cup", "eat", "ate"])
    assert groups.len() == 2
    assert groups[0] == ["tea", "eat", "ate"]
    assert groups[1] == ["cup"]`,
        },
        {
          label: "Keeps the order of the first words",
          code: `let groups = same_letters(["on", "tip", "abc", "pit", "no"])
    assert groups.len() == 3
    assert groups[0] == ["on", "no"]
    assert groups[1] == ["tip", "pit"]
    assert groups[2] == ["abc"]`,
        },
        {
          label: "Counts how often a letter is used",
          code: `assert same_letters(["aab", "abb", "ab"]).len() == 3`,
        },
        {
          label: "Isn't fooled by letters that add up to the same",
          code: `assert same_letters(["ad", "bc"]).len() == 2`,
        },
        {
          label: "Works without words",
          code: `assert same_letters([]).len() == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "sets",
    title: "Sets",
    steps: [
      {
        text: "A `Set` holds every value only once. Adding `Ada` a second time changes nothing, so there are 2 visitors.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let visitors: Set<str> = Set.new()
    visitors.insert("Ada")
    visitors.insert("Bo")
    visitors.insert("Ada")
    std.sys.Stdio.write_out("\${visitors.len()} visitors\\n")?
}`,
        focus: [5, 7],
        seconds: 9,
      },
      {
        text: "`insert` also tells you whether the value was new. In JavaScript, you'd have to ask that first, with `has`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let visitors: Set<str> = Set.new()
    visitors.insert("Ada")
    visitors.insert("Bo")
    let is_new = visitors.insert("Ada")
    std.sys.Stdio.write_out("$is_new\\n")?
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "`contains` says whether something is in there. A list has that too, but it looks at every element. A set finds it at once, even with a million values.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let visitors: Set<str> = Set.new()
    visitors.insert("Ada")
    visitors.insert("Bo")
    let was_here = visitors.contains("Bo")
    std.sys.Stdio.write_out("$was_here\\n")?
}`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "You go through a set with `items_view`. Like a map, it keeps the order in which you added things. If you need a list of your own, `items` makes one.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let visitors: Set<str> = Set.new()
    visitors.insert("Ada")
    visitors.insert("Bo")
    for name in visitors.items_view() {
        std.sys.Stdio.write_out("$name\\n")?
    }
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "A list can keep an order that you choose, and a set knows quickly what it has. So they work well together. This removes the doubles from a list.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Bo", "Ada"]
    let seen: Set<str> = Set.new()
    let unique: Vec<str> = []
    for name in names {
        if seen.insert(name.clone()) { unique.push(name.clone()) }
    }
    std.sys.Stdio.write_out("$unique\\n")?
}`,
        focus: [8],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "seen-twice",
    title: "Seen twice",
    assignment:
      'Some people entered a contest more than once. Write `doubles`, which returns the names that are in the list at least twice.\n\n- Every name is in the result only once, no matter how often it was entered.\n- The order is that of the **second** time a name appears.\n\nIn `["Ada", "Bo", "Bo", "Cy", "Ada", "Bo"]`, Bo is there for the second time before Ada is. So the result is `["Bo", "Ada"]`.',
    starter: `namespace lab

fn doubles(names: Vec<str>) -> Vec<str> {
    // Write this.
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Bo", "Bo", "Cy", "Ada", "Bo"]
    std.sys.Stdio.write_out("\${doubles(names)}\\n")?
}
`,
    solution: `namespace lab

fn doubles(names: Vec<str>) -> Vec<str> {
    let seen: Set<str> = Set.new()
    let twice: Set<str> = Set.new()
    for name in names {
        if !seen.insert(name.clone()) {
            twice.insert(name.clone())
        }
    }
    twice.items()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Bo", "Bo", "Cy", "Ada", "Bo"]
    std.sys.Stdio.write_out("\${doubles(names)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Finds the names that come back",
          code: `assert doubles(["Ada", "Bo", "Ada"]) == ["Ada"]`,
        },
        {
          label: "Uses the order of the second time",
          code: `assert doubles(["Ada", "Bo", "Bo", "Cy", "Ada"]) == ["Bo", "Ada"]`,
        },
        {
          label: "Returns every name only once",
          code: `assert doubles(["Bo", "Bo", "Bo", "Bo"]) == ["Bo"]`,
        },
        {
          label: "Returns nothing if all names are different",
          code: `assert doubles(["Ada", "Bo"]).len() == 0
    assert doubles([]).len() == 0`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-drinks-list",
    title: "The drinks list",
    assignment:
      "The last one, and you need almost everything from this topic. Someone wrote down who wants to drink what:\n\n```\nAda: tea, coffee\nBo: coffee\n\nAda: coffee\n```\n\nWrite `drinks`, which turns that into an overview:\n\n```\ncoffee 3: Ada, Bo\ntea 1: Ada\n```\n\n- Every line of the result has a drink, how many you need, and who asked for it.\n- The drink that you need most comes first. With the same number, they go from a to z.\n- A name is on a line only once, in the order in which people first asked for that drink.\n- Skip empty lines. There may be spaces around every name and drink. Every other line has one colon and at least one drink.\n- There is no new line after the last one, and an empty input gives an empty text.\n\n`text.lines()` gives you a list of the lines.",
    starter: `namespace lab

fn drinks(notes: str) -> str {
    // Write this.
    ""
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let notes = "Ada: tea, coffee\\nBo: coffee\\n\\nAda: coffee\\n"
    std.sys.Stdio.write_out("\${drinks(notes)}\\n")?
}
`,
    solution: `namespace lab

fn drinks(notes: str) -> str {
    let people: Map<str, Vec<str>> = Map.new()
    for line in notes.lines() {
        if line.trim().is_empty() { continue }
        let parts = line.split(":")
        let name = parts[0].trim()
        for drink in parts[1].split(",") {
            people.push_entry(drink.trim(), name.clone())
        }
    }

    let pairs = people.entries()
    pairs.sort_by { a, b =>
        b.1.len().cmp(a.1.len()).then(a.0.cmp(b.0))
    }

    let result: Vec<str> = []
    for (drink, names) in pairs {
        let unique: Set<str> = Set.new()
        for name in names { unique.insert(name.clone()) }
        let list = std.text.join(unique.items(), ", ")
        result.push("$drink \${names.len()}: $list")
    }
    std.text.join(result, "\\n")
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let notes = "Ada: tea, coffee\\nBo: coffee\\n\\nAda: coffee\\n"
    std.sys.Stdio.write_out("\${drinks(notes)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Makes the overview from the example",
          code: `let notes = "Ada: tea, coffee\\nBo: coffee\\n\\nAda: coffee\\n"
    assert drinks(notes) == "coffee 3: Ada, Bo\\ntea 1: Ada"`,
        },
        {
          label: "Sorts from a to z with the same number",
          code: `assert drinks("Ada: water\\nBo: milk\\nCy: tea") == "milk 1: Bo\\ntea 1: Cy\\nwater 1: Ada"`,
        },
        {
          label: "Puts a name on a line only once",
          code: `assert drinks("Bo: tea, tea\\nAda: tea\\nBo: tea") == "tea 4: Bo, Ada"`,
        },
        {
          label: "Doesn't trip over spaces and empty lines",
          code: `assert drinks("\\n  Ada :  tea ,milk\\n   \\nBo:tea") == "tea 2: Ada, Bo\\nmilk 1: Ada"`,
        },
        { label: "Works without notes", code: `assert drinks("") == ""` },
      ],
    },
  },
]
