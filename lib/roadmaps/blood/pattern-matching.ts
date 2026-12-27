import type { Item } from "@/lib/roadmaps/types"

export const patternMatching: Item[] = [
  {
    kind: "lesson",
    slug: "match-on-values",
    title: "Match on values",
    steps: [
      {
        text: "You know `match` with the variants of an enum. It works with numbers too. The first arm that fits is the one that runs.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${medal(1)}\\n")?
}

fn medal(place: u64) -> str {
    match place {
        1 => "Gold",
        2 => "Silver",
        3 => "Bronze",
        _ => "Nothing",
    }
}`,
        focus: [8, 9, 10, 11, 12],
        seconds: 9,
      },
      {
        text: "The `_` fits everything. A `u64` has far too many values to list, so without it some are missing, and it doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${medal(1)}\\n")?
}

fn medal(place: u64) -> str {
    match place {
        1 => "Gold",
        2 => "Silver",
        3 => "Bronze",
    }
}`,
        focus: [8, 9, 10, 11],
        seconds: 9,
        fails: true,
      },
      {
        text: "What's before the arrow is called a pattern. With `|` you put more than one in the same arm. It means “or”.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${medal(3)}\\n")?
}

fn medal(place: u64) -> str {
    match place {
        1 => "Gold",
        2 | 3 => "Silver or bronze",
        _ => "Nothing",
    }
}`,
        focus: [10],
        seconds: 10,
      },
      {
        text: "The order matters, because the first arm that fits wins. If `_` comes first, the others can never run. Blood sees that, and it doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${medal(1)}\\n")?
}

fn medal(place: u64) -> str {
    match place {
        _ => "Nothing",
        1 => "Gold",
        2 | 3 => "Silver or bronze",
    }
}`,
        focus: [9, 10],
        seconds: 11,
        fails: true,
      },
      {
        text: "Texts work the same way. Capitals matter, just like with `==`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${place("silver")}\\n")?
}

fn place(medal: str) -> u64 {
    match medal {
        "gold" => 1,
        "silver" => 2,
        "bronze" => 3,
        _ => 0,
    }
}`,
        focus: [7, 8, 9, 10, 11],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-four-seasons",
    title: "The four seasons",
    assignment:
      "`season` should give the season for the number of a month: December, January and February are winter, March to May is spring, June to August is summer, and September to November is autumn. For any other number, it gives `No such month`.\n\nIt doesn't compile, and there is more than one thing wrong. When it does compile, check whether every month is in the right place.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${season(1)}\\n")?
    std.sys.Stdio.write_out("\${season(12)}\\n")?
}

fn season(month: u64) -> str {
    match month {
        1, 2, 12 => "winter",
        3 | 4 | 5 | 6 => "spring",
        _ => "No such month",
        6 | 7 | 8 => "summer",
        9 | 10 | 11 => "autumn",
    }
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${season(1)}\\n")?
    std.sys.Stdio.write_out("\${season(12)}\\n")?
}

fn season(month: u64) -> str {
    match month {
        1 | 2 | 12 => "winter",
        3 | 4 | 5 => "spring",
        6 | 7 | 8 => "summer",
        9 | 10 | 11 => "autumn",
        _ => "No such month",
    }
}
`,
    checks: {
      tests: [
        {
          label: "Knows winter, also in December",
          code: `assert season(1) == "winter"
    assert season(2) == "winter"
    assert season(12) == "winter"`,
        },
        {
          label: "Knows spring and summer",
          code: `assert season(3) == "spring"
    assert season(5) == "spring"
    assert season(6) == "summer"
    assert season(8) == "summer"`,
        },
        {
          label: "Knows autumn",
          code: `assert season(9) == "autumn"
    assert season(11) == "autumn"`,
        },
        {
          label: "Says it if there is no such month",
          code: `assert season(0) == "No such month"
    assert season(13) == "No such month"`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "guards",
    title: "Guards",
    steps: [
      {
        text: "Instead of `_`, you can write a name. It also fits everything, but now you can use the value in that arm.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${size(4)}\\n")?
}

fn size(people: u64) -> str {
    match people {
        0 => "Nobody",
        1 => "Alone",
        n => "A group of $n",
    }
}`,
        focus: [11],
        seconds: 9,
      },
      {
        text: "With an `if` behind the pattern, the arm only counts if the condition is true too. That's called a guard.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${size(40)}\\n")?
}

fn size(people: u64) -> str {
    match people {
        0 => "Nobody",
        1 => "Alone",
        n if n < 10 => "A group of $n",
        n => "A crowd of $n",
    }
}`,
        focus: [11, 12],
        seconds: 10,
      },
      {
        text: "In other languages you could write `2..10` as a pattern. Blood doesn't have that, so this doesn't compile. Use a guard for it.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${size(4)}\\n")?
}

fn size(people: u64) -> str {
    match people {
        0 => "Nobody",
        1 => "Alone",
        2..10 => "A group",
        n => "A crowd of $n",
    }
}`,
        focus: [11],
        seconds: 9,
        fails: true,
      },
      {
        text: "Blood doesn't work out what your guards say together. You and I see that these two cover everything, but it wants an arm without a guard. This doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${size(4)}\\n")?
}

fn size(people: u64) -> str {
    match people {
        n if n < 10 => "A group of $n",
        n if n >= 10 => "A crowd of $n",
    }
}`,
        focus: [9, 10],
        seconds: 11,
        fails: true,
      },
      {
        text: "So leave out the last guard. If you get there, it has to be 10 or more anyway.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${size(4)}\\n")?
}

