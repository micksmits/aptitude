import type { Item } from "@/lib/roadmaps/types"

export const failures: Item[] = [
  {
    kind: "lesson",
    slug: "a-function-that-can-fail",
    title: "A function that can fail",
    steps: [
      {
        text: "In JavaScript, any function can throw, and nothing warns you. In Blood, it's in the signature. After `fails` you see what can go wrong: here you may be `Broke`.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let left = pay(10, 4) ?? 0
    std.sys.Stdio.write_out("$left left\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "`fail` stops the function right away, like `throw`. You give it a value that tells what is wrong. It's a normal struct, so it can say how much you are short.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let left = pay(10, 4) ?? 0
    std.sys.Stdio.write_out("$left left\\n")?
}`,
        focus: [3, 6],
        seconds: 10,
      },
      {
        text: "You already know `??`. If `pay` fails, you get the value behind it. 12 is more than 10, so this prints 0.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let left = pay(10, 12) ?? 0
    std.sys.Stdio.write_out("$left left\\n")?
}`,
        focus: [11],
        seconds: 9,
      },
      {
        text: "You can't forget about it. Without the `??`, nobody says what should happen if it fails, so this doesn't compile.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let left = pay(10, 12)
    std.sys.Stdio.write_out("$left left\\n")?
}`,
        focus: [11],
        seconds: 9,
        fails: true,
      },
      {
        text: "The function itself can't hide it either. If it uses `fail` and the signature doesn't mention that, it doesn't compile.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 {
    if price > money { fail Broke { short: price - money } }
    money - price
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let left = pay(10, 12)
    std.sys.Stdio.write_out("$left left\\n")?
}`,
        focus: [5, 6],
        seconds: 9,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "closed-on-monday",
    title: "Closed on Monday",
    assignment:
      "A museum is closed on day 1 of the week. The other days have a price. The program should print:\n\n```\nDay 1: 0 euros\nDay 6: 15 euros\n```\n\nIt doesn't compile, for two reasons. One is in `price`, the other in `main`. For a day on which the museum is closed, `main` should use 0.",
    starter: `namespace lab

struct Closed { day: u64 }

fn price(day: u64) -> u64 {
    if day == 1 { fail Closed { day } }
    if day >= 6 { 15 } else { 12 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let monday = price(1)
    let saturday = price(6)
    std.sys.Stdio.write_out("Day 1: $monday euros\\n")?
    std.sys.Stdio.write_out("Day 6: $saturday euros\\n")?
}
`,
    solution: `namespace lab

struct Closed { day: u64 }

fn price(day: u64) -> u64 fails { Closed } {
    if day == 1 { fail Closed { day } }
    if day >= 6 { 15 } else { 12 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let monday = price(1) ?? 0
    let saturday = price(6) ?? 0
    std.sys.Stdio.write_out("Day 1: $monday euros\\n")?
    std.sys.Stdio.write_out("Day 6: $saturday euros\\n")?
}
`,
    checks: { output: "Day 1: 0 euros\nDay 6: 15 euros" },
  },
  {
    kind: "challenge",
    slug: "the-elevator",
    title: "The elevator",
    assignment:
      "An elevator can carry `max` kilos. Write `enter`, which lets someone in, and returns how many kilos can still be added.\n\nIf it gets too heavy, `enter` fails with `TooHeavy`. In `over`, you say how many kilos it would be over the maximum. Nobody gets in then, so `load` stays the same. Exactly the maximum is fine.\n\nWith a load of 250 and a maximum of 300, someone of 40 kilos gets in, and you return 10. Someone of 70 kilos doesn't, and `over` is 20.\n\n`@derive(Eq, Show)` lets the checks compare and print your failure. Leave it there.",
    starter: `namespace lab

struct Elevator { load: u64, max: u64 }

@derive(Eq, Show)
struct TooHeavy { over: u64 }

fn enter(mut elevator: Elevator, kilos: u64) -> u64 fails { TooHeavy } {
    // Write this.
    0
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let elevator = Elevator { load: 250, max: 300 }
    let first = enter(mut elevator, 40) ?? 0
    std.sys.Stdio.write_out("Room for $first kilos\\n")?
    let second = enter(mut elevator, 70) ?? 0
    std.sys.Stdio.write_out("Room for $second kilos\\n")?
}
`,
    solution: `namespace lab

struct Elevator { load: u64, max: u64 }

@derive(Eq, Show)
struct TooHeavy { over: u64 }

fn enter(mut elevator: Elevator, kilos: u64) -> u64 fails { TooHeavy } {
    let load = elevator.load + kilos
    if load > elevator.max {
        fail TooHeavy { over: load - elevator.max }
    }
    elevator.load = load
    elevator.max - load
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let elevator = Elevator { load: 250, max: 300 }
    let first = enter(mut elevator, 40) ?? 0
    std.sys.Stdio.write_out("Room for $first kilos\\n")?
    let second = enter(mut elevator, 70) ?? 0
    std.sys.Stdio.write_out("Room for $second kilos\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Lets someone in",
          code: `let elevator = Elevator { load: 250, max: 300 }
    assert enter(mut elevator, 40)? == 10
    assert elevator.load == 290`,
        },
        {
          label: "Says how much it is too heavy",
          code: `let elevator = Elevator { load: 250, max: 300 }
    let result = try enter(mut elevator, 70)
    assert result == .Err(TooHeavy { over: 20 })`,
        },
        {
          label: "Lets nobody in when it fails",
          code: `let elevator = Elevator { load: 250, max: 300 }
    let result = try enter(mut elevator, 70)
    assert result.is_err()
    assert elevator.load == 250`,
        },
        {
          label: "Accepts exactly the maximum",
          code: `let elevator = Elevator { load: 250, max: 300 }
    assert enter(mut elevator, 50)? == 0
    assert elevator.load == 300`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "passing-it-on",
    title: "Passing it on",
    steps: [
      {
        text: "Often a function can't solve the problem itself. `?` then passes the failure on: if `pay` fails, `lunch` stops there and fails with the same value.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

fn lunch(money: u64) -> u64 fails { Broke } {
    let left = pay(money, 6)?
    left
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${lunch(10) ?? 0} left\\n")?
}`,
        focus: [11],
        seconds: 10,
      },
      {
        text: "If nothing goes wrong, `?` just gives you the value. So you can write the steps below each other, as if they always work.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

fn lunch(money: u64) -> u64 fails { Broke } {
    let left = pay(money, 6)?
    pay(left, 3)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${lunch(10) ?? 0} left\\n")?
}`,
        focus: [11, 12],
        seconds: 10,
      },
      {
        text: "A failure that you pass on can also come out of `lunch`. So it belongs in that signature too, or it doesn't compile.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

fn lunch(money: u64) -> u64 {
    let left = pay(money, 6)?
    pay(left, 3)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${lunch(10)} left\\n")?
}`,
        focus: [10],
        seconds: 9,
        fails: true,
      },
      {
        text: "A function can fail in more than one way. Then you name all of them, with a comma in between.",
        code: `namespace lab

struct Broke { short: u64 }
struct Closed {}

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

fn lunch(money: u64, hour: u64) -> u64 fails { Broke, Closed } {
    if hour < 12 { fail Closed {} }
    let left = pay(money, 6)?
    pay(left, 3)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${lunch(10, 13) ?? 0} left\\n")?
}`,
        focus: [4, 11, 12],
        seconds: 10,
      },
      {
        text: "Now you can read all of `main`. Printing can fail, with a `std.sys.IoError`. The `?` passes that on, and `fails` says so. If a failure leaves `main`, the program stops and prints it.",
        code: `namespace lab

struct Broke { short: u64 }
struct Closed {}

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

fn lunch(money: u64, hour: u64) -> u64 fails { Broke, Closed } {
    if hour < 12 { fail Closed {} }
    let left = pay(money, 6)?
    pay(left, 3)?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${lunch(10, 13) ?? 0} left\\n")?
}`,
        focus: [17, 18],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-bus-trip",
    title: "The bus trip",
    assignment:
      "`minutes` tells how long the bus takes between two towns. It fails with `NoBus` if there is no bus between them.\n\nWrite `trip`. It gets a list of stops, and returns how long the whole trip takes: from the first stop to the second, from the second to the third, and so on.\n\n- If there is no bus for one of the parts, the trip fails with that `NoBus`.\n- A trip with one stop, or none, takes 0 minutes.\n\nFrom `Ede` to `Arnhem` to `Zwolle` takes 25 + 70 = 95 minutes.",
    starter: `namespace lab

@derive(Eq, Show)
struct NoBus { from: str, to: str }

fn minutes(from: str, to: str) -> u64 fails { NoBus } {
    if from == "Ede" && to == "Arnhem" { return 25 }
    if from == "Arnhem" && to == "Zwolle" { return 70 }
    if from == "Zwolle" && to == "Meppel" { return 30 }
    fail NoBus { from: from.clone(), to: to.clone() }
}

fn trip(stops: Vec<str>) -> u64 fails { NoBus } {
    // Write this.
    0
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stops: Vec<str> = ["Ede", "Arnhem", "Zwolle"]
    std.sys.Stdio.write_out("\${trip(stops) ?? 0} minutes\\n")?
}
`,
    solution: `namespace lab

@derive(Eq, Show)
struct NoBus { from: str, to: str }

fn minutes(from: str, to: str) -> u64 fails { NoBus } {
    if from == "Ede" && to == "Arnhem" { return 25 }
    if from == "Arnhem" && to == "Zwolle" { return 70 }
    if from == "Zwolle" && to == "Meppel" { return 30 }
    fail NoBus { from: from.clone(), to: to.clone() }
}

fn trip(stops: Vec<str>) -> u64 fails { NoBus } {
    let total: u64 = 0
    for i in 1..stops.len() {
        total += minutes(stops[i - 1], stops[i])?
    }
    total
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let stops: Vec<str> = ["Ede", "Arnhem", "Zwolle"]
    std.sys.Stdio.write_out("\${trip(stops) ?? 0} minutes\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Adds up all parts",
          code: `assert trip(["Ede", "Arnhem"])? == 25
    assert trip(["Ede", "Arnhem", "Zwolle", "Meppel"])? == 125`,
        },
        {
          label: "Fails if there is no bus",
          code: `let result = try trip(["Ede", "Arnhem", "Meppel"])
    assert result == .Err(NoBus { from: "Arnhem", to: "Meppel" })`,
        },
        {
          label: "Stops at the first problem",
          code: `let result = try trip(["Meppel", "Ede", "Zwolle"])
    assert result == .Err(NoBus { from: "Meppel", to: "Ede" })`,
        },
        {
          label: "Takes no time without a second stop",
          code: `assert trip(["Ede"])? == 0
    assert trip([])? == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "try-and-catch",
    title: "Try and catch",
    steps: [
      {
        text: "`??` doesn't tell you what went wrong. With `try` and `catch` you do get to see it. After `catch` come patterns, like in a `match`.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let text = try { "\${pay(10, 12)?} left" } catch {
        Broke { short } => "$short short"
    }
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [11, 12, 13],
        seconds: 10,
      },
      {
        text: "Inside `try`, a `?` doesn't leave the function. It jumps to the `catch`. The whole block is an expression, so its value goes into `text`. This prints `2 short`.",
        code: `namespace lab

struct Broke { short: u64 }

fn pay(money: u64, price: u64) -> u64 fails { Broke } {
    if price > money { fail Broke { short: price - money } }
    money - price
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let text = try { "\${pay(10, 12)?} left" } catch {
        Broke { short } => "$short short"
    }
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [11, 14],
        seconds: 11,
      },
      {
        text: "Now `pay` can fail in a second way. Blood knows everything that can go wrong in the block, and `Closed` has no place to go. So this doesn't compile.",
        code: `namespace lab

struct Broke { short: u64 }
struct Closed {}

fn pay(money: u64, price: u64) -> u64 fails { Broke, Closed } {
    if price == 0 { fail Closed {} }
    if price > money { fail Broke { short: price - money } }
    money - price
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let text = try { "\${pay(10, 0)?} left" } catch {
        Broke { short } => "$short short"
    }
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [4, 6, 13, 14, 15],
        seconds: 11,
        fails: true,
      },
      {
        text: "Give every failure its own line, and it compiles again. In JavaScript, you'd get everything in one `catch` and have to find out what it is.",
        code: `namespace lab

struct Broke { short: u64 }
struct Closed {}

fn pay(money: u64, price: u64) -> u64 fails { Broke, Closed } {
    if price == 0 { fail Closed {} }
    if price > money { fail Broke { short: price - money } }
    money - price
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let text = try { "\${pay(10, 0)?} left" } catch {
        Broke { short } => "$short short"
        Closed {} => "closed"
    }
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [14, 15],
        seconds: 8,
      },
      {
        text: "Sometimes you can solve only one of them. `_ => ?` passes on all the others. So `try_pay` turns `Broke` into 0, and still fails with `Closed`.",
        code: `namespace lab

struct Broke { short: u64 }
struct Closed {}

fn pay(money: u64, price: u64) -> u64 fails { Broke, Closed } {
    if price == 0 { fail Closed {} }
    if price > money { fail Broke { short: price - money } }
    money - price
}

fn try_pay(money: u64, price: u64) -> u64 fails { Closed } {
    try { pay(money, price)? } catch {
        Broke { .. } => 0
        _ => ?
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${try_pay(10, 12) ?? 99} left\\n")?
}`,
        focus: [12, 15],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "at-the-door",
    title: "At the door",
    assignment:
      "`enter` fails if you are too young, or if the room is full. Write `answer`, which turns every outcome into a text for the visitor:\n\n- If you can enter: `Welcome, you are number 5`\n- Too young, one year: `Come back in 1 year`\n- Too young, more years: `Come back in 3 years`\n- Full: `Sorry, we are full`\n\nLeave `enter` as it is.",
    starter: `namespace lab

struct TooYoung { years: u64 }
struct Full {}

fn enter(age: u64, inside: u64) -> u64 fails { TooYoung, Full } {
    if age < 16 { fail TooYoung { years: 16 - age } }
    if inside >= 100 { fail Full {} }
    inside + 1
}

fn answer(age: u64, inside: u64) -> str {
    // Write this.
    ""
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${answer(20, 4)}\\n")?
    std.sys.Stdio.write_out("\${answer(13, 4)}\\n")?
    std.sys.Stdio.write_out("\${answer(20, 100)}\\n")?
}
`,
    solution: `namespace lab

struct TooYoung { years: u64 }
struct Full {}

fn enter(age: u64, inside: u64) -> u64 fails { TooYoung, Full } {
    if age < 16 { fail TooYoung { years: 16 - age } }
    if inside >= 100 { fail Full {} }
    inside + 1
}

fn answer(age: u64, inside: u64) -> str {
    try { "Welcome, you are number \${enter(age, inside)?}" } catch {
        TooYoung { years } => if years == 1 {
            "Come back in 1 year"
        } else {
            "Come back in $years years"
        }
        Full {} => "Sorry, we are full"
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${answer(20, 4)}\\n")?
    std.sys.Stdio.write_out("\${answer(13, 4)}\\n")?
    std.sys.Stdio.write_out("\${answer(20, 100)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Welcomes the visitor",
          code: `assert answer(20, 4) == "Welcome, you are number 5"
    assert answer(16, 0) == "Welcome, you are number 1"`,
        },
        {
          label: "Says when to come back",
          code: `assert answer(13, 4) == "Come back in 3 years"`,
        },
        {
          label: "Writes one year without an s",
          code: `assert answer(15, 4) == "Come back in 1 year"`,
        },
        {
          label: "Says that it's full",
          code: `assert answer(20, 100) == "Sorry, we are full"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-mailing",
    title: "The mailing",
    assignment:
      'You want to send a message to a list of numbers. `send` does that for one number, and can fail in two ways.\n\nWrite `send_all`. It tries every number, also after one that failed, and returns a `Report`:\n\n- `sent`: how many messages were sent.\n- `retry`: the numbers that were busy, in the same order.\n- `wrong`: how many numbers don\'t exist.\n\nFor `["0611", "0622", "x"]`, that\'s 1 sent, `["0622"]` to retry, and 1 wrong.',
    starter: `namespace lab

struct Busy {}
struct WrongNumber {}

struct Report { sent: u64, retry: Vec<str>, wrong: u64 }

fn send(number: str) -> () fails { Busy, WrongNumber } {
    if !number.starts_with("06") { fail WrongNumber {} }
    if number.ends_with("22") { fail Busy {} }
}

fn send_all(numbers: Vec<str>) -> Report {
    // Write this.
    Report { sent: 0, retry: [], wrong: 0 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let report = send_all(["0611", "0622", "x"])
    std.sys.Stdio.write_out("Sent: \${report.sent}\\n")?
    std.sys.Stdio.write_out("Retry: \${report.retry}\\n")?
    std.sys.Stdio.write_out("Wrong: \${report.wrong}\\n")?
}
`,
    solution: `namespace lab

struct Busy {}
struct WrongNumber {}

struct Report { sent: u64, retry: Vec<str>, wrong: u64 }

fn send(number: str) -> () fails { Busy, WrongNumber } {
    if !number.starts_with("06") { fail WrongNumber {} }
    if number.ends_with("22") { fail Busy {} }
}

fn send_all(numbers: Vec<str>) -> Report {
    let report = Report { sent: 0, retry: [], wrong: 0 }
    for number in numbers {
        try {
            send(number)?
            report.sent += 1
        } catch {
            Busy {} => report.retry.push(number.clone())
            WrongNumber {} => { report.wrong += 1 }
        }
    }
    report
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let report = send_all(["0611", "0622", "x"])
    std.sys.Stdio.write_out("Sent: \${report.sent}\\n")?
    std.sys.Stdio.write_out("Retry: \${report.retry}\\n")?
    std.sys.Stdio.write_out("Wrong: \${report.wrong}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Counts what was sent",
          code: `let report = send_all(["0611", "0612", "0613"])
    assert report.sent == 3
    assert report.retry.len() == 0
    assert report.wrong == 0`,
        },
        {
          label: "Remembers the numbers that were busy",
          code: `let report = send_all(["0622", "0611", "0722", "06922"])
    assert report.retry == ["0622", "06922"]`,
        },
        {
          label: "Goes on after a failure",
          code: `let report = send_all(["x", "0622", "y", "0611"])
    assert report.sent == 1
    assert report.wrong == 2`,
        },
        {
          label: "Works without numbers",
          code: `let report = send_all([])
    assert report.sent == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "reasons-in-an-enum",
    title: "Reasons in an enum",
    steps: [
      {
        text: "If one thing can go wrong for several reasons, put them in an enum. The signature stays short, and `fails` still tells you where to look.",
        code: `namespace lab

enum BadName { Empty, TooLong { extra: u64 } }

fn check(name: str) -> str fails { BadName } {
    if name.is_empty() { fail BadName.Empty }
    name.clone()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${check("Ada") ?? "no name"}\\n")?
}`,
        focus: [3, 5],
        seconds: 10,
      },
      {
        text: "The compiler already knows which enum it is, so you can leave out its name and start with a dot. A reason can also have data, like how many letters are too many.",
        code: `namespace lab

enum BadName { Empty, TooLong { extra: u64 } }

fn check(name: str) -> str fails { BadName } {
    if name.is_empty() { fail .Empty }
    if name.len() > 5 { fail .TooLong { extra: name.len() - 5 } }
    name.clone()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${check("Ada") ?? "no name"}\\n")?
}`,
        focus: [6, 7],
        seconds: 10,
      },
      {
        text: "In a `catch`, you write the name of the enum too. Every reason needs an answer, just like in a `match`.",
        code: `namespace lab

enum BadName { Empty, TooLong { extra: u64 } }

fn check(name: str) -> str fails { BadName } {
    if name.is_empty() { fail .Empty }
    if name.len() > 5 { fail .TooLong { extra: name.len() - 5 } }
    name.clone()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let text = try { check("Margaret")? } catch {
        BadName.Empty => "Type a name"
        BadName.TooLong { extra } => "Remove $extra letters"
    }
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [12, 13, 14, 15],
        seconds: 9,
      },
      {
        text: "Say that you add a reason later. Then every `catch` that doesn't know it stops compiling. That's a good thing: the compiler shows you all the places you have to look at.",
        code: `namespace lab

enum BadName { Empty, TooLong { extra: u64 }, HasDigit }

fn check(name: str) -> str fails { BadName } {
    if name.is_empty() { fail .Empty }
    if name.len() > 5 { fail .TooLong { extra: name.len() - 5 } }
    name.clone()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let text = try { check("Margaret")? } catch {
        BadName.Empty => "Type a name"
        BadName.TooLong { extra } => "Remove $extra letters"
    }
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [3, 12, 15],
        seconds: 11,
        fails: true,
      },
      {
        text: "Two reasons can share an answer, with `|` in between.",
        code: `namespace lab

enum BadName { Empty, TooLong { extra: u64 }, HasDigit }

fn check(name: str) -> str fails { BadName } {
    if name.is_empty() { fail .Empty }
    if name.len() > 5 { fail .TooLong { extra: name.len() - 5 } }
    name.clone()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let text = try { check("Margaret")? } catch {
        BadName.Empty | BadName.HasDigit => "Type a name"
        BadName.TooLong { extra } => "Remove $extra letters"
    }
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [13],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-strong-password",
    title: "A strong password",
    assignment:
      "Write `check`. It does nothing for a good password, and fails with the first of these that is true:\n\n- `.HasSpace { at }`: there is a space in it. `at` is the place of the first one, counting from 0.\n- `.TooShort { missing }`: it has fewer than 8 characters. `missing` is how many more it needs.\n- `.NoDigit`: there is no digit from 0 to 9 in it.\n\nSo `ab c` fails with `.HasSpace { at: 2 }`, even though it's also too short.\n\nThe password only has plain letters, digits, spaces, and signs. `password.byte(i)` gives you one character of it, which you can compare with `' '` or `'0'`. Characters are in order, so `<` and `>` work too.",
    starter: `namespace lab

@derive(Eq, Show)
enum Weak { HasSpace { at: u64 }, TooShort { missing: u64 }, NoDigit }

fn check(password: str) -> () fails { Weak } {
    // Write this.
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for password in ["ab c", "abc1", "abcdefgh", "abcdefg1"] {
        let text = try {
            check(password)?
            "fine"
        } catch {
            Weak.HasSpace { at } => "has a space at $at"
            Weak.TooShort { missing } => "needs $missing more"
            Weak.NoDigit => "needs a digit"
        }
        std.sys.Stdio.write_out("$password: $text\\n")?
    }
}
`,
    solution: `namespace lab

@derive(Eq, Show)
enum Weak { HasSpace { at: u64 }, TooShort { missing: u64 }, NoDigit }

fn check(password: str) -> () fails { Weak } {
    let has_digit = false
    for i in 0..password.len() {
        let character = password.byte(i)
        if character == ' ' { fail .HasSpace { at: i } }
        if character >= '0' && character <= '9' { has_digit = true }
    }
    if password.len() < 8 {
        fail .TooShort { missing: 8 - password.len() }
    }
    if !has_digit { fail .NoDigit }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for password in ["ab c", "abc1", "abcdefgh", "abcdefg1"] {
        let text = try {
            check(password)?
            "fine"
        } catch {
            Weak.HasSpace { at } => "has a space at $at"
            Weak.TooShort { missing } => "needs $missing more"
            Weak.NoDigit => "needs a digit"
        }
        std.sys.Stdio.write_out("$password: $text\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Accepts a good password",
          code: `check("abcdefg1")?
    check("0-long-enough")?`,
        },
        {
          label: "Finds the first space",
          code: `let first = try check("ab c d")
    assert first == .Err(.HasSpace { at: 2 })
    let last = try check("long enough 1 ")
    assert last == .Err(.HasSpace { at: 4 })`,
        },
        {
          label: "Says how many characters are missing",
          code: `let short = try check("abc1")
    assert short == .Err(.TooShort { missing: 4 })
    let empty = try check("")
    assert empty == .Err(.TooShort { missing: 8 })`,
        },
        {
          label: "Wants a digit",
          code: `let result = try check("abcdefgh")
    assert result == .Err(.NoDigit)
    let signs = try check("ab/cd:ef;")
    assert signs == .Err(.NoDigit)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "nothing-or-a-failure",
    title: "Nothing, or a failure?",
    steps: [
      {
        text: "You also know `Option`, for a value that may not be there. Use it when that's normal. Not everybody has a locker, so nothing is wrong here.",
        code: `namespace lab

fn locker(name: str) -> Option<u64> {
    if name == "Ada" { .Some(12) } else { .None }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${locker("Bo").is_some()}\\n")?
}`,
        focus: [3, 4],
        seconds: 10,
      },
      {
        text: "Use a failure when the function couldn't do its job, and the caller should know why. You can't open a locker that nobody has.",
        code: `namespace lab

struct NoLocker { name: str }

fn locker(name: str) -> Option<u64> {
    if name == "Ada" { .Some(12) } else { .None }
}

fn open(name: str) -> str fails { NoLocker } {
    let number = locker(name) ?? 0
    if number == 0 { fail NoLocker { name: name.clone() } }
    "Locker $number is open"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${open("Ada") ?? "No locker"}\\n")?
}`,
        focus: [9, 11],
        seconds: 11,
      },
      {
        text: "That 0 isn't pretty. `let .Some(number)` takes the value out of the `Option`. If there is none, the `else` runs, and that has to leave the function. So `fail` fits well there.",
        code: `namespace lab

struct NoLocker { name: str }

fn locker(name: str) -> Option<u64> {
    if name == "Ada" { .Some(12) } else { .None }
}

fn open(name: str) -> str fails { NoLocker } {
    let .Some(number) = locker(name) else {
        fail NoLocker { name: name.clone() }
    }
    "Locker $number is open"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${open("Ada") ?? "No locker"}\\n")?
}`,
        focus: [10, 11, 12],
        seconds: 11,
      },
      {
        text: "`?` can't do this for you. On an `Option` it returns `.None`, and only works in a function that returns an `Option` too. `open` doesn't, so this isn't allowed.",
        code: `namespace lab

struct NoLocker { name: str }

fn locker(name: str) -> Option<u64> {
    if name == "Ada" { .Some(12) } else { .None }
}

fn open(name: str) -> str fails { NoLocker } {
    let number = locker(name)?
    "Locker $number is open"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${open("Ada") ?? "No locker"}\\n")?
}`,
        focus: [10],
        seconds: 11,
        fails: true,
      },
      {
        text: "Here it does work. `neighbor` returns an `Option` itself. Without a locker, it stops at the `?` and returns `.None`.",
        code: `namespace lab

fn locker(name: str) -> Option<u64> {
    if name == "Ada" { .Some(12) } else { .None }
}

fn neighbor(name: str) -> Option<u64> {
    let number = locker(name)?
    .Some(number + 1)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${neighbor("Ada") ?? 0}\\n")?
}`,
        focus: [7, 8],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-boarding-pass",
    title: "The boarding pass",
    assignment:
      "Write `boarding_pass`. It finds a passenger by name, and returns a text such as `Ada: seat 12`.\n\n- If nobody on the list has that name, fail with `.Unknown`.\n- If the passenger has no seat yet, fail with `.NoSeat`. Put in `waiting` how many passengers **before** them on the list have no seat either.\n\nWith Ada in seat 12, and Bo, Cy and Di without a seat, asking for Di fails with `.NoSeat { waiting: 2 }`.",
    starter: `namespace lab

struct Passenger { name: str, seat: Option<u64> }

@derive(Eq, Show)
enum NoPass { Unknown, NoSeat { waiting: u64 } }

fn boarding_pass(
    passengers: Vec<Passenger>,
    name: str,
) -> str fails { NoPass } {
    // Write this.
    ""
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let passengers: Vec<Passenger> = [
        Passenger { name: "Ada", seat: .Some(12) },
        Passenger { name: "Bo", seat: .None },
    ]
    for name in ["Ada", "Bo"] {
        let pass = boarding_pass(passengers, name) ?? "No pass"
        std.sys.Stdio.write_out("$pass\\n")?
    }
}
`,
    solution: `namespace lab

struct Passenger { name: str, seat: Option<u64> }

@derive(Eq, Show)
enum NoPass { Unknown, NoSeat { waiting: u64 } }

fn boarding_pass(
    passengers: Vec<Passenger>,
    name: str,
) -> str fails { NoPass } {
    let waiting: u64 = 0
    for passenger in passengers {
        if passenger.name == name {
            let .Some(seat) = passenger.seat else {
                fail .NoSeat { waiting }
            }
            return "$name: seat $seat"
        }
        if passenger.seat.is_none() { waiting += 1 }
    }
    fail .Unknown
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let passengers: Vec<Passenger> = [
        Passenger { name: "Ada", seat: .Some(12) },
        Passenger { name: "Bo", seat: .None },
    ]
    for name in ["Ada", "Bo"] {
        let pass = boarding_pass(passengers, name) ?? "No pass"
        std.sys.Stdio.write_out("$pass\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Shows the seat",
          code: `let list: Vec<Passenger> = [
        Passenger { name: "Bo", seat: .None },
        Passenger { name: "Ada", seat: .Some(12) },
    ]
    assert boarding_pass(list, "Ada")? == "Ada: seat 12"`,
        },
        {
          label: "Knows who isn't on the list",
          code: `let list: Vec<Passenger> = [Passenger { name: "Ada", seat: .Some(12) }]
    let result = try boarding_pass(list, "Bo")
    assert result == .Err(.Unknown)`,
        },
        {
          label: "Counts who is waiting before you",
          code: `let list: Vec<Passenger> = [
        Passenger { name: "Bo", seat: .None },
        Passenger { name: "Ada", seat: .Some(12) },
        Passenger { name: "Cy", seat: .None },
        Passenger { name: "Di", seat: .None },
        Passenger { name: "Ed", seat: .None },
    ]
    let result = try boarding_pass(list, "Di")
    assert result == .Err(.NoSeat { waiting: 2 })`,
        },
        {
          label: "Works if you are the first one waiting",
          code: `let list: Vec<Passenger> = [Passenger { name: "Bo", seat: .None }]
    let result = try boarding_pass(list, "Bo")
    assert result == .Err(.NoSeat { waiting: 0 })`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-failure-as-a-value",
    title: "A failure as a value",
    steps: [
      {
        text: "`try` without a `catch` turns the outcome into a value, a `Result`. It's an enum: `.Ok` with what you wanted, or `.Err` with the failure.",
        code: `namespace lab

@derive(Show)
struct TooHot { degrees: u64 }

fn bake(degrees: u64) -> str fails { TooHot } {
    if degrees > 250 { fail TooHot { degrees } }
    "cake"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let result = try bake(180)
    std.sys.Stdio.write_out("\${result.is_ok()}\\n")?
}`,
        focus: [12],
        seconds: 11,
      },
      {
        text: "With `match` you look at both sides. `Show` is derived for `TooHot`, so you can print the failure too.",
        code: `namespace lab

@derive(Show)
struct TooHot { degrees: u64 }

fn bake(degrees: u64) -> str fails { TooHot } {
    if degrees > 250 { fail TooHot { degrees } }
    "cake"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let result = try bake(300)
    match result {
        .Ok(food) => std.sys.Stdio.write_out("$food\\n")?,
        .Err(problem) => std.sys.Stdio.write_out("$problem\\n")?,
    }
}`,
        focus: [13, 14, 15, 16],
        seconds: 9,
      },
      {
        text: "Why would you want that? Because you can keep a value. You can put outcomes in a list, count them, and only decide later what to do about them.",
        code: `namespace lab

@derive(Show)
struct TooHot { degrees: u64 }

fn bake(degrees: u64) -> str fails { TooHot } {
    if degrees > 250 { fail TooHot { degrees } }
    "cake"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ovens: Vec<u64> = [180, 300, 200]
    let results = [try bake(degrees) for degrees in ovens]
    let good = results.count { result => result.is_ok() }
    std.sys.Stdio.write_out("$good of \${results.len()}\\n")?
}`,
        focus: [13, 14],
        seconds: 11,
      },
      {
        text: "And you can turn it into a failure again, with `?`. `bake_twice` tries a second time at 200 degrees, and only then passes the failure on.",
        code: `namespace lab

@derive(Show)
struct TooHot { degrees: u64 }

fn bake(degrees: u64) -> str fails { TooHot } {
    if degrees > 250 { fail TooHot { degrees } }
    "cake"
}

fn bake_twice(degrees: u64) -> str fails { TooHot } {
    let result = try bake(degrees)
    if result.is_err() { result = try bake(200) }
    result?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${bake_twice(300) ?? "nothing"}\\n")?
}`,
        focus: [11, 14],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-spare-keys",
    title: "The spare keys",
    assignment:
      "You have a bunch of keys, and one of them may fit. `open` tries one key, and fails with `Stuck` if it doesn't fit.\n\nWrite `open_with`. It tries the keys from first to last:\n\n- As soon as one works, return what `open` returned. Don't try the others.\n- If none of them works, fail with the `Stuck` of the key that got **furthest**: the one with the highest `depth`. With the same depth, the earlier key counts.\n\nThere is always at least one key.\n\n`door.tried` counts how often you tried, and a check looks at that. So call `open` once for every key.",
    starter: `namespace lab

struct Door { code: u64, tried: u64 }

@derive(Eq, Show)
struct Stuck { key: u64, depth: u64 }

fn open(mut door: Door, key: u64) -> str fails { Stuck } {
    door.tried += 1
    if key != door.code { fail Stuck { key, depth: key % 10 } }
    "Key $key fits"
}

fn open_with(mut door: Door, keys: Vec<u64>) -> str fails { Stuck } {
    // Write this.
    ""
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { code: 35, tried: 0 }
    let text = open_with(mut door, [12, 35, 48]) ?? "No key fits"
    std.sys.Stdio.write_out("$text, after \${door.tried} tries\\n")?
}
`,
    solution: `namespace lab

struct Door { code: u64, tried: u64 }

@derive(Eq, Show)
struct Stuck { key: u64, depth: u64 }

fn open(mut door: Door, key: u64) -> str fails { Stuck } {
    door.tried += 1
    if key != door.code { fail Stuck { key, depth: key % 10 } }
    "Key $key fits"
}

fn open_with(mut door: Door, keys: Vec<u64>) -> str fails { Stuck } {
    let best = try open(mut door, keys[0])
    for key in keys[1..] {
        if best.is_ok() { break }
        let next = try open(mut door, key)
        let better = match (next, best) {
            (.Err(a), .Err(b)) => a.depth > b.depth,
            _ => true,
        }
        if better { best = move next }
    }
    best?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { code: 35, tried: 0 }
    let text = open_with(mut door, [12, 35, 48]) ?? "No key fits"
    std.sys.Stdio.write_out("$text, after \${door.tried} tries\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Finds the key that fits",
          code: `let door = Door { code: 35, tried: 0 }
    assert open_with(mut door, [12, 35, 48])? == "Key 35 fits"
    let door = Door { code: 48, tried: 0 }
    assert open_with(mut door, [19, 35, 48])? == "Key 48 fits"`,
        },
        {
          label: "Stops after the key that fits",
          code: `let door = Door { code: 35, tried: 0 }
    let _ = open_with(mut door, [12, 35, 48, 49])?
    assert door.tried == 2`,
        },
        {
          label: "Fails with the key that got furthest",
          code: `let door = Door { code: 99, tried: 0 }
    let result = try open_with(mut door, [12, 38, 24])
    assert result == .Err(Stuck { key: 38, depth: 8 })
    assert door.tried == 3`,
        },
        {
          label: "Picks the earlier key with the same depth",
          code: `let door = Door { code: 99, tried: 0 }
    let result = try open_with(mut door, [11, 27, 37, 47])
    assert result == .Err(Stuck { key: 27, depth: 7 })`,
        },
        {
          label: "Works with one key",
          code: `let door = Door { code: 99, tried: 0 }
    let result = try open_with(mut door, [14])
    assert result == .Err(Stuck { key: 14, depth: 4 })`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "from-text-to-values",
    title: "From text to values",
    steps: [
      {
        text: "Everything a user types is text. `std.num.parse_u64` makes a number of it. JavaScript gives you `NaN` if that's impossible, but here the function fails.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let age = std.num.parse_u64("36") ?? 0
    std.sys.Stdio.write_out("$age\\n")?
}`,
        focus: [4],
        seconds: 10,
      },
      {
        text: 'It\'s strict. `parseInt("12 cm")` gives 12 in JavaScript. Here, a space or a letter is enough to fail, so this prints 0. Use `trim` first if there may be spaces.',
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let age = std.num.parse_u64("12 cm") ?? 0
    std.sys.Stdio.write_out("$age\\n")?
}`,
        focus: [4],
        seconds: 11,
      },
      {
        text: "It can fail in two ways. `std.Malformed` means that it isn't a number, and `at` is the place where it goes wrong. `std.Overflow` means that the number is too large.",
        code: `namespace lab

fn read(text: str) -> str {
    try { "\${std.num.parse_u64(text)?}" } catch {
        std.Malformed { at } => "wrong at $at"
        std.Overflow {} => "too large"
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${read("12 cm")}\\n")?
}`,
        focus: [4, 5, 6],
        seconds: 11,
      },
      {
        text: "Your own callers don't care about that. They want to know that the age is wrong. So catch it, and `fail` with something of your own. That's allowed inside a `catch`.",
        code: `namespace lab

enum BadAge { NotANumber, TooOld { age: u64 } }

fn read(text: str) -> u64 fails { BadAge } {
    try { std.num.parse_u64(text)? } catch {
        std.Malformed { .. } | std.Overflow {} => fail .NotANumber
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${read("36") ?? 0}\\n")?
}`,
        focus: [3, 7],
        seconds: 12,
      },
      {
        text: "A number isn't always a good number. Check that in the same place. Whoever calls `read` then gets a real age, and doesn't have to check it again.",
        code: `namespace lab

enum BadAge { NotANumber, TooOld { age: u64 } }

fn read(text: str) -> u64 fails { BadAge } {
    let age = try { std.num.parse_u64(text)? } catch {
        std.Malformed { .. } | std.Overflow {} => fail .NotANumber
    }
    if age > 150 { fail .TooOld { age } }
    age
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${read("36") ?? 0}\\n")?
}`,
        focus: [6, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "what-time-is-it",
    title: "What time is it?",
    assignment:
      "Write `parse_time`. It turns a text such as `9:30` into the number of minutes since midnight: 9 * 60 + 30 = 570.\n\nIt fails with the first of these that is true:\n\n- `.NoColon`: there isn't exactly one colon in the text.\n- `.NotANumber { part }`: a part isn't a whole number. `part` is the text of that part. The hours go first.\n- `.TooLate`: the hours are above 23, or the minutes above 59.\n\n`09:05` and `9:5` are both fine. Spaces are not: ` 9` isn't a number.",
    starter: `namespace lab

@derive(Eq, Show)
enum BadTime { NoColon, NotANumber { part: str }, TooLate }

fn parse_time(text: str) -> u64 fails { BadTime } {
    // Write this.
    0
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for text in ["9:30", "9.30", "9:3o", "24:00"] {
        match try parse_time(text) {
            .Ok(minutes) => std.sys.Stdio.write_out("$minutes\\n")?,
            .Err(problem) => std.sys.Stdio.write_out("$problem\\n")?,
        }
    }
}
`,
    solution: `namespace lab

@derive(Eq, Show)
enum BadTime { NoColon, NotANumber { part: str }, TooLate }

fn parse_part(part: str) -> u64 fails { BadTime } {
    try { std.num.parse_u64(part)? } catch {
        std.Malformed { .. } | std.Overflow {} => {
            fail .NotANumber { part: part.clone() }
        }
    }
}

fn parse_time(text: str) -> u64 fails { BadTime } {
    let parts = text.split(":")
    if parts.len() != 2 { fail .NoColon }
    let hours = parse_part(parts[0])?
    let minutes = parse_part(parts[1])?
    if hours > 23 || minutes > 59 { fail .TooLate }
    hours * 60 + minutes
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for text in ["9:30", "9.30", "9:3o", "24:00"] {
        match try parse_time(text) {
            .Ok(minutes) => std.sys.Stdio.write_out("$minutes\\n")?,
            .Err(problem) => std.sys.Stdio.write_out("$problem\\n")?,
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Reads a time",
          code: `assert parse_time("9:30")? == 570
    assert parse_time("09:05")? == 545
    assert parse_time("0:0")? == 0
    assert parse_time("23:59")? == 1439`,
        },
        {
          label: "Wants exactly one colon",
          code: `let none = try parse_time("9.30")
    assert none == .Err(.NoColon)
    let two = try parse_time("9:30:15")
    assert two == .Err(.NoColon)`,
        },
        {
          label: "Names the part that isn't a number",
          code: `let minutes = try parse_time("9:3o")
    assert minutes == .Err(.NotANumber { part: "3o" })
    let hours = try parse_time("nine:thirty")
    assert hours == .Err(.NotANumber { part: "nine" })
    let empty = try parse_time(":30")
    assert empty == .Err(.NotANumber { part: "" })`,
        },
        {
          label: "Refuses times that don't exist",
          code: `let hours = try parse_time("24:00")
    assert hours == .Err(.TooLate)
    let minutes = try parse_time("12:60")
    assert minutes == .Err(.TooLate)`,
        },
        {
          label: "Looks at the numbers before the range",
          code: `let result = try parse_time("99:x")
    assert result == .Err(.NotANumber { part: "x" })
    let huge = try parse_time("99999999999999999999999:00")
    assert huge == .Err(.NotANumber { part: "99999999999999999999999" })`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-order-form",
    title: "The order form",
    assignment:
      "The last one, and you need almost everything from this topic. A shop gets its orders as text, one on every line:\n\n```\nAda, 3\nBo, 12\n```\n\nWrite `read_orders`, which turns that into a list of orders. If a line is wrong, it fails with a `BadLine`, which has the number of the line and what is wrong with it. Lines count from 1.\n\nFor every line, look at these from top to bottom:\n\n- `.NoComma`: there isn't exactly one comma.\n- `.NoName`: there is nothing before the comma.\n- `.BadAmount { text }`: what is behind the comma isn't a whole number, or it's 0. `text` is that part, without the spaces around it.\n- `.Again { line }`: this name already has an order. `line` is where that is.\n\nThe first line that is wrong counts. There may be spaces around the name and the amount. Skip lines that are empty or only have spaces, but do count them.\n\nTwo functions are easier than one: let the first read a single line, and the second add the number of the line.",
    starter: `namespace lab

@derive(Eq, Show)
struct Order { name: str, amount: u64 }

@derive(Eq, Show)
enum Problem {
    NoComma,
    NoName,
    BadAmount { text: str },
    Again { line: u64 },
}

@derive(Eq, Show)
struct BadLine { line: u64, problem: Problem }

fn read_orders(text: str) -> Vec<Order> fails { BadLine } {
    // Write this.
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for text in ["Ada, 3\\nBo, 12", "Ada, 3\\n\\nBo, x"] {
        match try read_orders(text) {
            .Ok(orders) => std.sys.Stdio.write_out("$orders\\n")?,
            .Err(problem) => std.sys.Stdio.write_out("$problem\\n")?,
        }
    }
}
`,
    solution: `namespace lab

@derive(Eq, Show)
struct Order { name: str, amount: u64 }

@derive(Eq, Show)
enum Problem {
    NoComma,
    NoName,
    BadAmount { text: str },
    Again { line: u64 },
}

@derive(Eq, Show)
struct BadLine { line: u64, problem: Problem }

fn read_order(line: str) -> Order fails { Problem } {
    let parts = line.split(",")
    if parts.len() != 2 { fail .NoComma }
    let name = parts[0].trim()
    if name.is_empty() { fail .NoName }
    let text = parts[1].trim()
    let amount = std.num.parse_u64(text) ?? 0
    if amount == 0 { fail .BadAmount { text: move text } }
    Order { name: move name, amount }
}

fn read_orders(text: str) -> Vec<Order> fails { BadLine } {
    let orders: Vec<Order> = []
    let seen: Map<str, u64> = Map.new()
    let number: u64 = 0
    for line in text.lines() {
        number += 1
        if line.trim().is_empty() { continue }
        match try read_order(line) {
            .Err(problem) => fail BadLine {
                line: number,
                problem: problem.clone(),
            },
            .Ok(order) => {
                if seen.lookup(order.name) is .Some(first) {
                    let problem = Problem.Again { line: first }
                    fail BadLine { line: number, problem: move problem }
                }
                seen.insert(order.name.clone(), number)
                orders.push(order.clone())
            },
        }
    }
    orders
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for text in ["Ada, 3\\nBo, 12", "Ada, 3\\n\\nBo, x"] {
        match try read_orders(text) {
            .Ok(orders) => std.sys.Stdio.write_out("$orders\\n")?,
            .Err(problem) => std.sys.Stdio.write_out("$problem\\n")?,
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Reads all orders",
          code: `let orders = read_orders("Ada, 3\\n\\n  Bo ,12  \\n")?
    assert orders.len() == 2
    assert orders[0] == Order { name: "Ada", amount: 3 }
    assert orders[1] == Order { name: "Bo", amount: 12 }
    assert read_orders("")?.len() == 0`,
        },
        {
          label: "Says what is wrong with a line",
          code: `let comma = try read_orders("Ada 3")
    assert comma == .Err(BadLine { line: 1, problem: .NoComma })
    let commas = try read_orders("Ada, 3, 4")
    assert commas == .Err(BadLine { line: 1, problem: .NoComma })
    let name = try read_orders(" , x")
    assert name == .Err(BadLine { line: 1, problem: .NoName })`,
        },
        {
          label: "Refuses amounts that make no sense",
          code: `let word = try read_orders("Ada, a lot ")
    assert word == .Err(BadLine { line: 1, problem: .BadAmount { text: "a lot" } })
    let zero = try read_orders("Ada, 0")
    assert zero == .Err(BadLine { line: 1, problem: .BadAmount { text: "0" } })`,
        },
        {
          label: "Counts empty lines too",
          code: `let result = try read_orders("Ada, 3\\n\\n   \\nBo\\nCy")
    assert result == .Err(BadLine { line: 4, problem: .NoComma })`,
        },
        {
          label: "Finds a second order with the same name",
          code: `let result = try read_orders("\\nAda, 3\\nBo, 1\\n Ada , 5")
    assert result == .Err(BadLine { line: 4, problem: .Again { line: 2 } })
    let both = try read_orders("Ada, 3\\nAda, x")
    assert both == .Err(BadLine { line: 2, problem: .BadAmount { text: "x" } })`,
        },
      ],
    },
  },
]
