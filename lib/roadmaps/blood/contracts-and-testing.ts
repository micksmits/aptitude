import type { Item } from "@/lib/roadmaps/types"

export const contractsAndTesting: Item[] = [
  {
    kind: "lesson",
    slug: "saying-what-you-expect",
    title: "Saying what you expect",
    steps: [
      {
        text: "With `assert`, you write down something that has to be true. If it is, nothing happens and the program goes on. If it isn't, the program stops right there.",
        code: `namespace lab

fn shipping(total: u64) -> u64 {
    if total >= 50 { 0 } else { 6 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let costs = shipping(80)
    assert costs == 0
    std.sys.Stdio.write_out("Shipping: $costs\\n")?
}`,
        focus: [9],
        seconds: 9,
      },
      {
        text: "You usually put them in a `test` block. That isn't part of your program: if you run it, tests are skipped. The command `blood test` runs them, and tells you which ones fail.",
        code: `namespace lab

fn shipping(total: u64) -> u64 {
    if total >= 50 { 0 } else { 6 }
}

test "large orders ship for free" {
    assert shipping(80) == 0
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Shipping: \${shipping(80)}\\n")?
}`,
        focus: [7, 8, 9],
        seconds: 11,
      },
      {
        text: "In JavaScript, you'd install something like Jest and write `expect(...).toBe(0)`. Here it's part of the language. If you compare with `==`, a failed test shows both sides.",
        code: `namespace lab

fn shipping(total: u64) -> u64 {
    if total >= 50 { 0 } else { 6 }
}

test "large orders ship for free" {
    assert shipping(80) == 0
}

test "small orders cost 6" {
    assert shipping(20) == 6
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Shipping: \${shipping(80)}\\n")?
}`,
        focus: [11, 12, 13],
        seconds: 11,
      },
      {
        text: "Most mistakes are at the edges. Did you write `>=` or `>`? With 80 and 20 you'd never notice the difference. With 50 and 49 you do.",
        code: `namespace lab

fn shipping(total: u64) -> u64 {
    if total >= 50 { 0 } else { 6 }
}

test "large orders ship for free" {
    assert shipping(80) == 0
}

test "free from exactly 50" {
    assert shipping(50) == 0
    assert shipping(49) == 6
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Shipping: \${shipping(80)}\\n")?
}`,
        focus: [11, 12, 13, 14],
        seconds: 11,
      },
      {
        text: "The checks of the challenges here are test blocks too. They're in a separate file with the same namespace, so they can use all your functions.",
        code: `namespace lab

fn shipping(total: u64) -> u64 {
    if total >= 50 { 0 } else { 6 }
}

test "free from exactly 50" {
    assert shipping(50) == 0
    assert shipping(49) == 6
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Shipping: \${shipping(80)}\\n")?
}`,
        focus: [7, 8, 9],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-middle-one",
    title: "The middle one",
    assignment: `\`middle\` should return the middle one of three numbers. For 3, 9 and 5, that's 5. It works for some orders, but not for all of them.

\`main\` first calls \`examples\`, with six asserts for the six possible orders. Run it. The message has the line of the first assert that fails. Use that to find the mistake in \`middle\`, and leave \`examples\` as it is.`,
    starter: `namespace lab

fn middle(a: u64, b: u64, c: u64) -> u64 {
    if a > b {
        if b > c { b } else { a }
    } else {
        if b < c { b } else { c }
    }
}

fn examples() {
    assert middle(3, 5, 9) == 5
    assert middle(9, 5, 3) == 5
    assert middle(3, 9, 5) == 5
    assert middle(9, 3, 5) == 5
    assert middle(5, 3, 9) == 5
    assert middle(5, 9, 3) == 5
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    examples()
    std.sys.Stdio.write_out("All six are right\\n")?
}
`,
    solution: `namespace lab

fn middle(a: u64, b: u64, c: u64) -> u64 {
    if a > b { return middle(b, a, c) }
    if c < a { a } else { std.num.min(b, c) }
}

fn examples() {
    assert middle(3, 5, 9) == 5
    assert middle(9, 5, 3) == 5
    assert middle(3, 9, 5) == 5
    assert middle(9, 3, 5) == 5
    assert middle(5, 3, 9) == 5
    assert middle(5, 9, 3) == 5
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    examples()
    std.sys.Stdio.write_out("All six are right\\n")?
}
`,
    checks: {
      tests: [
        { label: "Works for every order", code: `examples()` },
        {
          label: "Works for other numbers",
          code: `assert middle(100, 1, 50) == 50
    assert middle(7, 8, 0) == 7
    assert middle(2, 1, 0) == 1`,
        },
        {
          label: "Works if numbers are the same",
          code: `assert middle(4, 4, 9) == 4
    assert middle(9, 4, 9) == 9
    assert middle(6, 6, 6) == 6`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "catch-the-mistakes",
    title: "Catch the mistakes",
    assignment: `Now you write the test yourself. These are the prices of a zoo:

- Up to and including 3 years old: 0
- From 4 to 11: 5
- From 12 to 64: 10
- From 65: 7

\`is_right\` gets a function that calculates the price for an age. Return \`true\` if it follows all the rules, and \`false\` if it makes a mistake.

The checks give you one good function, and a few with a mistake at one of the edges, or in one of the prices. So choose your ages well. You don't need \`assert\` here: return the answer, so that a wrong function doesn't stop the program. And don't call \`good_price\` in \`is_right\`. Normally, you don't have a good one to compare with.`,
    starter: `namespace lab

fn good_price(age: u64) -> u64 {
    if age < 4 { return 0 }
    if age < 12 { return 5 }
    if age < 65 { 10 } else { 7 }
}

fn is_right(price: u64 -> u64) -> bool {
    price(30) == 10
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let good = is_right { age => good_price(age) }
    let bad = is_right { age => if age == 4 { 0 } else { good_price(age) } }
    std.sys.Stdio.write_out("The good one: $good\\n")?
    std.sys.Stdio.write_out("The bad one: $bad\\n")?
}
`,
    solution: `namespace lab

fn good_price(age: u64) -> u64 {
    if age < 4 { return 0 }
    if age < 12 { return 5 }
    if age < 65 { 10 } else { 7 }
}

fn is_right(price: u64 -> u64) -> bool {
    price(0) == 0 && price(3) == 0
        && price(4) == 5 && price(11) == 5
        && price(12) == 10 && price(64) == 10
        && price(65) == 7 && price(90) == 7
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let good = is_right { age => good_price(age) }
    let bad = is_right { age => if age == 4 { 0 } else { good_price(age) } }
    std.sys.Stdio.write_out("The good one: $good\\n")?
    std.sys.Stdio.write_out("The bad one: $bad\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Approves the good function",
          code: `assert is_right({ age => good_price(age) })`,
        },
        {
          label: "Catches a mistake around 4 years",
          code: `assert !is_right({ age => if age == 3 { 5 } else { good_price(age) } })
    assert !is_right({ age => if age == 4 { 0 } else { good_price(age) } })`,
        },
        {
          label: "Catches a mistake around 12 years",
          code: `assert !is_right({ age => if age == 11 { 10 } else { good_price(age) } })
    assert !is_right({ age => if age == 12 { 5 } else { good_price(age) } })`,
        },
        {
          label: "Catches a mistake around 65 years",
          code: `assert !is_right({ age => if age == 64 { 7 } else { good_price(age) } })
    assert !is_right({ age => if age == 65 { 10 } else { good_price(age) } })`,
        },
        {
          label: "Catches a wrong price",
          code: `assert !is_right({ age => if age < 4 { 1 } else { good_price(age) } })
    assert !is_right({ age => if age >= 4 && age < 12 { 6 } else { good_price(age) } })
    assert !is_right({ age => if age >= 12 && age < 65 { 11 } else { good_price(age) } })
    assert !is_right({ age => if age >= 65 { 8 } else { good_price(age) } })`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "what-a-function-asks",
    title: "What a function asks",
    steps: [
      {
        text: "This divides sweets over children. With 0 children, dividing makes no sense. Where do you write that down?",
        code: `namespace lab

fn each(sweets: u64, children: u64) -> u64 {
    sweets / children
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${each(20, 6)} each\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 9,
      },
      {
        text: "With `requires`, it's part of the function. Together with what a function promises, that's called a contract. If someone breaks this rule, the program stops before the first line of `each`.",
        code: `namespace lab

fn each(sweets: u64, children: u64) -> u64
    requires children > 0 {
    sweets / children
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${each(20, 6)} each\\n")?
}`,
        focus: [3, 4],
        seconds: 11,
      },
      {
        text: "It's more than a comment. If Blood can already see that a call always breaks the rule, your program doesn't even compile.",
        code: `namespace lab

fn each(sweets: u64, children: u64) -> u64
    requires children > 0 {
    sweets / children
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${each(20, 0)} each\\n")?
}`,
        focus: [9],
        seconds: 10,
        fails: true,
      },
      {
        text: "Often it can't know that. Then the rule is checked when the program runs. If it's broken, the message says `blame: caller`. So the mistake is where `each` was called, not in `each`.",
        code: `namespace lab

fn each(sweets: u64, children: u64) -> u64
    requires children > 0 {
    sweets / children
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Tim"]
    std.sys.Stdio.write_out("\${each(20, names.len())} each\\n")?
}`,
        focus: [9, 10],
        seconds: 12,
      },
      {
        text: "Use it for mistakes of the programmer. An empty list of names can really happen, so whoever calls it has to look first. For things like a missing file, use `fails`.",
        code: `namespace lab

fn each(sweets: u64, children: u64) -> u64
    requires children > 0 {
    sweets / children
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = []
    let count = names.len()
    let share = if count > 0 { each(20, count) } else { 0 }
    std.sys.Stdio.write_out("$share each\\n")?
}`,
        focus: [10, 11],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "rainy-days",
    title: "Rainy days",
    assignment: `For every month, you have a list with how much rain fell on each day that was measured. \`report\` makes one line per month with the average, and that works, until a month has no measurements. Then the program stops.

Run it, and look at who gets the blame. Then fix that function. For a month without measurements, the line is \`"no data"\`.

Leave \`average\` and its contract as they are.`,
    starter: `namespace lab

fn average(numbers: Vec<u64>) -> u64
    requires numbers.len() > 0 {
    numbers.fold(0) { sum, n => sum + n } / numbers.len()
}

fn report(months: Vec<Vec<u64>>) -> Vec<str> {
    months.map { days => "average \${average(days)}" }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let months: Vec<Vec<u64>> = [[2, 4, 6], [], [10]]
    std.sys.Stdio.write_out("\${std.text.join(report(months), "\\n")}\\n")?
}
`,
    solution: `namespace lab

fn average(numbers: Vec<u64>) -> u64
    requires numbers.len() > 0 {
    numbers.fold(0) { sum, n => sum + n } / numbers.len()
}

fn report(months: Vec<Vec<u64>>) -> Vec<str> {
    months.map { days =>
        if days.is_empty() { "no data" } else { "average \${average(days)}" }
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let months: Vec<Vec<u64>> = [[2, 4, 6], [], [10]]
    std.sys.Stdio.write_out("\${std.text.join(report(months), "\\n")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Shows the average of every month",
          code: `let months: Vec<Vec<u64>> = [[2, 4, 6], [10]]
    assert std.text.join(report(months), ", ") == "average 4, average 10"`,
        },
        {
          label: "Says so if there's no data",
          code: `let months: Vec<Vec<u64>> = [[], [3, 5], []]
    assert std.text.join(report(months), ", ") == "no data, average 4, no data"`,
        },
        {
          label: "Still gives an average if it didn't rain",
          code: `let months: Vec<Vec<u64>> = [[0, 0]]
    assert std.text.join(report(months), ", ") == "average 0"`,
        },
        { label: "Works without months", code: `assert report([]).is_empty()` },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "types-with-a-rule",
    title: "Types with a rule",
    steps: [
      {
        text: "If many functions need the same rule, you can put it in a type. A `Percent` is a `u64`, but only from 0 to 100. `self` is the number itself.",
        code: `namespace lab

type Percent = u64 where self <= 100

fn discount(price: u64, off: Percent) -> u64 {
    price - price * off / 100
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${discount(200, 25)}\\n")?
}`,
        focus: [3, 5, 6],
        seconds: 11,
      },
      {
        text: "Now nobody can ask for a discount of 250%. That number doesn't fit the rule, so this doesn't compile.",
        code: `namespace lab

type Percent = u64 where self <= 100

fn discount(price: u64, off: Percent) -> u64 {
    price - price * off / 100
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${discount(200, 250)}\\n")?
}`,
        focus: [10],
        seconds: 9,
        fails: true,
      },
      {
        text: "A normal `u64` could be anything. Blood can't prove that this one is at most 100, so it doesn't accept it. TypeScript has no way to say this.",
        code: `namespace lab

type Percent = u64 where self <= 100

fn discount(price: u64, off: Percent) -> u64 {
    price - price * off / 100
}

fn sale(price: u64, off: u64) -> u64 {
    discount(price, off)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${sale(200, 25)}\\n")?
}`,
        focus: [9, 10],
        seconds: 11,
        fails: true,
      },
      {
        text: "Look first, and it does. Inside this `if`, Blood knows that `off` is at most 100, so there it counts as a `Percent`.",
        code: `namespace lab

type Percent = u64 where self <= 100

fn discount(price: u64, off: Percent) -> u64 {
    price - price * off / 100
}

fn sale(price: u64, off: u64) -> u64 {
    if off <= 100 { discount(price, off) } else { 0 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${sale(200, 25)}\\n")?
}`,
        focus: [10],
        seconds: 11,
      },
      {
        text: "`Percent.check` does it for you. It gives an `Option`: the `Percent` if it fits, or `.None`. That's good for numbers from outside, like a form that someone fills in.",
        code: `namespace lab

type Percent = u64 where self <= 100

fn discount(price: u64, off: Percent) -> u64 {
    price - price * off / 100
}

fn sale(price: u64, off: u64) -> Option<u64> {
    let .Some(percent) = Percent.check(off) else { return .None }
    .Some(discount(price, percent))
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("250% is fine: \${sale(200, 250).is_some()}\\n")?
}`,
        focus: [10, 11],
        seconds: 12,
      },
      {
        text: "Are you sure that it fits? Then `Percent(off)` is shorter. But if you're wrong, the program stops. So only use it if a wrong number is a mistake in your own code.",
        code: `namespace lab

type Percent = u64 where self <= 100

fn discount(price: u64, off: Percent) -> u64 {
    price - price * off / 100
}

fn half_off(price: u64, times: u64) -> u64 {
    discount(price, Percent(50 * times))
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${half_off(200, 1)}\\n")?
}`,
        focus: [10],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "set-the-alarm",
    title: "Set the alarm",
    assignment: `Someone types a time for their alarm, as two numbers. Not every pair of numbers is a time.

- Give \`Hour\` and \`Minute\` the right rule. A day goes from 0:00 to 23:59.
- Fill in \`alarm\`. It returns the \`Alarm\`, or \`.None\` if one of the numbers is wrong.

With an \`Alarm\` in your hands, you know for sure that it's a real time. Nobody has to check that again.`,
    starter: `namespace lab

type Hour = u64 where self <= 1000

type Minute = u64 where self <= 1000

struct Alarm { hour: Hour, minute: Minute }

fn alarm(hour: u64, minute: u64) -> Option<Alarm> {
    .None
}

fn minutes_after_midnight(alarm: Alarm) -> u64 {
    alarm.hour * 60 + alarm.minute
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    if alarm(7, 30) is .Some(time) {
        std.sys.Stdio.write_out("After \${minutes_after_midnight(time)} minutes\\n")?
    }
    std.sys.Stdio.write_out("25:10 is a time: \${alarm(25, 10).is_some()}\\n")?
}
`,
    solution: `namespace lab

type Hour = u64 where self < 24

type Minute = u64 where self < 60

struct Alarm { hour: Hour, minute: Minute }

fn alarm(hour: u64, minute: u64) -> Option<Alarm> {
    let .Some(hour) = Hour.check(hour) else { return .None }
    let .Some(minute) = Minute.check(minute) else { return .None }
    .Some(Alarm { hour, minute })
}

fn minutes_after_midnight(alarm: Alarm) -> u64 {
    alarm.hour * 60 + alarm.minute
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    if alarm(7, 30) is .Some(time) {
        std.sys.Stdio.write_out("After \${minutes_after_midnight(time)} minutes\\n")?
    }
    std.sys.Stdio.write_out("25:10 is a time: \${alarm(25, 10).is_some()}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Has the right rule for hours",
          code: `assert Hour.check(0) is .Some(_)
    assert Hour.check(23) is .Some(_)
    assert Hour.check(24) is .None`,
        },
        {
          label: "Has the right rule for minutes",
          code: `assert Minute.check(0) is .Some(_)
    assert Minute.check(59) is .Some(_)
    assert Minute.check(60) is .None`,
        },
        {
          label: "Makes an alarm for a real time",
          code: `let minutes: u64 = if alarm(7, 30) is .Some(time) { minutes_after_midnight(time) } else { 0 }
    assert minutes == 450
    let last: u64 = if alarm(23, 59) is .Some(time) { minutes_after_midnight(time) } else { 0 }
    assert last == 1439`,
        },
        {
          label: "Refuses a time that doesn't exist",
          code: `assert alarm(24, 0) is .None
    assert alarm(12, 60) is .None
    assert alarm(99, 99) is .None`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "turn-it-up",
    title: "Turn it up",
    assignment: `The volume of a speaker goes from 0 to 11. Fill in both functions:

- \`louder\` adds a number of steps, but never goes above 11.
- \`softer\` takes steps away, but never goes below 0.

\`steps\` can be any \`u64\`, even the largest one there is: \`std.u64.MAX\`. Remember that a calculation that doesn't fit in a \`u64\` stops the program.

You return a \`Volume\`, so use \`Volume(number)\` once you're sure that a number fits. A \`Volume\` can't be printed directly. That's why \`main\` says \`+ 0\`, which gives a normal number.`,
    starter: `namespace lab

type Volume = u64 where self <= 11

fn louder(volume: Volume, steps: u64) -> Volume {
    volume
}

fn softer(volume: Volume, steps: u64) -> Volume {
    volume
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Louder: \${louder(5, 3) + 0}, \${louder(9, 5) + 0}\\n")?
    std.sys.Stdio.write_out("Softer: \${softer(5, 3) + 0}, \${softer(2, 5) + 0}\\n")?
}
`,
    solution: `namespace lab

type Volume = u64 where self <= 11

fn louder(volume: Volume, steps: u64) -> Volume {
    if steps > 11 - volume { return 11 }
    Volume(volume + steps)
}

fn softer(volume: Volume, steps: u64) -> Volume {
    if steps > volume { return 0 }
    Volume(volume - steps)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Louder: \${louder(5, 3) + 0}, \${louder(9, 5) + 0}\\n")?
    std.sys.Stdio.write_out("Softer: \${softer(5, 3) + 0}, \${softer(2, 5) + 0}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Goes up and down",
          code: `assert louder(5, 3) + 0 == 8
    assert softer(5, 3) + 0 == 2
    assert louder(5, 0) + 0 == 5`,
        },
        {
          label: "Reaches both ends exactly",
          code: `assert louder(5, 6) + 0 == 11
    assert softer(5, 5) + 0 == 0`,
        },
        {
          label: "Stops at 11 and at 0",
          code: `assert louder(9, 5) + 0 == 11
    assert softer(2, 5) + 0 == 0`,
        },
        {
          label: "Works with an enormous number of steps",
          code: `assert louder(3, std.u64.MAX) + 0 == 11
    assert softer(3, std.u64.MAX) + 0 == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "what-a-function-promises",
    title: "What a function promises",
    steps: [
      {
        text: "`requires` is about what goes in. `ensures` is about what comes out. `result` is what the function is going to return, and here it's never more than `most`.",
        code: `namespace lab

fn at_most(number: u64, most: u64) -> u64
    ensures { result => result <= most } {
    if number > most { most } else { number }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${at_most(15, 10)}\\n")?
}`,
        focus: [3, 4, 5, 6],
        seconds: 9,
      },
      {
        text: "Every time the function returns something, Blood checks the promise. If it's broken, the program stops with `blame: callee`. That's the function itself, so then the mistake is in there.",
        code: `namespace lab

fn at_most(number: u64, most: u64) -> u64
    ensures { result => result <= most } {
    if number > most { most } else { number }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${at_most(15, 10)}\\n")?
}`,
        focus: [4],
        seconds: 11,
      },
      {
        text: "Think about what you leave out. A function that always returns 0 keeps this promise too. So also say that the result is one of the two numbers.",
        code: `namespace lab

fn at_most(number: u64, most: u64) -> u64
    ensures { r => r <= most && (r == number || r == most) } {
    if number > most { most } else { number }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${at_most(15, 10)}\\n")?
}`,
        focus: [4],
        seconds: 11,
      },
      {
        text: "A promise can also call a function. Checking an answer is often easier than finding it. Here, `sorted_copy` sorts a list, and `is_sorted` only has to look at the neighbors.",
        code: `namespace lab

fn is_sorted(xs: Vec<u64>) -> bool {
    for i in 1..xs.len() {
        if xs[i - 1] > xs[i] { return false }
    }
    true
}

fn sorted_copy(xs: Vec<u64>) -> Vec<u64>
    ensures { r => is_sorted(r) && r.len() == xs.len() } {
    let copy = xs.clone()
    copy.sort()
    copy
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let xs = sorted_copy([9, 2, 5])
    std.sys.Stdio.write_out("\${xs[0]} \${xs[1]} \${xs[2]}\\n")?
}`,
        focus: [3, 4, 5, 10, 11, 12, 13],
        seconds: 12,
      },
      {
        text: "A function in a contract has to be simple, because Blood wants to see that it always ends. A `for` over a list or a range is fine. A `while` or a closure isn't, and neither is changing a list.",
        code: `namespace lab

fn is_sorted(xs: Vec<u64>) -> bool {
    for i in 1..xs.len() {
        if xs[i - 1] > xs[i] { return false }
    }
    true
}

fn sorted_copy(xs: Vec<u64>) -> Vec<u64>
    ensures { r => is_sorted(r) && r.len() == xs.len() } {
    let copy = xs.clone()
    copy.sort()
    copy
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let xs = sorted_copy([9, 2, 5])
    std.sys.Stdio.write_out("\${xs[0]} \${xs[1]} \${xs[2]}\\n")?
}`,
        focus: [3, 4, 5, 6, 7, 8],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "split-the-bill",
    title: "Split the bill",
    assignment: `Friends split a bill. 100 cents for 3 people is 33 each, and then one cent is missing. The contract of \`split\` doesn't allow that: together, they have to pay exactly the total.

Fill in \`split\`. It returns what each person pays.

- Nobody pays more than 1 cent more than someone else.
- Whoever pays a cent more goes first. So 100 cents for 3 people gives \`[34, 33, 33]\`.

Now, everyone pays 0. Run it, and see what the contract says about that. Leave the contract as it is.`,
    starter: `namespace lab

fn sum(parts: Vec<u64>) -> u64 {
    let total: u64 = 0
    for part in parts { total += part }
    total
}

fn split(total: u64, people: u64) -> Vec<u64>
    requires people > 0
    ensures { parts => parts.len() == people && sum(parts) == total } {
    let parts: Vec<u64> = []
    for _ in 0..people {
        parts.push(0)
    }
    parts
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for part in split(100, 3) {
        std.sys.Stdio.write_out("$part cents\\n")?
    }
}
`,
    solution: `namespace lab

fn sum(parts: Vec<u64>) -> u64 {
    let total: u64 = 0
    for part in parts { total += part }
    total
}

fn split(total: u64, people: u64) -> Vec<u64>
    requires people > 0
    ensures { parts => parts.len() == people && sum(parts) == total } {
    let parts: Vec<u64> = []
    for person in 0..people {
        let extra: u64 = if person < total % people { 1 } else { 0 }
        parts.push(total / people + extra)
    }
    parts
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for part in split(100, 3) {
        std.sys.Stdio.write_out("$part cents\\n")?
    }
}
`,
    checks: {
      tests: [
        {
          label: "Splits a bill that can't be divided",
          code: `assert split(100, 3) == [34, 33, 33]`,
        },
        {
          label: "Gives everyone the same if it can",
          code: `assert split(90, 3) == [30, 30, 30]
    assert split(7, 1) == [7]`,
        },
        {
          label: "Spreads more than one cent",
          code: `assert split(11, 4) == [3, 3, 3, 2]`,
        },
        {
          label: "Works if there are more people than cents",
          code: `assert split(2, 5) == [1, 1, 0, 0, 0]
    assert split(0, 2) == [0, 0]`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "when-it-should-fail",
    title: "When it should fail",
    steps: [
      {
        text: "A good test also looks at what goes wrong. This function fails if there are no seats left. How do you test that?",
        code: `namespace lab

struct Full { seats: u64 }

fn book(seats: u64, people: u64) -> u64 fails { Full } {
    if people > seats { fail Full { seats } }
    seats - people
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${book(8, 3) ?? 0} seats left\\n")?
}`,
        focus: [5, 6, 7, 8],
        seconds: 9,
      },
      {
        text: "In a test, you can use `?` without writing `fails`. If `book` fails here, the test fails too, and it tells you which failure it was.",
        code: `namespace lab

struct Full { seats: u64 }

fn book(seats: u64, people: u64) -> u64 fails { Full } {
    if people > seats { fail Full { seats } }
    seats - people
}

test "books seats" {
    assert book(8, 3)? == 5
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${book(8, 3) ?? 0} seats left\\n")?
}`,
        focus: [10, 11, 12],
        seconds: 11,
      },
      {
        text: "Should it fail? Then turn the failure into a value with `try`, and look at that. `is .Err(_)` says that there is a failure, and it doesn't matter which one.",
        code: `namespace lab

struct Full { seats: u64 }

fn book(seats: u64, people: u64) -> u64 fails { Full } {
    if people > seats { fail Full { seats } }
    seats - people
}

test "refuses too many people" {
    assert (try book(2, 3)) is .Err(_)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${book(8, 3) ?? 0} seats left\\n")?
}`,
        focus: [10, 11, 12],
        seconds: 11,
      },
      {
        text: "With `catch`, you can look inside. Does it say the right number of seats? This is stricter, because it also finds a failure with a wrong message in it.",
        code: `namespace lab

struct Full { seats: u64 }

fn book(seats: u64, people: u64) -> u64 fails { Full } {
    if people > seats { fail Full { seats } }
    seats - people
}

test "says how many seats there are" {
    let seats = book(2, 3) catch { Full { seats } => seats }
    assert seats == 2
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${book(8, 3) ?? 0} seats left\\n")?
}`,
        focus: [11, 12],
        seconds: 11,
      },
      {
        text: "And if a test fails and you don't see why, put `dbg` around something. It prints the line and the value, and gives the value back. So you don't have to change anything else.",
        code: `namespace lab

struct Full { seats: u64 }

fn book(seats: u64, people: u64) -> u64 fails { Full } {
    if people > seats { fail Full { seats } }
    dbg(seats - people)
}

test "says how many seats there are" {
    let seats = book(2, 3) catch { Full { seats } => seats }
    assert seats == 2
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let _ = book(8, 3) ?? 0
}`,
        focus: [7],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "weak-passwords",
    title: "Weak passwords",
    assignment: `Another test to write, this time for something that can fail. A password check has these rules:

- Shorter than 8 characters: \`Weak.TooShort\`.
- Long enough, but without a digit: \`Weak.NoDigit\`.
- If both are wrong, it's \`Weak.TooShort\`.
- Otherwise, the password is fine.

\`is_right\` gets such a check as a closure that returns a \`Result\`. Return \`true\` if it follows all the rules. The checks give you a good one, and some with a mistake: one accepts too much, one refuses a good password, one starts at the wrong length, and one gives the wrong reason.

\`result is .Err(.TooShort)\` looks at the reason too. Don't call \`good_check\` in \`is_right\`.`,
    starter: `namespace lab

enum Weak { TooShort, NoDigit }

fn has_digit(password: str) -> bool {
    for c in password.chars() {
        if c >= '0' && c <= '9' { return true }
    }
    false
}

fn good_check(password: str) fails { Weak } {
    if password.len() < 8 { fail .TooShort }
    if !has_digit(password) { fail .NoDigit }
}

fn is_right(check: str -> Result<(), Weak>) -> bool {
    check("abc") is .Err(_)
}

fn accepts_all(_password: str) fails { Weak } {}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let good = is_right { password => try good_check(password) }
    let bad = is_right { password => try accepts_all(password) }
    std.sys.Stdio.write_out("The good one: $good\\n")?
    std.sys.Stdio.write_out("The one that accepts everything: $bad\\n")?
}
`,
    solution: `namespace lab

enum Weak { TooShort, NoDigit }

fn has_digit(password: str) -> bool {
    for c in password.chars() {
        if c >= '0' && c <= '9' { return true }
    }
    false
}

fn good_check(password: str) fails { Weak } {
    if password.len() < 8 { fail .TooShort }
    if !has_digit(password) { fail .NoDigit }
}

fn is_right(check: str -> Result<(), Weak>) -> bool {
    check("abcdefg1") is .Ok(_)
        && check("abcdef1") is .Err(.TooShort)
        && check("abcdefgh") is .Err(.NoDigit)
        && check("abc") is .Err(.TooShort)
}

fn accepts_all(_password: str) fails { Weak } {}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let good = is_right { password => try good_check(password) }
    let bad = is_right { password => try accepts_all(password) }
    std.sys.Stdio.write_out("The good one: $good\\n")?
    std.sys.Stdio.write_out("The one that accepts everything: $bad\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Approves the good check",
          code: `assert is_right({ password => try good_check(password) })`,
        },
        {
          label: "Catches a check that accepts too much",
          code: `assert !is_right({ _ => Result.Ok(()) })
    assert !is_right({ p => if p.len() < 8 { Result.Err(Weak.TooShort) } else { Result.Ok(()) } })`,
        },
        {
          label: "Catches a check that refuses everything",
          code: `assert !is_right({ p => if p.len() < 8 { Result.Err(Weak.TooShort) } else { Result.Err(Weak.NoDigit) } })`,
        },
        {
          label: "Catches a wrong length",
          code: `assert !is_right({ p => if p.len() == 7 && has_digit(p) { Result.Ok(()) } else { try good_check(p) } })
    assert !is_right({ p => if p.len() == 8 { Result.Err(Weak.TooShort) } else { try good_check(p) } })`,
        },
        {
          label: "Catches a wrong reason",
          code: `assert !is_right({ p => if p.len() < 8 && !has_digit(p) { Result.Err(Weak.NoDigit) } else { try good_check(p) } })
    assert !is_right({ p => if p.len() >= 8 && !has_digit(p) { Result.Err(Weak.TooShort) } else { try good_check(p) } })`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "more-than-examples",
    title: "More than examples",
    steps: [
      {
        text: "You can only think of so many examples. For this function, which turns seconds into minutes and seconds and back, what else could you test?",
        code: `namespace lab

fn split(seconds: u64) -> (u64, u64) {
    (seconds / 60, seconds % 60)
}
fn join(time: (u64, u64)) -> u64 {
    time.0 * 60 + time.1
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let time = split(200)
    std.sys.Stdio.write_out("\${time.0}:\${time.1}\\n")?
}`,
        focus: [3, 4, 5, 6, 7, 8],
        seconds: 9,
      },
      {
        text: "Look for a rule that's always true. Whatever you split, if you join it again, you get back what you had. That's called a property, and you can check it for any number.",
        code: `namespace lab

fn split(seconds: u64) -> (u64, u64) {
    (seconds / 60, seconds % 60)
}
fn join(time: (u64, u64)) -> u64 {
    time.0 * 60 + time.1
}

test "join undoes split" {
    assert join(split(200)) == 200
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let time = split(200)
    std.sys.Stdio.write_out("\${time.0}:\${time.1}\\n")?
}`,
        focus: [10, 11, 12],
        seconds: 12,
      },
      {
        text: "So let Blood choose. A test with `(seed: u64)` runs eight times, with a seed from 0 to 7. With `blood test --seeds 1000`, it runs a thousand times.",
        code: `namespace lab

fn split(seconds: u64) -> (u64, u64) {
    (seconds / 60, seconds % 60)
}
fn join(time: (u64, u64)) -> u64 {
    time.0 * 60 + time.1
}

test "join undoes split" (seed: u64) {
    assert join(split(seed)) == seed
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let time = split(200)
    std.sys.Stdio.write_out("\${time.0}:\${time.1}\\n")?
}`,
        focus: [10, 11, 12],
        seconds: 11,
      },
      {
        text: "Eight small numbers are all below a minute, so that's not much of a test. Calculate something larger from the seed. It's always the same for the same seed, so you can repeat a failure.",
        code: `namespace lab

fn split(seconds: u64) -> (u64, u64) {
    (seconds / 60, seconds % 60)
}
fn join(time: (u64, u64)) -> u64 {
    time.0 * 60 + time.1
}

test "join undoes split" (seed: u64) {
    let seconds = seed * 7919 + 13
    assert join(split(seconds)) == seconds
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let time = split(200)
    std.sys.Stdio.write_out("\${time.0}:\${time.1}\\n")?
}`,
        focus: [11, 12],
        seconds: 12,
      },
      {
        text: "One property is rarely enough. If `split` always said 0 minutes and put everything in the seconds, `join` would still undo it. So also say that the seconds stay below 60.",
        code: `namespace lab

fn split(seconds: u64) -> (u64, u64) {
    (seconds / 60, seconds % 60)
}
fn join(time: (u64, u64)) -> u64 {
    time.0 * 60 + time.1
}

test "join undoes split" (seed: u64) {
    let seconds = seed * 7919 + 13
    assert join(split(seconds)) == seconds
    assert split(seconds).1 < 60
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let time = split(200)
    std.sys.Stdio.write_out("\${time.0}:\${time.1}\\n")?
}`,
        focus: [13],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "where-they-differ",
    title: "Where they differ",
    assignment: `Someone made a faster version of a function. Is it still right? The old one is slow, but you trust it. So give both the same numbers, and compare.

Write \`first_difference\`. It tries all numbers from 0 up to **and including** \`last\`. Return the first number for which the two functions give something else, or \`.None\` if they always agree.

Then use what it finds in \`main\` to repair \`fast_sum\`. It should add up all numbers from 1 to \`n\`, without a loop.`,
    starter: `namespace lab

fn slow_sum(n: u64) -> u64 {
    let sum: u64 = 0
    for i in 1..=n { sum += i }
    sum
}

fn fast_sum(n: u64) -> u64 {
    n / 2 * (n + 1)
}

fn first_difference(
    old: u64 -> u64,
    new: u64 -> u64,
    last: u64,
) -> Option<u64> {
    .None
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let found = first_difference({ n => slow_sum(n) }, { n => fast_sum(n) }, 100)
    match found {
        .Some(n) => std.sys.Stdio.write_out("Different for $n\\n")?,
        .None => std.sys.Stdio.write_out("No difference\\n")?,
    }
}
`,
    solution: `namespace lab

fn slow_sum(n: u64) -> u64 {
    let sum: u64 = 0
    for i in 1..=n { sum += i }
    sum
}

fn fast_sum(n: u64) -> u64 {
    n * (n + 1) / 2
}

fn first_difference(
    old: u64 -> u64,
    new: u64 -> u64,
    last: u64,
) -> Option<u64> {
    for n in 0..=last {
        if old(n) != new(n) { return .Some(n) }
    }
    .None
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let found = first_difference({ n => slow_sum(n) }, { n => fast_sum(n) }, 100)
    match found {
        .Some(n) => std.sys.Stdio.write_out("Different for $n\\n")?,
        .None => std.sys.Stdio.write_out("No difference\\n")?,
    }
}
`,
    checks: {
      tests: [
        {
          label: "Finds the first difference",
          code: `let found = first_difference({ n => n * 2 }, { n => if n > 6 { 0 } else { n * 2 } }, 50)
    assert (found ?? 99) == 7`,
        },
        {
          label: "Tries 0 and the last number too",
          code: `let zero = first_difference({ n => n }, { n => if n == 0 { 1 } else { n } }, 5)
    assert (zero ?? 99) == 0
    let last = first_difference({ n => n }, { n => if n == 5 { 1 } else { n } }, 5)
    assert (last ?? 99) == 5`,
        },
        {
          label: "Gives None if they always agree",
          code: `assert first_difference({ n => n + n }, { n => n * 2 }, 50) is .None
    assert first_difference({ n => n }, { n => if n == 6 { 1 } else { n } }, 5) is .None`,
        },
        {
          label: "Has a fast_sum that's right",
          code: `for n in 0..200 {
        assert fast_sum(n) == slow_sum(n)
    }`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-budget",
    title: "A budget",
    steps: [
      {
        text: "This counts long words. It's right, but `filter` makes a new list first, with a copy of every long word. You only need the number, so that's a waste of memory.",
        code: `namespace lab

fn count_long(words: Vec<str>) -> u64 {
    words.filter { word => word.len() > 5 }.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["tea", "coffee", "lemonade"]
    std.sys.Stdio.write_out("\${count_long(words)} long words\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 11,
      },
      {
        text: "You don't see that in the answer, so a normal test can't find it. A budget can. It says how much a function may use while it runs. This one may ask for memory once.",
        code: `namespace lab

@budget(max_heap_allocs: 1)
fn count_long(words: Vec<str>) -> u64 {
    words.filter { word => word.len() > 5 }.len()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["tea", "coffee", "lemonade"]
    std.sys.Stdio.write_out("\${count_long(words)} long words\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 11,
      },
      {
        text: "With `max_heap_allocs: 0`, it can't ask for any. The version with `filter` would now stop with `heap_budget_exceeded`. `count` doesn't make a list, so it stays within the budget.",
        code: `namespace lab

@budget(max_heap_allocs: 0)
fn count_long(words: Vec<str>) -> u64 {
    words.count { word => word.len() > 5 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["tea", "coffee", "lemonade"]
    std.sys.Stdio.write_out("\${count_long(words)} long words\\n")?
}`,
        focus: [3, 5],
        seconds: 11,
      },
      {
        text: "There's also a budget for work: `max_steps`. If a function suddenly needs far more steps, you notice it, even on a fast computer. With this list, it easily stays below 1000.",
        code: `namespace lab

@budget(max_steps: 1000)
fn count_long(words: Vec<str>) -> u64 {
    words.count { word => word.len() > 5 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["tea", "coffee", "lemonade"]
    std.sys.Stdio.write_out("\${count_long(words)} long words\\n")?
}`,
        focus: [3],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "on-a-budget",
    title: "On a budget",
    assignment: `\`longest_streak\` says how many days in a row someone walked at least \`goal\` steps. For the days 9, 12, 11, 4, 15 with a goal of 10, that's 2.

The answer is right, but the function makes a list of all streaks, and its budget doesn't allow any memory. Run it, and you see it stop.

Write it so that it stays within the budget. Leave the \`@budget\` line as it is.`,
    starter: `namespace lab

@budget(max_heap_allocs: 0)
fn longest_streak(days: Vec<u64>, goal: u64) -> u64 {
    let streaks: Vec<u64> = [0]
    for steps in days {
        let last = streaks.len() - 1
        if steps >= goal { streaks[last] += 1 } else { streaks.push(0) }
    }
    streaks.sort()
    streaks[streaks.len() - 1]
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let days: Vec<u64> = [9, 12, 11, 4, 15]
    std.sys.Stdio.write_out("\${longest_streak(days, 10)} days in a row\\n")?
}
`,
    solution: `namespace lab

@budget(max_heap_allocs: 0)
fn longest_streak(days: Vec<u64>, goal: u64) -> u64 {
    let best: u64 = 0
    let now: u64 = 0
    for steps in days {
        now = if steps >= goal { now + 1 } else { 0 }
        best = std.num.max(best, now)
    }
    best
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let days: Vec<u64> = [9, 12, 11, 4, 15]
    std.sys.Stdio.write_out("\${longest_streak(days, 10)} days in a row\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Finds a streak in the middle",
          code: `let days: Vec<u64> = [9, 12, 11, 4, 15]
    assert longest_streak(days, 10) == 2`,
        },
        {
          label: "Finds a streak at the end",
          code: `let days: Vec<u64> = [12, 3, 12, 11, 10]
    assert longest_streak(days, 10) == 3`,
        },
        {
          label: "Finds a streak at the start",
          code: `let days: Vec<u64> = [20, 20, 1, 20]
    assert longest_streak(days, 10) == 2`,
        },
        {
          label: "Gives 0 if there's no streak",
          code: `let days: Vec<u64> = [1, 2, 3]
    assert longest_streak(days, 10) == 0
    assert longest_streak([], 10) == 0`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "pack-and-unpack",
    title: "Pack and unpack",
    assignment: `The last one. A text with many of the same letters in a row can be shorter. \`aaab\` becomes \`3a1b\`: a number, and then the letter. Write these three:

- \`letters_in\` says how many letters you get if you unpack a text. For \`3a1b\`, that's 4.
- \`unpack\` makes the original text again.
- \`pack\` makes the short version. A single letter gets a 1. Twelve times an \`x\` is \`12x\`.

The original text only has the letters \`a\` to \`z\`, or nothing at all. An empty text stays empty.

The contract of \`pack\` uses \`letters_in\` to see if no letter got lost. So only use a simple \`for\` in there. The checks look at more: whatever you pack, \`unpack\` has to give back exactly the same.

These help you with texts:

- \`text.byte(i)\` is the letter at a place, as a \`u8\`. You can compare it: \`c >= '0' && c <= '9'\`.
- \`(c - '0').to_u64()\` is the value of a digit.
- \`text.push_byte(c)\` adds one letter, and \`text.push("$n")\` adds a number.`,
    starter: `namespace lab

fn letters_in(packed: str) -> u64 {
    0
}

fn unpack(packed: str) -> str {
    ""
}

fn pack(text: str) -> str
    ensures { packed => letters_in(packed) == text.len() } {
    ""
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Letters: \${letters_in("3a1b")}\\n")?
    std.sys.Stdio.write_out("Unpacked: \${unpack("3a1b")}\\n")?
    std.sys.Stdio.write_out("Packed: \${pack("aaab")}\\n")?
}
`,
    solution: `namespace lab

fn letters_in(packed: str) -> u64 {
    let sum: u64 = 0
    let count: u64 = 0
    for i in 0..packed.len() {
        let c = packed.byte(i)
        if c >= '0' && c <= '9' {
            count = count * 10 + (c - '0').to_u64()
        } else {
            sum += count
            count = 0
        }
    }
    sum
}

fn unpack(packed: str) -> str {
    let text = ""
    let count: u64 = 0
    for i in 0..packed.len() {
        let c = packed.byte(i)
        if c >= '0' && c <= '9' {
            count = count * 10 + (c - '0').to_u64()
        } else {
            for _ in 0..count { text.push_byte(c) }
            count = 0
        }
    }
    text
}

fn pack(text: str) -> str
    ensures { packed => letters_in(packed) == text.len() } {
    let packed = ""
    let start: u64 = 0
    for i in 1..=text.len() {
        if i == text.len() || text.byte(i) != text.byte(start) {
            packed.push("\${i - start}")
            packed.push_byte(text.byte(start))
            start = i
        }
    }
    packed
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Letters: \${letters_in("3a1b")}\\n")?
    std.sys.Stdio.write_out("Unpacked: \${unpack("3a1b")}\\n")?
    std.sys.Stdio.write_out("Packed: \${pack("aaab")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Counts the letters",
          code: `assert letters_in("3a1b") == 4
    assert letters_in("12x") == 12
    assert letters_in("") == 0`,
        },
        {
          label: "Unpacks a text",
          code: `assert unpack("3a1b") == "aaab"
    assert unpack("1h1e2l1o") == "hello"`,
        },
        {
          label: "Unpacks numbers with more digits",
          code: `assert unpack("12x") == "xxxxxxxxxxxx"
    assert unpack("1a10b") == "abbbbbbbbbb"`,
        },
        {
          label: "Packs a text",
          code: `assert pack("aaab") == "3a1b"
    assert pack("hello") == "1h1e2l1o"
    assert pack("xxxxxxxxxxxx") == "12x"`,
        },
        {
          label: "Gives back whatever you put in",
          code: `for seed in 0..50 {
        let text = ""
        for i in 0..seed {
            let letter: u8 = if (i * seed + i / 3) % 5 < 2 { 'a' } else { 'b' }
            text.push_byte(letter)
        }
        assert unpack(pack(text)) == text
    }`,
        },
      ],
    },
  },
]