fn size(people: u64) -> str {
    match people {
        n if n < 10 => "A group of $n",
        n => "A crowd of $n",
    }
}`,
        focus: [10],
        seconds: 9,
      },
      {
        text: "Guards also work with an enum. Here, the first arm is only for a delay of more than an hour.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let train = Train.Late { minutes: 90 }
    std.sys.Stdio.write_out("\${advice(train)}\\n")?
}

enum Train { OnTime, Late { minutes: u64 } }

fn advice(train: Train) -> str {
    match train {
        .Late { minutes } if minutes > 60 => "Take the bus",
        .Late { minutes } => "Wait $minutes minutes",
        .OnTime => "Run",
    }
}`,
        focus: [12],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "how-long-ago",
    title: "How long ago",
    assignment:
      "An app shows when a message was sent. Write `ago`, which gets the number of seconds since then, and gives back a text:\n\n- Less than a minute: `just now`\n- Less than an hour: `1 minute ago`, `2 minutes ago`, and so on\n- Less than a day: `1 hour ago`, `2 hours ago`\n- Otherwise: `1 day ago`, `2 days ago`\n\nRound down, so 119 seconds is still 1 minute. Look out for the `s`: it's only there if it's more than one.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${ago(45)}\\n")?
    std.sys.Stdio.write_out("\${ago(7300)}\\n")?
}

fn ago(seconds: u64) -> str {
    "" // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${ago(45)}\\n")?
    std.sys.Stdio.write_out("\${ago(7300)}\\n")?
}

fn ago(seconds: u64) -> str {
    match seconds {
        s if s < 60 => "just now",
        s if s < 3600 => count(s / 60, "minute"),
        s if s < 86400 => count(s / 3600, "hour"),
        s => count(s / 86400, "day"),
    }
}

fn count(number: u64, unit: str) -> str {
    match number {
        1 => "1 $unit ago",
        n => "$n \${unit}s ago",
    }
}
`,
    checks: {
      tests: [
        {
          label: "Says just now in the first minute",
          code: `assert ago(0) == "just now"
    assert ago(59) == "just now"`,
        },
        {
          label: "Counts minutes",
          code: `assert ago(120) == "2 minutes ago"
    assert ago(3599) == "59 minutes ago"`,
        },
        {
          label: "Counts hours and days",
          code: `assert ago(7300) == "2 hours ago"
    assert ago(86399) == "23 hours ago"
    assert ago(864000) == "10 days ago"`,
        },
        {
          label: "Leaves out the s for one",
          code: `assert ago(60) == "1 minute ago"
    assert ago(119) == "1 minute ago"
    assert ago(3600) == "1 hour ago"
    assert ago(86400) == "1 day ago"`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "two-at-once",
    title: "Two at once",
    steps: [
      {
        text: "A tuple is a few values together, between parentheses. They can have different types. You take it apart by giving every part a name.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let guest = ("Ada", 36u64)
    let (name, age) = guest
    std.sys.Stdio.write_out("$name is $age\\n")?
}`,
        focus: [4, 5],
        seconds: 9,
      },
      {
        text: "In a `match`, a tuple lets you look at two things at once. Each pattern has a part for the first and a part for the second.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${take(true, false)}\\n")?
}

fn take(rain: bool, wind: bool) -> str {
    match (rain, wind) {
        (true, true) => "A raincoat",
        (true, false) => "An umbrella",
        (false, true) => "A kite",
        (false, false) => "Nothing",
    }
}`,
        focus: [8, 9, 10],
        seconds: 10,
      },
      {
        text: "A `_` in one place means that this part doesn't matter. Without rain, it's the same with and without wind.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${take(false, true)}\\n")?
}

fn take(rain: bool, wind: bool) -> str {
    match (rain, wind) {
        (true, true) => "A raincoat",
        (true, false) => "An umbrella",
        (false, _) => "Nothing",
    }
}`,
        focus: [11],
        seconds: 9,
      },
      {
        text: "Blood checks all the combinations too. Here, rain without wind is missing, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${take(false, true)}\\n")?
}

fn take(rain: bool, wind: bool) -> str {
    match (rain, wind) {
        (true, true) => "A raincoat",
        (false, _) => "Nothing",
    }
}`,
        focus: [8, 9, 10],
        seconds: 10,
        fails: true,
      },
      {
        text: "It works with enums as well, and with `|`. These two may cross if one of them waits.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${safe(.Red, .Green)}\\n")?
}

enum Light { Red, Green }

fn safe(cars: Light, bikes: Light) -> bool {
    match (cars, bikes) {
        (.Red, _) | (_, .Red) => true,
        (.Green, .Green) => false,
    }
}`,
        focus: [10, 11, 12],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "mixing-paint",
    title: "Mixing paint",
    assignment:
      "Write `mix`. It says what you get if you mix two colors of paint.\n\n- Red and yellow is orange, yellow and blue is green, and red and blue is purple. It doesn't matter which one you put in first.\n- Two times the same color stays that color, also for orange, green, purple and brown.\n- Everything else becomes brown.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${mix(.Yellow, .Red)}\\n")?
}

