import type { Item } from "@/lib/roadmaps/types"

export const services: Item[] = [
  {
    kind: "lesson",
    slug: "what-a-function-needs",
    title: "What a function needs",
    steps: [
      {
        text: "You have written this line many times. `needs` is a list of what a function wants from the outside world. `std.sys.Stdio` is the terminal, for example.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Good morning\\n")?
}`,
        focus: [3],
        seconds: 10,
      },
      {
        text: "Now we move the printing to its own function. It doesn't say what it needs, so this doesn't compile.",
        code: `namespace lab

fn greet(name: str) fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Good morning, $name\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    greet("Ada")?
}`,
        focus: [3, 4, 5],
        seconds: 9,
        fails: true,
      },
      {
        text: "With `needs`, it works. In JavaScript, any function can print, read a file or call a server, and you only find out by reading all its code. Here, the first line tells you.",
        code: `namespace lab

fn greet(name: str)
    needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Good morning, $name\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    greet("Ada")?
}`,
        focus: [3, 4, 5, 6],
        seconds: 11,
      },
      {
        text: "It works the other way around too. `polite` has no `needs`, so you know for sure that it only calculates something.",
        code: `namespace lab

fn polite(name: str) -> str {
    "Good morning, $name"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${polite("Ada")}\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 9,
      },
      {
        text: "Something like the terminal is called a service. The clock is one as well. `now` gives the time in nanoseconds, so a function that wants to know the time has to say so.",
        code: `namespace lab

fn started() -> bool needs { std.sys.Clock } {
    std.sys.Clock.now() > 0
}

pub fn main()
    needs { std.sys.Stdio, std.sys.Clock }
    fails { std.sys.IoError } {
    std.sys.Stdio.write_out("started: \${started()}\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 11,
      },
      {
        text: "And `main` has to say it too. What you call, you also need. So the needs travel up, from function to function, until they reach `main`.",
        code: `namespace lab

fn started() -> bool needs { std.sys.Clock } {
    std.sys.Clock.now() > 0
}

pub fn main()
    needs { std.sys.Stdio, std.sys.Clock }
    fails { std.sys.IoError } {
    std.sys.Stdio.write_out("started: \${started()}\\n")?
}`,
        focus: [8],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "who-needs-what",
    title: "Who needs what",
    assignment: `\`print_list\` prints a shopping list, with a number before each line. It calls \`print_line\` for that. Neither of them says what it needs, so this doesn't compile.

Fix it by only changing the first lines of \`print_line\` and \`print_list\`. \`needs\` goes before \`fails\`.`,
    starter: `namespace lab

fn line(number: u64, item: str) -> str {
    "$number. $item\\n"
}

fn print_line(number: u64, item: str) fails { std.sys.IoError } {
    std.sys.Stdio.write_out(line(number, item))?
}

fn print_list(items: Vec<str>) fails { std.sys.IoError } {
    for i in 0..items.len() {
        print_line(i + 1, items[i])?
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    print_list(["milk", "bread", "apples"])?
}
`,
    solution: `namespace lab

fn line(number: u64, item: str) -> str {
    "$number. $item\\n"
}

fn print_line(number: u64, item: str)
    needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out(line(number, item))?
}

fn print_list(items: Vec<str>)
    needs { std.sys.Stdio } fails { std.sys.IoError } {
    for i in 0..items.len() {
        print_line(i + 1, items[i])?
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    print_list(["milk", "bread", "apples"])?
}
`,
    checks: {
      output: `1. milk
2. bread
3. apples`,
    },
  },
  {
    kind: "lesson",
    slug: "a-service-of-your-own",
    title: "A service of your own",
    steps: [
      {
        text: "You can make services too. This one says what a weather station can do, but not how. It's a lot like an interface in TypeScript.",
        code: `namespace lab

service Weather {
    fn degrees() -> i64
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("No weather yet\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 10,
      },
      {
        text: "`advice` asks the service for the temperature. It doesn't know where that comes from, and it doesn't have to.",
        code: `namespace lab

service Weather {
    fn degrees() -> i64
}

fn advice() -> str needs { Weather } {
    if Weather.degrees() < 10 { "A coat" } else { "No coat" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("No weather yet\\n")?
}`,
        focus: [7, 8, 9],
        seconds: 9,
      },
      {
        text: "But now you want to use it, and nobody has said where the temperature comes from. So this doesn't compile.",
        code: `namespace lab

service Weather {
    fn degrees() -> i64
}

fn advice() -> str needs { Weather } {
    if Weather.degrees() < 10 { "A coat" } else { "No coat" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${advice()}\\n")?
}`,
        focus: [12],
        seconds: 10,
        fails: true,
      },
      {
        text: "A `layer` is one way to do what the service promises. With `provide`, you choose it for everything between the braces. In winter, you need a coat.",
        code: `namespace lab

service Weather {
    fn degrees() -> i64
}

layer Weather.Winter: Weather {
    fn degrees() -> i64 { -3 }
}

fn advice() -> str needs { Weather } {
    if Weather.degrees() < 10 { "A coat" } else { "No coat" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Weather.Winter } {
        std.sys.Stdio.write_out("\${advice()}\\n")?
    }
}`,
        focus: [7, 8, 9, 16, 17, 18],
        seconds: 11,
      },
      {
        text: "A layer can take a value, so you don't need one for every temperature. `move` means that the layer becomes the owner. `advice` is still the same, but now says: no coat.",
        code: `namespace lab

service Weather {
    fn degrees() -> i64
}

layer Weather.Fixed(move value: i64): Weather {
    fn degrees() -> i64 { value }
}

fn advice() -> str needs { Weather } {
    if Weather.degrees() < 10 { "A coat" } else { "No coat" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Weather.Fixed(21) } {
        std.sys.Stdio.write_out("\${advice()}\\n")?
    }
}`,
        focus: [7, 8, 9, 16],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "add-up-the-order",
    title: "Add up the order",
    assignment: `A café has a normal menu and a cheaper one for happy hour. Both are a layer of the service \`Menu\`, and they are ready.

Fill in \`total\`. It asks \`Menu\` for the price of every item, and adds them up. If the menu doesn't have one of the items, the whole answer is \`.None\`. An empty order costs \`.Some(0)\`.

Use the service, and don't look at which layer is behind it. The checks also use a layer that you don't see in \`main\`.`,
    starter: `namespace lab

service Menu {
    fn price(item: str) -> Option<u64>
}

layer Menu.Normal: Menu {
    fn price(item: str) -> Option<u64> {
        if item == "coffee" { return .Some(300) }
        if item == "cake" { return .Some(450) }
        .None
    }
}

layer Menu.HappyHour: Menu {
    fn price(item: str) -> Option<u64> {
        if item == "coffee" { return .Some(200) }
        .None
    }
}

layer Menu.SamePrice(move cents: u64): Menu {
    fn price(_item: str) -> Option<u64> { .Some(cents) }
}

fn total(items: Vec<str>) -> Option<u64> needs { Menu } {
    .None
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let order: Vec<str> = ["coffee", "coffee", "cake"]
    let normal = provide { Menu.Normal } { total(order) }
    let happy = provide { Menu.HappyHour } { total(order) }
    std.sys.Stdio.write_out("Normal: \${normal ?? 0} cents\\n")?
    std.sys.Stdio.write_out("Happy hour has it all: \${happy.is_some()}\\n")?
}
`,
    solution: `namespace lab

service Menu {
    fn price(item: str) -> Option<u64>
}

layer Menu.Normal: Menu {
    fn price(item: str) -> Option<u64> {
        if item == "coffee" { return .Some(300) }
        if item == "cake" { return .Some(450) }
        .None
    }
}

layer Menu.HappyHour: Menu {
    fn price(item: str) -> Option<u64> {
        if item == "coffee" { return .Some(200) }
        .None
    }
}

layer Menu.SamePrice(move cents: u64): Menu {
    fn price(_item: str) -> Option<u64> { .Some(cents) }
}

fn total(items: Vec<str>) -> Option<u64> needs { Menu } {
    let sum: u64 = 0
    for item in items {
        let .Some(cents) = Menu.price(item) else { return .None }
        sum += cents
    }
    .Some(sum)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let order: Vec<str> = ["coffee", "coffee", "cake"]
    let normal = provide { Menu.Normal } { total(order) }
    let happy = provide { Menu.HappyHour } { total(order) }
    std.sys.Stdio.write_out("Normal: \${normal ?? 0} cents\\n")?
    std.sys.Stdio.write_out("Happy hour has it all: \${happy.is_some()}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Adds up the prices",
          code: `provide { Menu.Normal } {
        assert (total(["coffee", "coffee", "cake"]) ?? 0) == 1050
    }`,
        },
        {
          label: "Follows the menu that's provided",
          code: `provide { Menu.HappyHour } {
        assert (total(["coffee", "coffee"]) ?? 0) == 400
    }
    provide { Menu.SamePrice(5) } {
        assert (total(["soup", "tea", "pie"]) ?? 0) == 15
    }`,
        },
        {
          label: "Gives None if an item isn't on the menu",
          code: `provide { Menu.HappyHour } {
        assert total(["coffee", "cake"]) is .None
        assert total(["cake", "coffee"]) is .None
    }`,
        },
        {
          label: "Costs nothing without items",
          code: `provide { Menu.Normal } {
        assert (total([]) ?? 99) == 0
    }`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-guest-list",
    title: "The guest list",
    assignment: `A club decides at the door who may enter. The rule is a service, so it can be different every night. \`Entry.Everyone\` is ready.

Finish the other two layers:

- \`Entry.Adults\` lets someone in from the age of 18.
- \`Entry.Invited\` has a list of names, and only lets in the people on it, whatever their age.

\`list.contains("Ada")\` says if a list has that text.`,
    starter: `namespace lab

struct Guest { name: str, age: u64 }

service Entry {
    fn allows(guest: Guest) -> bool
}

layer Entry.Everyone: Entry {
    fn allows(_guest: Guest) -> bool { true }
}

layer Entry.Adults: Entry {
    fn allows(guest: Guest) -> bool { false }
}

layer Entry.Invited(move names: Vec<str>): Entry {
    fn allows(guest: Guest) -> bool { false }
}

fn inside(queue: Vec<Guest>) -> str needs { Entry } {
    let names: Vec<str> = []
    for guest in queue {
        if Entry.allows(guest) { names.push(guest.name.clone()) }
    }
    std.text.join(names, ", ")
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let queue: Vec<Guest> = [
        Guest { name: "Ada", age: 36 },
        Guest { name: "Tim", age: 17 },
    ]
    provide { Entry.Everyone } { std.sys.Stdio.write_out("Monday: \${inside(queue)}\\n")? }
    provide { Entry.Adults } { std.sys.Stdio.write_out("Friday: \${inside(queue)}\\n")? }
    provide { Entry.Invited(["Tim"]) } {
        std.sys.Stdio.write_out("Saturday: \${inside(queue)}\\n")?
    }
}
`,
    solution: `namespace lab

struct Guest { name: str, age: u64 }

service Entry {
    fn allows(guest: Guest) -> bool
}

layer Entry.Everyone: Entry {
    fn allows(_guest: Guest) -> bool { true }
}

layer Entry.Adults: Entry {
    fn allows(guest: Guest) -> bool { guest.age >= 18 }
}

layer Entry.Invited(move names: Vec<str>): Entry {
    fn allows(guest: Guest) -> bool { names.contains(guest.name) }
}

fn inside(queue: Vec<Guest>) -> str needs { Entry } {
    let names: Vec<str> = []
    for guest in queue {
        if Entry.allows(guest) { names.push(guest.name.clone()) }
    }
    std.text.join(names, ", ")
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let queue: Vec<Guest> = [
        Guest { name: "Ada", age: 36 },
        Guest { name: "Tim", age: 17 },
    ]
    provide { Entry.Everyone } { std.sys.Stdio.write_out("Monday: \${inside(queue)}\\n")? }
    provide { Entry.Adults } { std.sys.Stdio.write_out("Friday: \${inside(queue)}\\n")? }
    provide { Entry.Invited(["Tim"]) } {
        std.sys.Stdio.write_out("Saturday: \${inside(queue)}\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Lets in adults, from 18",
          code: `let queue: Vec<Guest> = [
        Guest { name: "Ada", age: 36 },
        Guest { name: "Tim", age: 17 },
        Guest { name: "Bo", age: 18 },
    ]
    provide { Entry.Adults } { assert inside(queue) == "Ada, Bo" }`,
        },
        {
          label: "Lets in the people on the list",
          code: `let queue: Vec<Guest> = [
        Guest { name: "Ada", age: 36 },
        Guest { name: "Tim", age: 17 },
        Guest { name: "Bo", age: 18 },
    ]
    provide { Entry.Invited(["Tim", "Ada"]) } { assert inside(queue) == "Ada, Tim" }`,
        },
        {
          label: "Lets in nobody with an empty list",
          code: `provide { Entry.Invited([]) } {
        assert !Entry.allows(Guest { name: "Ada", age: 36 })
    }`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-clock-you-control",
    title: "A clock you control",
    steps: [
      {
        text: "How do you check this function? What it says depends on the time of day. `wall` gives the time since 1970 in nanoseconds, and an hour has 3600 billion of those.",
        code: `namespace lab

fn greeting() -> str needs { std.sys.Clock } {
    let hours = std.sys.Clock.wall().ns / 3_600_000_000_000
    if hours % 24 < 12 { "Good morning" } else { "Good day" }
}

pub fn main()
    needs { std.sys.Stdio, std.sys.Clock }
    fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${greeting()}\\n")?
}`,
        focus: [3, 4, 5, 6],
        seconds: 10,
      },
      {
        text: "In JavaScript, you'd replace `Date` for the whole program with a tool like Jest, and hope you put it back. Here, you give the function another clock. On `Clock.Fixed`, it's always midnight.",
        code: `namespace lab

fn greeting() -> str needs { std.sys.Clock } {
    let hours = std.sys.Clock.wall().ns / 3_600_000_000_000
    if hours % 24 < 12 { "Good morning" } else { "Good day" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.Clock.Fixed } {
        std.sys.Stdio.write_out("\${greeting()}\\n")?
    }
}`,
        focus: [9],
        seconds: 11,
      },
      {
        text: "`Clock.Test` also starts at midnight, but you can move it forward. `std.time.seconds` makes a length of time. This prints “Good day”, at any time of the day.",
        code: `namespace lab

fn greeting() -> str needs { std.sys.Clock } {
    let hours = std.sys.Clock.wall().ns / 3_600_000_000_000
    if hours % 24 < 12 { "Good morning" } else { "Good day" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.Clock.Test } {
        std.sys.Clock.Test.advance(std.time.seconds(15 * 3600))
        std.sys.Stdio.write_out("\${greeting()}\\n")?
    }
}`,
        focus: [9, 10],
        seconds: 11,
      },
      {
        text: "`sleep` waits for a while. On this clock, it takes no real time. The clock just jumps 13 hours, so you can check a function that waits all night within a moment.",
        code: `namespace lab

fn greeting() -> str needs { std.sys.Clock } {
    let hours = std.sys.Clock.wall().ns / 3_600_000_000_000
    if hours % 24 < 12 { "Good morning" } else { "Good day" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.Clock.Test } {
        std.sys.Clock.sleep(std.time.seconds(13 * 3600))
        std.sys.Stdio.write_out("\${greeting()}\\n")?
    }
}`,
        focus: [10],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "open-or-closed",
    title: "Open or closed",
    assignment: `A shop is open every day from 9:00 to 17:30. Fill in \`is_open\`, which asks the clock what time it is.

- At 9:00 exactly, the shop is open. At 17:30 exactly, it's closed.
- The clock counts from midnight on January 1st, 1970, so it can be many days further.
- \`std.sys.Clock.wall().ns\` gives the nanoseconds. A minute has \`60_000_000_000\` of them.

\`at\` is only for trying it out. It sets a test clock to a day and a time.`,
    starter: `namespace lab

fn is_open() -> bool needs { std.sys.Clock } {
    false
}

fn at(day: i64, hour: i64, minute: i64) -> bool {
    provide { std.sys.Clock.Test } {
        let minutes = (day * 24 + hour) * 60 + minute
        std.sys.Clock.Test.advance(std.time.seconds(minutes * 60))
        is_open()
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("8:59 open: \${at(0, 8, 59)}\\n")?
    std.sys.Stdio.write_out("9:00 open: \${at(0, 9, 0)}\\n")?
}
`,
    solution: `namespace lab

fn is_open() -> bool needs { std.sys.Clock } {
    let minutes = std.sys.Clock.wall().ns / 60_000_000_000
    let today = minutes % (24 * 60)
    today >= 9 * 60 && today < 17 * 60 + 30
}

fn at(day: i64, hour: i64, minute: i64) -> bool {
    provide { std.sys.Clock.Test } {
        let minutes = (day * 24 + hour) * 60 + minute
        std.sys.Clock.Test.advance(std.time.seconds(minutes * 60))
        is_open()
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("8:59 open: \${at(0, 8, 59)}\\n")?
    std.sys.Stdio.write_out("9:00 open: \${at(0, 9, 0)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Opens at 9:00",
          code: `assert !at(0, 8, 59)
    assert at(0, 9, 0)`,
        },
        {
          label: "Closes at 17:30",
          code: `assert at(0, 17, 29)
    assert !at(0, 17, 30)
    assert !at(0, 23, 0)`,
        },
        { label: "Is closed at midnight", code: `assert !at(0, 0, 0)` },
        {
          label: "Works on other days",
          code: `assert at(20000, 12, 15)
    assert !at(20000, 7, 45)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "reading-the-screen",
    title: "Reading the screen",
    steps: [
      {
        text: "This function prints something. If you want to check that, you'd have to look at the terminal yourself.",
        code: `namespace lab

fn hello(name: str)
    needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, $name\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    hello("Ada")?
}`,
        focus: [3, 4, 5, 6],
        seconds: 9,
      },
      {
        text: "But the terminal is a service, so you can provide another one. `Stdio.Null` throws everything away. Now only the last line shows up.",
        code: `namespace lab

fn hello(name: str)
    needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, $name\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.Stdio.Null } {
        hello("Ada")?
    }
    std.sys.Stdio.write_out("Did you see that?\\n")?
}`,
        focus: [9, 10, 11],
        seconds: 11,
      },
      {
        text: "`Stdio.Capture` keeps it. With `stdout_text`, you get everything that was printed. It could be something that isn't text, so it can fail, and `??` gives a text for that case.",
        code: `namespace lab

fn hello(name: str)
    needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, $name\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let text = provide { std.sys.Stdio.Capture } {
        hello("Ada")?
        std.sys.Stdio.Capture.stdout_text() ?? ""
    }
    std.sys.Stdio.write_out("\${text.len()} characters\\n")?
}`,
        focus: [9, 10, 11, 12],
        seconds: 12,
      },
      {
        text: "So why did `main` work all this time, without `provide`? A service can have a default layer. If `main` needs the service, Blood builds that one for you.",
        code: `namespace lab

service Language default Language.English {
    fn hello() -> str
}

layer Language.English: Language {
    fn hello() -> str { "Hello" }
}

pub fn main()
    needs { std.sys.Stdio, Language }
    fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${Language.hello()}\\n")?
}`,
        focus: [3, 7, 11, 12, 13, 14],
        seconds: 11,
      },
      {
        text: "For `Stdio`, the default is the real terminal. And you can always provide another layer for a part of your program. This prints both languages.",
        code: `namespace lab

service Language default Language.English { fn hello() -> str }

layer Language.English: Language {
    fn hello() -> str { "Hello" }
}

layer Language.Dutch: Language {
    fn hello() -> str { "Hallo" }
}

pub fn main()
    needs { std.sys.Stdio, Language }
    fails { std.sys.IoError } {
    let dutch = provide { Language.Dutch } { Language.hello() }
    std.sys.Stdio.write_out("$dutch\\n")?
    std.sys.Stdio.write_out("\${Language.hello()}\\n")?
}`,
        focus: [9, 10, 11, 16, 17],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-egg-timer",
    title: "The egg timer",
    assignment: `Write \`egg_timer\`. It counts down, one line per second, and then says that the eggs are done. For 3 seconds, it prints:

\`\`\`
3
2
1
Done
\`\`\`

After each number, it waits one second with \`std.sys.Clock.sleep(std.time.seconds(1))\`. So \`Done\` comes exactly 3 seconds after the start. With 0 seconds, it only prints \`Done\`, and doesn't wait.

\`fails\` is already there, because printing can fail. Decide yourself what the function needs, and add that to its first line. \`main\` uses a test clock, so you don't have to wait for your eggs.`,
    starter: `namespace lab

fn egg_timer(seconds: u64) fails { std.sys.IoError } {
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.Clock.Test } {
        egg_timer(3)?
        let passed = std.sys.Clock.Test.reading() / 1_000_000_000
        std.sys.Stdio.write_out("It took $passed seconds\\n")?
    }
}
`,
    solution: `namespace lab

fn egg_timer(seconds: u64)
    needs { std.sys.Stdio, std.sys.Clock } fails { std.sys.IoError } {
    for passed in 0..seconds {
        std.sys.Stdio.write_out("\${seconds - passed}\\n")?
        std.sys.Clock.sleep(std.time.seconds(1))
    }
    std.sys.Stdio.write_out("Done\\n")?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { std.sys.Clock.Test } {
        egg_timer(3)?
        let passed = std.sys.Clock.Test.reading() / 1_000_000_000
        std.sys.Stdio.write_out("It took $passed seconds\\n")?
    }
}
`,
    checks: {
      output: `3
2
1
Done
It took 3 seconds`,
      tests: [
        {
          label: "Counts down to 1",
          code: `let text = provide { std.sys.Stdio.Capture, std.sys.Clock.Test } {
        egg_timer(5)?
        std.sys.Stdio.Capture.stdout_text()?
    }
    assert text == "5\\n4\\n3\\n2\\n1\\nDone\\n"`,
        },
        {
          label: "Waits one second after each number",
          code: `let time = provide { std.sys.Stdio.Null, std.sys.Clock.Test } {
        egg_timer(12)?
        std.sys.Clock.Test.reading()
    }
    assert time == 12_000_000_000`,
        },
        {
          label: "Is done right away with 0 seconds",
          code: `provide { std.sys.Stdio.Capture, std.sys.Clock.Test } {
        egg_timer(0)?
        assert std.sys.Stdio.Capture.stdout_text()? == "Done\\n"
        assert std.sys.Clock.Test.reading() == 0
    }`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-layer-that-remembers",
    title: "A layer that remembers",
    steps: [
      {
        text: "Some services have to remember something, like the next number in the queue. In JavaScript, that would often be a global variable. Blood doesn't have those. So where does the number go?",
        code: `namespace lab

service Queue {
    fn next() -> u64
}

layer Queue.Always(move number: u64): Queue {
    fn next() -> u64 { number }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Queue.Always(7) } {
        let first = Queue.next()
        std.sys.Stdio.write_out("$first, \${Queue.next()}\\n")?
    }
}`,
        focus: [3, 4, 5, 7, 8, 9],
        seconds: 11,
      },
      {
        text: "A layer can keep something of its own with `let`, as long as its `provide` runs. Normally, that can't change. In a `Shared<Mutex<u64>>` it can: that's a number with a lock around it.",
        code: `namespace lab

service Queue {
    fn next() -> u64
}

layer Queue.From(move first: u64): Queue {
    let number: Shared<Mutex<u64>> = Shared.new_mutex(first)
    fn next() -> u64 { 0 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Queue.From(7) } {
        let first = Queue.next()
        std.sys.Stdio.write_out("$first, \${Queue.next()}\\n")?
    }
}`,
        focus: [7, 8, 9],
        seconds: 12,
      },
      {
        text: "`with_mutex` lends the number to your closure, and only one at a time gets it. `n` is the number itself, so you can change it. The last line is what you get back.",
        code: `namespace lab

service Queue {
    fn next() -> u64
}

layer Queue.From(move first: u64): Queue {
    let number: Shared<Mutex<u64>> = Shared.new_mutex(first)
    fn next() -> u64 {
        number.with_mutex { n =>
            n += 1
            n - 1
        }
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Queue.From(7) } {
        let first = Queue.next()
        std.sys.Stdio.write_out("$first, \${Queue.next()}\\n")?
    }
}`,
        focus: [9, 10, 11, 12, 13, 14, 15],
        seconds: 12,
      },
      {
        text: "Every `provide` starts with a fresh one. So on Tuesday, you start at 1 again, and one check can never disturb the next. With a global variable, that goes wrong all the time.",
        code: `namespace lab

service Queue { fn next() -> u64 }

layer Queue.From(move first: u64): Queue {
    let number: Shared<Mutex<u64>> = Shared.new_mutex(first)
    fn next() -> u64 {
        number.with_mutex { n =>
            n += 1
            n - 1
        }
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let monday = provide { Queue.From(7) } { Queue.next() }
    let tuesday = provide { Queue.From(1) } { Queue.next() }
    std.sys.Stdio.write_out("$monday, $tuesday\\n")?
}`,
        focus: [16, 17],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "limited-stock",
    title: "Limited stock",
    assignment: `A shop has a number of umbrellas, and they sell out. Finish the layer \`Stock.Memory\`, which keeps count.

- \`take(amount)\` takes umbrellas out of the stock, and returns \`true\`. If there aren't enough, it takes **none**, and returns \`false\`.
- \`left()\` says how many there are.

\`Stock.Memory(5)\` starts with 5. The \`Mutex\` is already there.`,
    starter: `namespace lab

service Stock {
    fn take(amount: u64) -> bool
    fn left() -> u64
}

layer Stock.Memory(move start: u64): Stock {
    let count: Shared<Mutex<u64>> = Shared.new_mutex(start)

    fn take(amount: u64) -> bool { false }

    fn left() -> u64 { 0 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Stock.Memory(5) } {
        let first = Stock.take(3)
        let second = Stock.take(3)
        std.sys.Stdio.write_out("$first, $second, \${Stock.left()} left\\n")?
    }
}
`,
    solution: `namespace lab

service Stock {
    fn take(amount: u64) -> bool
    fn left() -> u64
}

layer Stock.Memory(move start: u64): Stock {
    let count: Shared<Mutex<u64>> = Shared.new_mutex(start)

    fn take(amount: u64) -> bool {
        count.with_mutex { n =>
            if amount > n {
                false
            } else {
                n -= amount
                true
            }
        }
    }

    fn left() -> u64 { count.with_mutex { n => n } }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Stock.Memory(5) } {
        let first = Stock.take(3)
        let second = Stock.take(3)
        std.sys.Stdio.write_out("$first, $second, \${Stock.left()} left\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Starts with what you give it",
          code: `provide { Stock.Memory(5) } { assert Stock.left() == 5 }
    provide { Stock.Memory(80) } { assert Stock.left() == 80 }`,
        },
        {
          label: "Takes umbrellas out of the stock",
          code: `provide { Stock.Memory(5) } {
        assert Stock.take(2)
        assert Stock.take(1)
        assert Stock.left() == 2
    }`,
        },
        {
          label: "Takes none if there aren't enough",
          code: `provide { Stock.Memory(5) } {
        assert Stock.take(3)
        assert !Stock.take(3)
        assert Stock.left() == 2
    }`,
        },
        {
          label: "Can sell the last ones",
          code: `provide { Stock.Memory(4) } {
        assert Stock.take(4)
        assert Stock.left() == 0
        assert !Stock.take(1)
    }`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-layer-around-a-layer",
    title: "A layer around a layer",
    steps: [
      {
        text: "This service sends messages. The layer behind it only makes a text of them, so you can see what happens.",
        code: `namespace lab

service Post {
    fn send(to: str) -> str
}

layer Post.Letter: Post {
    fn send(to: str) -> str { "letter to $to" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Post.Letter } {
        std.sys.Stdio.write_out("\${Post.send("Ada")}\\n")?
    }
}`,
        focus: [3, 4, 5, 7, 8, 9],
        seconds: 9,
      },
      {
        text: "This layer is a `Post`, and also needs a `Post`. So it's a wrapper: inside, `Post.send` goes to the layer below. Express calls this middleware.",
        code: `namespace lab

service Post {
    fn send(to: str) -> str
}

layer Post.Letter: Post {
    fn send(to: str) -> str { "letter to $to" }
}

layer Post.Stamped: Post needs { Post } {
    fn send(to: str) -> str { "[stamp] \${Post.send(to)}" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Post.Letter } {
        std.sys.Stdio.write_out("\${Post.send("Ada")}\\n")?
    }
}`,
        focus: [11, 12, 13],
        seconds: 12,
      },
      {
        text: "Provide them together, with the wrapper behind the layer that it wraps. The code that sends something doesn't notice anything.",
        code: `namespace lab

service Post {
    fn send(to: str) -> str
}

layer Post.Letter: Post {
    fn send(to: str) -> str { "letter to $to" }
}

layer Post.Stamped: Post needs { Post } {
    fn send(to: str) -> str { "[stamp] \${Post.send(to)}" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Post.Letter, Post.Stamped } {
        std.sys.Stdio.write_out("\${Post.send("Ada")}\\n")?
    }
}`,
        focus: [16, 17, 18],
        seconds: 10,
      },
      {
        text: "With more wrappers, the order matters. The last one is on the outside, so your call gets there first. This prints `[box] [stamp] letter to Ada`.",
        code: `namespace lab

service Post { fn send(to: str) -> str }

layer Post.Letter: Post {
    fn send(to: str) -> str { "letter to $to" }
}

layer Post.Boxed: Post needs { Post } {
    fn send(to: str) -> str { "[box] \${Post.send(to)}" }
}

layer Post.Stamped: Post needs { Post } {
    fn send(to: str) -> str { "[stamp] \${Post.send(to)}" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Post.Letter, Post.Stamped, Post.Boxed } {
        std.sys.Stdio.write_out("\${Post.send("Ada")}\\n")?
    }
}`,
        focus: [9, 10, 11, 14],
        seconds: 12,
      },
      {
        text: "A wrapper can also need other services. This one writes down every message with `eprintln`, which prints a line and can't fail. That's logging, without touching any other code.",
        code: `namespace lab

service Post { fn send(to: str) -> str }

layer Post.Letter: Post {
    fn send(to: str) -> str { "letter to $to" }
}

layer Post.Logged: Post needs { Post, std.sys.Stdio } {
    fn send(to: str) -> str {
        std.sys.Stdio.eprintln("sending to $to")
        Post.send(to)
    }
}

pub fn main() needs { std.sys.Stdio } {
    provide { Post.Letter, Post.Logged } {
        std.sys.Stdio.eprintln(Post.send("Ada"))
    }
}`,
        focus: [9, 10, 11, 12, 13, 14],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "remember-the-rate",
    title: "Remember the rate",
    assignment: `Asking a bank for an exchange rate is slow, and the rate stays the same all day. So write a wrapper that remembers. \`Rates.Cached\` asks the layer below only the **first** time for each currency. After that, it gives the same answer without asking.

\`Rates.Bank\` counts how often it's asked. \`Calls\` is a second service of that same layer, so you can see the count.

Two things that help: \`map.lookup(key)\` gives an \`Option\`, and a \`Map\` needs a key of its own, so \`clone\` it. Don't forget that 0 can be a rate too.`,
    starter: `namespace lab

service Rates { fn rate(currency: str) -> u64 }

service Calls { fn count() -> u64 }

layer Rates.Bank: Rates, Calls {
    let calls: Shared<Mutex<u64>> = Shared.new_mutex(0)

    fn rate(currency: str) -> u64 {
        calls.with_mutex { n => n += 1 }
        if currency == "USD" { return 108 }
        if currency == "GBP" { return 84 }
        0
    }

    fn count() -> u64 { calls.with_mutex { n => n } }
}

layer Rates.Cached: Rates needs { Rates } {
    let known: Shared<Mutex<Map<str, u64>>> = Shared.new_mutex(Map.new())

    fn rate(currency: str) -> u64 {
        Rates.rate(currency)
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Rates.Bank, Rates.Cached } {
        let sum = Rates.rate("USD") + Rates.rate("USD")
        std.sys.Stdio.write_out("Sum $sum, asked \${Calls.count()} times\\n")?
    }
}
`,
    solution: `namespace lab

service Rates { fn rate(currency: str) -> u64 }

service Calls { fn count() -> u64 }

layer Rates.Bank: Rates, Calls {
    let calls: Shared<Mutex<u64>> = Shared.new_mutex(0)

    fn rate(currency: str) -> u64 {
        calls.with_mutex { n => n += 1 }
        if currency == "USD" { return 108 }
        if currency == "GBP" { return 84 }
        0
    }

    fn count() -> u64 { calls.with_mutex { n => n } }
}

layer Rates.Cached: Rates needs { Rates } {
    let known: Shared<Mutex<Map<str, u64>>> = Shared.new_mutex(Map.new())

    fn rate(currency: str) -> u64 {
        let before = known.with_mutex { map => map.lookup(currency) }
        if before is .Some(rate) { return rate }
        let rate = Rates.rate(currency)
        known.with_mutex { map => map.insert(currency.clone(), rate) }
        rate
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Rates.Bank, Rates.Cached } {
        let sum = Rates.rate("USD") + Rates.rate("USD")
        std.sys.Stdio.write_out("Sum $sum, asked \${Calls.count()} times\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Gives the rates of the bank",
          code: `provide { Rates.Bank, Rates.Cached } {
        assert Rates.rate("USD") == 108
        assert Rates.rate("GBP") == 84
        assert Rates.rate("USD") == 108
    }`,
        },
        {
          label: "Asks only once for each currency",
          code: `provide { Rates.Bank, Rates.Cached } {
        for currency in ["USD", "GBP", "USD", "USD", "GBP"] {
            let _ = Rates.rate(currency)
        }
        assert Calls.count() == 2
    }`,
        },
        {
          label: "Asks nothing if you ask nothing",
          code: `provide { Rates.Bank, Rates.Cached } { assert Calls.count() == 0 }`,
        },
        {
          label: "Remembers a rate of 0",
          code: `provide { Rates.Bank, Rates.Cached } {
        assert Rates.rate("XYZ") == 0
        assert Rates.rate("XYZ") == 0
        assert Calls.count() == 1
    }`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "services-that-fail",
    title: "Services that fail",
    steps: [
      {
        text: "Sending mail can go wrong, so the service says so with `fails`. Everyone who uses it knows what to expect.",
        code: `namespace lab

struct Bounced {}

service Mail {
    fn send(to: str) fails { Bounced }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Ready to send\\n")?
}`,
        focus: [3, 5, 6, 7],
        seconds: 9,
      },
      {
        text: "`invite` counts how many mails arrive. `try` turns the call into a `Result`, so one that bounces doesn't stop the rest.",
        code: `namespace lab

struct Bounced {}

service Mail {
    fn send(to: str) fails { Bounced }
}

fn invite(names: Vec<str>) -> u64 needs { Mail } {
    names.count { name => (try Mail.send(name)).is_ok() }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Ready to send\\n")?
}`,
        focus: [9, 10, 11],
        seconds: 10,
      },
      {
        text: "But does it work if nothing arrives? You don't have to wait until your mail server breaks. A layer that always fails takes one line. This prints 0.",
        code: `namespace lab

struct Bounced {}

service Mail {
    fn send(to: str) fails { Bounced }
}

layer Mail.Broken: Mail {
    fn send(_to: str) fails { Bounced } { fail Bounced {} }
}

fn invite(names: Vec<str>) -> u64 needs { Mail } {
    names.count { name => (try Mail.send(name)).is_ok() }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Mail.Broken } {
        let count = invite(["Ada", "Linus"])
        std.sys.Stdio.write_out("$count arrived\\n")?
    }
}`,
        focus: [9, 10, 11, 18],
        seconds: 11,
      },
      {
        text: "A layer may also promise more than the service. This one never fails, so it leaves out `fails`. The other way around isn't allowed. Now all mail arrives.",
        code: `namespace lab

struct Bounced {}

service Mail {
    fn send(to: str) fails { Bounced }
}

layer Mail.Perfect: Mail {
    fn send(_to: str) {}
}

fn invite(names: Vec<str>) -> u64 needs { Mail } {
    names.count { name => (try Mail.send(name)).is_ok() }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Mail.Perfect } {
        let count = invite(["Ada", "Linus"])
        std.sys.Stdio.write_out("$count arrived\\n")?
    }
}`,
        focus: [9, 10, 11],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "place-an-order",
    title: "Place an order",
    assignment: `The last one. A shop sells things that are in stock, to people who can pay. \`Stock.Memory\` is ready. You write the rest.

First finish the layer \`Wallet.Memory(money)\`, which starts with an amount. \`pay\` takes the price out of it. If there isn't enough, it fails with \`TooExpensive\`, and \`missing\` says how much more you need. Then nothing is taken.

Then fill in \`order\`, which buys one item, in this order:

1. Take the item with \`Stock.take\`. If that gives \`false\`, fail with \`SoldOut\`, and don't touch the money.
2. Pay the price.
3. If paying fails, bring the item back with \`Stock.put_back\`, and fail with the same \`TooExpensive\`.

One trap: decide inside \`with_mutex\`, but \`fail\` after it.`,
    starter: `namespace lab

struct SoldOut {}

struct TooExpensive { missing: u64 }

service Stock {
    fn take() -> bool
    fn put_back()
    fn left() -> u64
}

service Wallet {
    fn pay(price: u64) fails { TooExpensive }
    fn money() -> u64
}

layer Stock.Memory(move start: u64): Stock {
    let count: Shared<Mutex<u64>> = Shared.new_mutex(start)

    fn take() -> bool {
        count.with_mutex { n =>
            let enough = n > 0
            if enough { n -= 1 }
            enough
        }
    }

    fn put_back() { count.with_mutex { n => n += 1 } }

    fn left() -> u64 { count.with_mutex { n => n } }
}

layer Wallet.Memory(move start: u64): Wallet {
    let cents: Shared<Mutex<u64>> = Shared.new_mutex(start)

    fn pay(price: u64) fails { TooExpensive } {}

    fn money() -> u64 { 0 }
}

fn order(price: u64)
    needs { Stock, Wallet } fails { SoldOut, TooExpensive } {
    fail SoldOut {}
}

fn try_order(price: u64) -> str needs { Stock, Wallet } {
    try {
        order(price)?
        "bought"
    } catch {
        SoldOut {} => "sold out",
        TooExpensive { missing } => "$missing short",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Stock.Memory(2), Wallet.Memory(100) } {
        std.sys.Stdio.write_out("\${try_order(70)}\\n")?
        std.sys.Stdio.write_out("\${try_order(70)}\\n")?
        std.sys.Stdio.write_out("\${try_order(30)}\\n")?
        std.sys.Stdio.write_out("\${try_order(30)}\\n")?
    }
}
`,
    solution: `namespace lab

struct SoldOut {}

struct TooExpensive { missing: u64 }

service Stock {
    fn take() -> bool
    fn put_back()
    fn left() -> u64
}

service Wallet {
    fn pay(price: u64) fails { TooExpensive }
    fn money() -> u64
}

layer Stock.Memory(move start: u64): Stock {
    let count: Shared<Mutex<u64>> = Shared.new_mutex(start)

    fn take() -> bool {
        count.with_mutex { n =>
            let enough = n > 0
            if enough { n -= 1 }
            enough
        }
    }

    fn put_back() { count.with_mutex { n => n += 1 } }

    fn left() -> u64 { count.with_mutex { n => n } }
}

layer Wallet.Memory(move start: u64): Wallet {
    let cents: Shared<Mutex<u64>> = Shared.new_mutex(start)

    fn pay(price: u64) fails { TooExpensive } {
        let missing: u64 = cents.with_mutex { n =>
            if price > n {
                price - n
            } else {
                n -= price
                0
            }
        }
        if missing > 0 { fail TooExpensive { missing } }
    }

    fn money() -> u64 { cents.with_mutex { n => n } }
}

fn order(price: u64)
    needs { Stock, Wallet } fails { SoldOut, TooExpensive } {
    if !Stock.take() { fail SoldOut {} }
    try {
        Wallet.pay(price)?
    } catch {
        TooExpensive { missing } => {
            Stock.put_back()
            fail TooExpensive { missing }
        }
    }
}

fn try_order(price: u64) -> str needs { Stock, Wallet } {
    try {
        order(price)?
        "bought"
    } catch {
        SoldOut {} => "sold out",
        TooExpensive { missing } => "$missing short",
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    provide { Stock.Memory(2), Wallet.Memory(100) } {
        std.sys.Stdio.write_out("\${try_order(70)}\\n")?
        std.sys.Stdio.write_out("\${try_order(70)}\\n")?
        std.sys.Stdio.write_out("\${try_order(30)}\\n")?
        std.sys.Stdio.write_out("\${try_order(30)}\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Takes money out of the wallet",
          code: `provide { Wallet.Memory(100) } {
        Wallet.pay(60)?
        assert Wallet.money() == 40
        Wallet.pay(40)?
        assert Wallet.money() == 0
    }`,
        },
        {
          label: "Takes nothing if there isn't enough",
          code: `provide { Wallet.Memory(50) } {
        let missing = try { Wallet.pay(80)?; 0u64 } catch { TooExpensive { missing } => missing }
        assert missing == 30
        assert Wallet.money() == 50
    }`,
        },
        {
          label: "Buys an item",
          code: `provide { Stock.Memory(3), Wallet.Memory(100) } {
        assert try_order(70) == "bought"
        assert Stock.left() == 2
        assert Wallet.money() == 30
    }`,
        },
        {
          label: "Doesn't touch the money if it's sold out",
          code: `provide { Stock.Memory(0), Wallet.Memory(100) } {
        assert try_order(70) == "sold out"
        assert Wallet.money() == 100
    }`,
        },
        {
          label: "Brings the item back if you can't pay",
          code: `provide { Stock.Memory(1), Wallet.Memory(100) } {
        assert try_order(170) == "70 short"
        assert Stock.left() == 1
        assert Wallet.money() == 100
    }`,
        },
      ],
    },
  },
]