@derive(Copy, Eq, Show)
enum Paint { Red, Yellow, Blue, Orange, Green, Purple, Brown }

fn mix(a: Paint, b: Paint) -> Paint {
    .Brown // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${mix(.Yellow, .Red)}\\n")?
}

@derive(Copy, Eq, Show)
enum Paint { Red, Yellow, Blue, Orange, Green, Purple, Brown }

fn mix(a: Paint, b: Paint) -> Paint {
    match (a, b) {
        (.Red, .Yellow) | (.Yellow, .Red) => .Orange,
        (.Yellow, .Blue) | (.Blue, .Yellow) => .Green,
        (.Red, .Blue) | (.Blue, .Red) => .Purple,
        (x, y) if x == y => x,
        _ => .Brown,
    }
}
`,
    checks: {
      tests: [
        {
          label: "Mixes two colors",
          code: `assert "\${mix(.Red, .Yellow)}" == "Paint.Orange"
    assert "\${mix(.Yellow, .Blue)}" == "Paint.Green"
    assert "\${mix(.Red, .Blue)}" == "Paint.Purple"`,
        },
        {
          label: "Works the other way around",
          code: `assert "\${mix(.Yellow, .Red)}" == "Paint.Orange"
    assert "\${mix(.Blue, .Yellow)}" == "Paint.Green"
    assert "\${mix(.Blue, .Red)}" == "Paint.Purple"`,
        },
        {
          label: "Keeps a color that you mix with itself",
          code: `assert "\${mix(.Red, .Red)}" == "Paint.Red"
    assert "\${mix(.Green, .Green)}" == "Paint.Green"`,
        },
        {
          label: "Makes brown of everything else",
          code: `assert "\${mix(.Red, .Yellow)}" == "Paint.Orange"
    assert "\${mix(.Orange, .Blue)}" == "Paint.Brown"
    assert "\${mix(.Brown, .Red)}" == "Paint.Brown"`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "patterns-in-patterns",
    title: "Patterns in patterns",
    steps: [
      {
        text: "A pattern can take a struct apart as well. Here, every field you name becomes a variable.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room { floor: 2, number: 14 }
    std.sys.Stdio.write_out("\${label(room)}\\n")?
}

struct Room { floor: u64, number: u64 }

fn label(room: Room) -> str {
    match room {
        Room { floor, number } => "Room $floor.$number",
    }
}`,
        focus: [12],
        seconds: 9,
      },
      {
        text: "Behind a colon you can put another pattern. This arm only fits if the floor is 0. The two dots mean that you don't care about the other fields.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room { floor: 0, number: 14 }
    std.sys.Stdio.write_out("\${label(room)}\\n")?
}

struct Room { floor: u64, number: u64 }

fn label(room: Room) -> str {
    match room {
        Room { floor: 0, .. } => "Ground floor",
        Room { floor, number } => "Room $floor.$number",
    }
}`,
        focus: [12],
        seconds: 10,
      },
      {
        text: "That works at any depth. A guest may have a room or not, so that's an `Option` with a room in it.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room { floor: 0, number: 14 }
    std.sys.Stdio.write_out("\${label(.Some(room))}\\n")?
}

struct Room { floor: u64, number: u64 }

fn label(room: Option<Room>) -> str {
    match room {
        .None => "No room yet",
        .Some(Room { floor: 0, .. }) => "Ground floor",
        .Some(Room { floor, number }) => "Room $floor.$number",
    }
}`,
        focus: [10, 12, 13, 14],
        seconds: 9,
      },
      {
        text: "And Blood still sees what's missing. Nothing handles a room on another floor here, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room { floor: 0, number: 14 }
    std.sys.Stdio.write_out("\${label(.Some(room))}\\n")?
}

struct Room { floor: u64, number: u64 }

fn label(room: Option<Room>) -> str {
    match room {
        .None => "No room yet",
        .Some(Room { floor: 0, .. }) => "Ground floor",
    }
}`,
        focus: [11, 12, 13],
        seconds: 11,
        fails: true,
      },
      {
        text: "A pattern looks like the value it fits. So read it that way: something, with a room in it, on floor 0. Without patterns, you'd need an `if` for each of those.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${label(.None)}\\n")?
}

struct Room { floor: u64, number: u64 }

fn label(room: Option<Room>) -> str {
    match room {
        .None => "No room yet",
        .Some(Room { floor: 0, .. }) => "Ground floor",
        .Some(Room { floor, number }) => "Room $floor.$number",
    }
}`,
        focus: [12],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "at-the-gate",
    title: "At the gate",
    assignment:
      "You check the tickets at a museum. Write `check`, which gives back what the gate shows for a visitor on a certain day. The rules, in this order:\n\n- Children under 12 always go in: `Welcome, kid`.\n- Without a ticket: `Buy a ticket`.\n- A day ticket is only good on that day. Otherwise it's `Wrong day`.\n- A year pass is good up to and including its last day. After that it's `Expired`.\n- If the ticket is good, it's `Welcome`.\n\nDays are just numbers here. Try to do it with one `match`.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let visitor = Visitor { age: 30, ticket: .Some(.Day { day: 5 }) }
    std.sys.Stdio.write_out("\${check(visitor, 5)}\\n")?
}

enum Ticket { Day { day: u64 }, Year { last: u64 } }

struct Visitor {
    age: u64,
    ticket: Option<Ticket>,
}

fn check(visitor: Visitor, today: u64) -> str {
    "" // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let visitor = Visitor { age: 30, ticket: .Some(.Day { day: 5 }) }
    std.sys.Stdio.write_out("\${check(visitor, 5)}\\n")?
}

enum Ticket { Day { day: u64 }, Year { last: u64 } }

struct Visitor {
    age: u64,
    ticket: Option<Ticket>,
}

fn check(visitor: Visitor, today: u64) -> str {
    match visitor {
        Visitor { age, .. } if age < 12 => "Welcome, kid",
        Visitor { ticket: .None, .. } => "Buy a ticket",
        Visitor { ticket: .Some(.Day { day }), .. } if day != today => "Wrong day",
        Visitor { ticket: .Some(.Year { last }), .. } if last < today => "Expired",
        _ => "Welcome",
    }
}
`,
    checks: {
      tests: [
        {
          label: "Lets children in, whatever they have",
          code: `assert check(Visitor { age: 11, ticket: .None }, 5) == "Welcome, kid"
    assert check(Visitor { age: 3, ticket: .Some(.Day { day: 1 }) }, 5) == "Welcome, kid"`,
        },
        {
          label: "Asks for a ticket from 12 years",
          code: `assert check(Visitor { age: 12, ticket: .None }, 5) == "Buy a ticket"`,
        },
        {
          label: "Checks the day of a day ticket",
          code: `assert check(Visitor { age: 30, ticket: .Some(.Day { day: 5 }) }, 5) == "Welcome"
    assert check(Visitor { age: 30, ticket: .Some(.Day { day: 4 }) }, 5) == "Wrong day"
    assert check(Visitor { age: 30, ticket: .Some(.Day { day: 6 }) }, 5) == "Wrong day"`,
        },
        {
          label: "Accepts a year pass until its last day",
          code: `assert check(Visitor { age: 30, ticket: .Some(.Year { last: 9 }) }, 5) == "Welcome"
    assert check(Visitor { age: 30, ticket: .Some(.Year { last: 5 }) }, 5) == "Welcome"
    assert check(Visitor { age: 30, ticket: .Some(.Year { last: 4 }) }, 5) == "Expired"`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "is",
    title: "Is",
    steps: [
      {
        text: "Often you care about only one variant. Then a whole `match` is a lot of code for one line, with an arm that does nothing.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let table: Option<u64> = .Some(7)
    match table {
        .Some(place) => {
            std.sys.Stdio.write_out("Your table: $place\\n")?
        }
        .None => {}
    }
}`,
        focus: [5, 6, 9],
        seconds: 9,
      },
      {
        text: "`is` looks whether a value fits a pattern. If it does, you can use the names from the pattern between the braces.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let table: Option<u64> = .Some(7)
    if table is .Some(place) {
        std.sys.Stdio.write_out("Your table: $place\\n")?
    }
}`,
        focus: [5, 6, 7],
        seconds: 9,
      },
      {
        text: "After `&&` you can use them already. This one only runs for a table above 5.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let table: Option<u64> = .Some(7)
    if table is .Some(place) && place > 5 {
        std.sys.Stdio.write_out("Table $place, outside\\n")?
    }
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "After `||`, you can't. The left side may not have fitted, and then there is no `place`. So this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let table: Option<u64> = .Some(7)
    if table is .Some(place) || place > 5 {
        std.sys.Stdio.write_out("You have a table\\n")?
    }
}`,
        focus: [5],
        seconds: 10,
        fails: true,
      },
      {
        text: "`is` gives you a `bool`, so you can use it everywhere. An `_` fits any value, if you only want to know that there is one. This prints true and false.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let table: Option<u64> = .Some(7)
    let seated = table is .Some(_)
    std.sys.Stdio.write_out("$seated \${table is .None}\\n")?
}`,
        focus: [5, 6],
        seconds: 10,
      },
      {
        text: "It's handy in a loop. Everything that doesn't fit is simply skipped. This adds up 2 and 4, so it prints 6.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let orders: Vec<Option<u64>> = [.Some(2), .None, .Some(4)]
    let total: u64 = 0
    for order in orders {
        if order is .Some(cups) { total += cups }
    }
    std.sys.Stdio.write_out("$total\\n")?
}`,
        focus: [7],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-highest-bid",
    title: "The highest bid",
    assignment:
      "People bid on an old bike. Write `highest`, which gives back the highest bid, or `.None` if there is none.\n\n- Somebody can also pass. That doesn't count.\n- `Double` means twice the highest bid so far. If there's no bid yet, it doesn't count either.\n- A bid that's lower than the highest one doesn't change anything.\n\nNote that a bid of 0 is a real bid.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let bids: Vec<Bid> = [.Offer { euros: 20 }, .Pass, .Double]
    std.sys.Stdio.write_out("\${highest(bids)}\\n")?
}

enum Bid { Pass, Offer { euros: u64 }, Double }

fn highest(bids: Vec<Bid>) -> Option<u64> {
    .None // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let bids: Vec<Bid> = [.Offer { euros: 20 }, .Pass, .Double]
    std.sys.Stdio.write_out("\${highest(bids)}\\n")?
}

enum Bid { Pass, Offer { euros: u64 }, Double }

fn highest(bids: Vec<Bid>) -> Option<u64> {
    let best: Option<u64> = .None
    for bid in bids {
        match (bid, best) {
            (.Offer { euros }, .None) => best = .Some(euros),
            (.Offer { euros }, .Some(old)) if euros > old => best = .Some(euros),
            (.Double, .Some(old)) => best = .Some(old * 2),
            _ => {}
        }
    }
    best
}
`,
    checks: {
      tests: [
        {
          label: "Finds the highest offer",
          code: `assert "\${highest([.Offer { euros: 5 }, .Offer { euros: 9 }, .Offer { euros: 7 }])}" == "\${Option.Some(9u64)}"`,
        },
        {
          label: "Skips people who pass",
          code: `assert "\${highest([.Pass, .Offer { euros: 5 }, .Pass])}" == "\${Option.Some(5u64)}"`,
        },
        {
          label: "Doubles the highest bid so far",
          code: `assert "\${highest([.Offer { euros: 20 }, .Offer { euros: 3 }, .Double])}" == "\${Option.Some(40u64)}"
    assert "\${highest([.Offer { euros: 20 }, .Double, .Offer { euros: 30 }, .Double])}" == "\${Option.Some(80u64)}"`,
        },
        {
          label: "Ignores a double without a bid before it",
          code: `assert "\${highest([.Double, .Offer { euros: 4 }])}" == "\${Option.Some(4u64)}"
    assert "\${highest([.Double, .Pass])}" == "Option.None"`,
        },
        {
          label: "Knows the difference between 0 and nothing",
          code: `assert "\${highest([.Offer { euros: 0 }])}" == "\${Option.Some(0u64)}"
    assert "\${highest([])}" == "Option.None"`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "let-else",
    title: "Let else",
    steps: [
      {
        text: "This function works, but the code that matters is inside the braces. With three of these checks, it would be three levels deep.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${invite(.Some("Ada"))}\\n")?
}

fn invite(guest: Option<str>) -> str {
    if guest is .Some(name) {
        "Dear $name, please come"
    } else {
        "Nobody to invite"
    }
}`,
        focus: [8, 9, 10],
        seconds: 9,
      },
      {
        text: "`let` with an `else` turns it around. If the value fits the pattern, `name` is there for the rest of the function. If not, the `else` runs.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${invite(.Some("Ada"))}\\n")?
}

fn invite(guest: Option<str>) -> str {
    let .Some(name) = guest else {
        return "Nobody to invite"
    }
    "Dear $name, please come"
}`,
        focus: [8, 9, 10, 11],
        seconds: 11,
      },
      {
        text: "The `else` has to leave, for example with `return`. Otherwise the code would go on without a `name`. This one doesn't leave, so it doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${invite(.Some("Ada"))}\\n")?
}

fn invite(guest: Option<str>) -> str {
    let .Some(name) = guest else {
        "Nobody to invite"
    }
    "Dear $name, please come"
}`,
        focus: [8, 9, 10],
        seconds: 11,
        fails: true,
      },
      {
        text: "And you can't leave out the `else`. The guest may be `.None`, and then this pattern doesn't fit. This doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${invite(.Some("Ada"))}\\n")?
}

fn invite(guest: Option<str>) -> str {
    let .Some(name) = guest
    "Dear $name, please come"
}`,
        focus: [8],
        seconds: 9,
        fails: true,
      },
      {
        text: "In a loop, `continue` and `break` are ways to leave too. Here, `.None` goes straight to the next round.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let guests: Vec<Option<str>> = [.Some("Ada"), .None]
    for guest in guests {
        let .Some(name) = guest else { continue }
        std.sys.Stdio.write_out("Dear $name, please come\\n")?
    }
}`,
        focus: [6],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "family-tree",
    title: "Family tree",
    assignment:
      "A family tree is a list of people. `mother` is the place of someone's mother in that same list, or `.None` if nobody knows who she is.\n\nWrite `ancestor`. It starts with the person at place `start`, goes a number of mothers up, and gives back the place where it ends. So 1 step is the mother, and 2 steps is her mother.\n\n- If it gets to someone whose mother isn't known, and it has to go further, the answer is `.None`.\n- 0 steps is the person you started with.\n- If `start` isn't in the list, the answer is `.None`, also for 0 steps. A mother is always in the list.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let people: Vec<Person> = [
        Person { name: "Ada", mother: .Some(2) },
        Person { name: "Grace", mother: .None },
        Person { name: "Anne", mother: .Some(1) },
    ]
    if ancestor(people, 0, 2) is .Some(place) {
        std.sys.Stdio.write_out("\${people[place].name}\\n")?
    } else {
        std.sys.Stdio.write_out("Nobody knows\\n")?
    }
}

struct Person {
    name: str,
    mother: Option<u64>,
}

fn ancestor(people: Vec<Person>, start: u64, steps: u64) -> Option<u64> {
    .None // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let people: Vec<Person> = [
        Person { name: "Ada", mother: .Some(2) },
        Person { name: "Grace", mother: .None },
        Person { name: "Anne", mother: .Some(1) },
    ]
    if ancestor(people, 0, 2) is .Some(place) {
        std.sys.Stdio.write_out("\${people[place].name}\\n")?
    } else {
        std.sys.Stdio.write_out("Nobody knows\\n")?
    }
}

struct Person {
    name: str,
    mother: Option<u64>,
}

fn ancestor(people: Vec<Person>, start: u64, steps: u64) -> Option<u64> {
    if start >= people.len() {
        return .None
    }
    let place = start
    for _ in 0..steps {
        let .Some(mother) = people[place].mother else {
            return .None
        }
        place = mother
    }
    .Some(place)
}
`,
    checks: {
      tests: [
        {
          label: "Finds the mother",
          code: `let people: Vec<Person> = [Person { name: "A", mother: .Some(1) }, Person { name: "B", mother: .None }]
    assert "\${ancestor(people, 0, 1)}" == "\${Option.Some(1u64)}"`,
        },
        {
          label: "Goes up more than one step",
          code: `let people: Vec<Person> = [
        Person { name: "A", mother: .None },
        Person { name: "B", mother: .Some(0) },
        Person { name: "C", mother: .Some(1) },
        Person { name: "D", mother: .Some(2) },
    ]
    assert "\${ancestor(people, 3, 2)}" == "\${Option.Some(1u64)}"
    assert "\${ancestor(people, 3, 3)}" == "\${Option.Some(0u64)}"`,
        },
        {
          label: "Gives none if it has to go further than it can",
          code: `let people: Vec<Person> = [Person { name: "A", mother: .Some(1) }, Person { name: "B", mother: .None }]
    assert "\${ancestor(people, 0, 1)}" == "\${Option.Some(1u64)}"
    assert "\${ancestor(people, 0, 2)}" == "Option.None"
    assert "\${ancestor(people, 1, 5)}" == "Option.None"`,
        },
        {
          label: "Stays where it is for 0 steps",
          code: `let people: Vec<Person> = [Person { name: "A", mother: .None }]
    assert "\${ancestor(people, 0, 0)}" == "\${Option.Some(0u64)}"`,
        },
        {
          label: "Gives none if the start isn't in the list",
          code: `let people: Vec<Person> = [Person { name: "A", mother: .None }]
    assert "\${ancestor(people, 0, 0)}" == "\${Option.Some(0u64)}"
    assert "\${ancestor(people, 1, 0)}" == "Option.None"
    assert "\${ancestor([], 0, 1)}" == "Option.None"`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "enums-in-themselves",
    title: "Enums in themselves",
    steps: [
      {
        text: "A variant can hold values of its own enum. `Add` holds two other expressions, and those can be an `Add` again. That's a recursive enum.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
}

enum Expr {
    Num(i64),
    Add(Expr, Expr),
}`,
        focus: [6, 7, 8, 9],
        seconds: 10,
      },
      {
        text: "This is 1 + (2 + 3). It looks like a tree: `Add` at the top, and a number at the end of every branch.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum = Expr.Add(.Num(1), .Add(.Num(2), .Num(3)))
}

enum Expr {
    Num(i64),
    Add(Expr, Expr),
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "A function for a tree often calls itself. A number is its own answer. For an `Add`, you first calculate both sides, and then add them up. This prints 6.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum = Expr.Add(.Num(1), .Add(.Num(2), .Num(3)))
    std.sys.Stdio.write_out("\${eval(sum)}\\n")?
}

enum Expr {
    Num(i64),
    Add(Expr, Expr),
}

fn eval(expr: Expr) -> i64 {
    match expr {
        .Num(n) => n,
        .Add(a, b) => eval(a) + eval(b),
    }
}`,
        focus: [13, 15, 16],
        seconds: 12,
      },
      {
        text: "You never have to think about the whole tree. Each arm is about one piece, and trusts `eval` for what's inside. It ends because every piece is smaller.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum = Expr.Add(.Num(1), .Add(.Num(2), .Num(3)))
    std.sys.Stdio.write_out("\${eval(sum)}\\n")?
}

enum Expr {
    Num(i64),
    Add(Expr, Expr),
}

fn eval(expr: Expr) -> i64 {
    match expr {
        .Num(n) => n,
        .Add(a, b) => eval(a) + eval(b),
    }
}`,
        focus: [16],
        seconds: 10,
      },
      {
        text: "Do you want to do something else with the same tree? Then you write another function in the same shape. This one counts the numbers in it.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum = Expr.Add(.Num(1), .Add(.Num(2), .Num(3)))
    std.sys.Stdio.write_out("\${count(sum)} numbers\\n")?
}

enum Expr {
    Num(i64),
    Add(Expr, Expr),
}

fn count(expr: Expr) -> u64 {
    match expr {
        .Num(_) => 1,
        .Add(a, b) => count(a) + count(b),
    }
}`,
        focus: [13, 15, 16],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "full-disk",
    title: "Full disk",
    assignment:
      "Your disk is full. An `Entry` is a file or a folder, and a folder has a list of other entries in it, which can be folders too. Write two functions:\n\n- `size` gives the size of everything in an entry together. An empty folder is 0.\n- `largest` gives the size of the largest single file in it, or `.None` if there is no file in it at all. A file of 0 is still a file.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let photos = Entry.Folder { items: [.File { size: 40 }, .File { size: 25 }] }
    std.sys.Stdio.write_out("\${size(photos)}\\n")?
    std.sys.Stdio.write_out("\${largest(photos)}\\n")?
}

enum Entry {
    File { size: u64 },
    Folder { items: Vec<Entry> },
}

fn size(entry: Entry) -> u64 {
    0 // Replace this.
}

fn largest(entry: Entry) -> Option<u64> {
    .None // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let photos = Entry.Folder { items: [.File { size: 40 }, .File { size: 25 }] }
    std.sys.Stdio.write_out("\${size(photos)}\\n")?
    std.sys.Stdio.write_out("\${largest(photos)}\\n")?
}

enum Entry {
    File { size: u64 },
    Folder { items: Vec<Entry> },
}

fn size(entry: Entry) -> u64 {
    match entry {
        .File { size } => size,
        .Folder { items } => {
            let total: u64 = 0
            for item in items {
                total += size(item)
            }
            total
        }
    }
}

fn largest(entry: Entry) -> Option<u64> {
    match entry {
        .File { size } => .Some(size),
        .Folder { items } => {
            let best: Option<u64> = .None
            for item in items {
                let .Some(found) = largest(item) else { continue }
                if best is .Some(old) && old >= found { continue }
                best = .Some(found)
            }
            best
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Gives the size of a file",
          code: `assert size(.File { size: 7 }) == 7`,
        },
        {
          label: "Adds up folders in folders",
          code: `let inner = Entry.Folder { items: [.File { size: 3 }, .Folder { items: [.File { size: 10 }] }] }
    assert size(inner) == 13
    assert size(.Folder { items: [.File { size: 1 }, .Folder { items: [] }, .Folder { items: [.File { size: 2 }] }] }) == 3`,
        },
        {
          label: "Finds the largest file, however deep",
          code: `let disk = Entry.Folder { items: [.File { size: 3 }, .Folder { items: [.Folder { items: [.File { size: 10 }] }, .File { size: 4 }] }, .File { size: 5 }] }
    assert "\${largest(disk)}" == "\${Option.Some(10u64)}"`,
        },
        {
          label: "Gives none if there are only folders",
          code: `assert "\${largest(.File { size: 7 })}" == "\${Option.Some(7u64)}"
    assert "\${largest(.Folder { items: [] })}" == "Option.None"
    assert "\${largest(.Folder { items: [.Folder { items: [] }] })}" == "Option.None"`,
        },
        {
          label: "Counts a file of 0 as a file",
          code: `assert "\${largest(.Folder { items: [.File { size: 0 }] })}" == "\${Option.Some(0u64)}"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "only-the-brackets-you-need",
    title: "Only the brackets you need",
    assignment:
      "Write `show`, which turns an expression into a text. `Add` becomes `a + b`, and `Mul` becomes `a * b`, with a space on both sides.\n\nYou know from school that `*` goes before `+`. So use brackets only where they're needed: around an `Add` that is directly inside a `Mul`, on either side. That gives `(1 + 2) * 3`, but `1 + 2 * 3` and `1 + 2 + 3` stay without.\n\nThink about what a side of a `Mul` needs that a side of an `Add` doesn't. A second function may help.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${show(.Mul(.Add(.Num(1), .Num(2)), .Num(3)))}\\n")?
}

enum Expr {
    Num(i64),
    Add(Expr, Expr),
    Mul(Expr, Expr),
}

fn show(expr: Expr) -> str {
    "" // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${show(.Mul(.Add(.Num(1), .Num(2)), .Num(3)))}\\n")?
}

enum Expr {
    Num(i64),
    Add(Expr, Expr),
    Mul(Expr, Expr),
}

fn show(expr: Expr) -> str {
    match expr {
        .Num(n) => "$n",
        .Add(a, b) => "\${show(a)} + \${show(b)}",
        .Mul(a, b) => "\${factor(a)} * \${factor(b)}",
    }
}

// One side of a Mul.
fn factor(expr: Expr) -> str {
    let text = show(expr)
    if expr is .Add(_, _) { "($text)" } else { text }
}
`,
    checks: {
      tests: [
        {
          label: "Shows a number",
          code: `assert show(.Num(42)) == "42"
    assert show(.Num(-3)) == "-3"`,
        },
        {
          label: "Leaves out brackets that aren't needed",
          code: `assert show(.Add(.Num(1), .Num(2))) == "1 + 2"
    assert show(.Add(.Num(1), .Mul(.Num(2), .Num(3)))) == "1 + 2 * 3"
    assert show(.Add(.Num(1), .Add(.Num(2), .Num(3)))) == "1 + 2 + 3"
    assert show(.Mul(.Num(1), .Mul(.Num(2), .Num(3)))) == "1 * 2 * 3"`,
        },
        {
          label: "Puts brackets around a sum on the left or right",
          code: `assert show(.Mul(.Add(.Num(1), .Num(2)), .Num(3))) == "(1 + 2) * 3"
    assert show(.Mul(.Num(3), .Add(.Num(1), .Num(2)))) == "3 * (1 + 2)"`,
        },
        {
          label: "Works for a deeper tree",
          code: `let sum = Expr.Add(.Num(1), .Mul(.Num(2), .Add(.Num(3), .Num(4))))
    assert show(sum) == "1 + 2 * (3 + 4)"
    assert show(.Mul(sum, .Add(.Num(5), .Num(6)))) == "(1 + 2 * (3 + 4)) * (5 + 6)"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "simplify",
    title: "Simplify",
    assignment:
      "The last one, and the hardest. Some calculations are longer than they have to be. Write `simplify`, which makes an expression as short as it can with these rules. `X` is a value you don't know.\n\n- Two numbers become one: `2 + 3` is `5`, and `2 * 3` is `6`.\n- Adding 0 does nothing: `x + 0` and `0 + x` are `x`.\n- Multiplying by 1 does nothing: `x * 1` and `1 * x` are `x`.\n- Multiplying by 0 gives 0: `x * 0` and `0 * x` are `0`.\n- Everything else stays as it is, in the same order.\n\nThe rules work at every level, with any expression in the place of `x`. A simple piece can make the piece around it simple too: `x * (1 + -1)` is first `x * 0`, and then `0`. So think about what you simplify first: the outside or the inside.\n\nOne thing about Blood: a piece that you get from a `match` isn't yours, just like a parameter. You may only read it. To give it back, or put it in a new expression, write `.clone()` behind it, as in `a.clone()`. An answer that you put in your own `let` is yours, so there you don't need it. The next topic explains why. For now, look at one side at a time, because a `match` on a tuple of two expressions often doesn't compile here.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum = Expr.Add(.Mul(.X, .Num(1)), .Mul(.Num(0), .X))
    std.sys.Stdio.write_out("\${simplify(sum)}\\n")?
}

@derive(Eq, Show)
enum Expr {
    X,
    Num(i64),
    Add(Expr, Expr),
    Mul(Expr, Expr),
}

fn simplify(expr: Expr) -> Expr {
    expr.clone() // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sum = Expr.Add(.Mul(.X, .Num(1)), .Mul(.Num(0), .X))
    std.sys.Stdio.write_out("\${simplify(sum)}\\n")?
}

@derive(Eq, Show)
enum Expr {
    X,
    Num(i64),
    Add(Expr, Expr),
    Mul(Expr, Expr),
}

fn simplify(expr: Expr) -> Expr {
    match expr {
        .X => .X,
        .Num(n) => .Num(n),
        // The inside first, so a rule can use what comes out of it.
        .Add(a, b) => {
            let a = simplify(a)
            let b = simplify(b)
            if a is .Num(x) && b is .Num(y) { return .Num(x + y) }
            if a is .Num(0) { return b }
            if b is .Num(0) { return a }
            .Add(a, b)
        }
        .Mul(a, b) => {
            let a = simplify(a)
            let b = simplify(b)
            if a is .Num(x) && b is .Num(y) { return .Num(x * y) }
            if a is .Num(0) || b is .Num(0) { return .Num(0) }
            if a is .Num(1) { return b }
            if b is .Num(1) { return a }
            .Mul(a, b)
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Calculates with two numbers",
          code: `assert "\${simplify(.Add(.Num(2), .Num(3)))}" == "\${Expr.Num(5)}"
    assert "\${simplify(.Mul(.Num(2), .Num(3)))}" == "\${Expr.Num(6)}"`,
        },
        {
          label: "Removes a 0 from a sum",
          code: `assert "\${simplify(.Add(.X, .Num(0)))}" == "\${Expr.X}"
    assert "\${simplify(.Add(.Num(0), .X))}" == "\${Expr.X}"`,
        },
        {
          label: "Knows what times 1 and times 0 do",
          code: `assert "\${simplify(.Mul(.X, .Num(1)))}" == "\${Expr.X}"
    assert "\${simplify(.Mul(.Num(1), .X))}" == "\${Expr.X}"
    assert "\${simplify(.Mul(.X, .Num(0)))}" == "\${Expr.Num(0)}"
    assert "\${simplify(.Mul(.Num(0), .X))}" == "\${Expr.Num(0)}"`,
        },
        {
          label: "Keeps what can't be simpler",
          code: `assert "\${simplify(.Add(.X, .Num(0)))}" == "\${Expr.X}"
    assert "\${simplify(.Add(.Num(2), .X))}" == "\${Expr.Add(.Num(2), .X)}"
    assert "\${simplify(.Mul(.X, .X))}" == "\${Expr.Mul(.X, .X)}"`,
        },
        {
          label: "Simplifies the inside before the outside",
          code: `assert "\${simplify(.Mul(.X, .Add(.Num(1), .Num(-1))))}" == "\${Expr.Num(0)}"
    let deep = Expr.Add(.Mul(.Num(0), .X), .Mul(.X, .Add(.Num(0), .Num(1))))
    assert "\${simplify(deep)}" == "\${Expr.X}"
    let part = Expr.Mul(.Add(.X, .Num(0)), .Add(.X, .Mul(.Num(2), .Num(2))))
    assert "\${simplify(part)}" == "\${Expr.Mul(.X, .Add(.X, .Num(4)))}"`,
        },
      ],
    },
  },
]
