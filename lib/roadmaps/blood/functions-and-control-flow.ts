import type { Item } from "@/lib/roadmaps/types"

export const functionsAndControlFlow: Item[] = [
  {
    kind: "lesson",
    slug: "writing-a-function",
    title: "Writing a function",
    steps: [
      {
        text: "A function starts with `fn`. After the parentheses comes `->` and the type it gives back. The last line in it is the answer, without `return`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${eggs()} eggs\\n")?
}

fn eggs() -> u64 {
    12
}`,
        focus: [7, 8, 9],
        seconds: 10,
      },
      {
        text: "The values it gets are its parameters. Each one has a name and a type. Blood never guesses the types here, so you always write them.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${eggs(3)} eggs\\n")?
}

fn eggs(boxes: u64) -> u64 {
    boxes * 12
}`,
        focus: [4, 7],
        seconds: 9,
      },
      {
        text: "A function can have more lines. Only the last one is the answer. The others are steps on the way there.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${eggs(3)} eggs\\n")?
}

fn eggs(boxes: u64) -> u64 {
    let total = boxes * 12
    total - 1
}`,
        focus: [8, 9],
        seconds: 9,
      },
      {
        text: "The answer has to have the type you promised. This is a text, and not a `u64`, so it doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${eggs(3)} eggs\\n")?
}

fn eggs(boxes: u64) -> u64 {
    let total = boxes * 12
    "$total"
}`,
        focus: [7, 9],
        seconds: 9,
        fails: true,
      },
      {
        text: "You can read a parameter, but you can't change it. Whoever calls your function can be sure of that. This doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${eggs(3)} eggs\\n")?
}

fn eggs(boxes: u64) -> u64 {
    boxes += 1
    boxes * 12
}`,
        focus: [8],
        seconds: 11,
        fails: true,
      },
      {
        text: "Do you need a number that changes? Then make your own variable first. It can even have the same name.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${eggs(3)} eggs\\n")?
}

fn eggs(boxes: u64) -> u64 {
    let boxes = boxes
    boxes += 1
    boxes * 12
}`,
        focus: [8, 9],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "money-back",
    title: "Money back",
    assignment:
      "`change` should say how much money you get back. If you pay 20 for something that costs 13, you get 7.\n\nThe function doesn't compile yet. Two things are missing in its first line, and one thing is wrong below it. Leave `main` as it is.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("You get \${change(20, 13)} back\\n")?
}

fn change(paid, price: u64) {
    paid -= price
    paid
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("You get \${change(20, 13)} back\\n")?
}

fn change(paid: u64, price: u64) -> u64 {
    paid - price
}
`,
    checks: {
      tests: [
        {
          label: "Gives back the difference",
          code: `assert change(20, 13) == 7
    assert change(50, 1) == 49`,
        },
        {
          label: "Gives nothing back if you pay exactly enough",
          code: `assert change(13, 13) == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "functions-that-print",
    title: "Functions that print",
    steps: [
      {
        text: "A function that only does something has no answer. Then you leave out the arrow and the type.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    greet("Ada")
}

fn greet(name: str) {
    // Nothing yet.
}`,
        focus: [7, 9],
        seconds: 9,
      },
      {
        text: "This one prints, so it needs the screen, just like `main`, and it can fail. Its first line doesn't say so, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    greet("Ada")
}

fn greet(name: str) {
    std.sys.Stdio.write_out("Hello $name\\n")?
}`,
        focus: [7, 8],
        seconds: 10,
        fails: true,
      },
      {
        text: "You add the same `needs` and `fails` as in `main`. The call can fail now, so it gets a `?` too. That's how a failure goes up, step by step.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    greet("Ada")?
}

fn greet(name: str)
    needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello $name\\n")?
}`,
        focus: [4, 8],
        seconds: 11,
      },
      {
        text: "This function only makes a text, so it needs nothing and can't fail. Try to have as many of these as you can. They are easy to use and to test.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${greeting("Ada")}\\n")?
}

fn greeting(name: str) -> str {
    "Hello $name"
}`,
        focus: [4, 7, 8],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "shop-sign",
    title: "Shop sign",
    assignment:
      'Write the function `sign`. It prints a text with a line of `=` above and below it, just as long as the text. The program should print:\n\n```\n====\nOpen\n====\n===============\nBack in an hour\n===============\n```\n\n`"ab".repeat(3)` gives you `ababab`. The number of times is a `u64`, like the answer of `.len()`. Leave `main` as it is.',
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    sign("Open")?
    sign("Back in an hour")?
}

// Write sign here.
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    sign("Open")?
    sign("Back in an hour")?
}

fn sign(text: str)
    needs { std.sys.Stdio } fails { std.sys.IoError } {
    let line = "=".repeat(text.len())
    std.sys.Stdio.write_out("$line\\n$text\\n$line\\n")?
}
`,
    checks: {
      output:
        "====\nOpen\n====\n===============\nBack in an hour\n===============",
    },
  },
  {
    kind: "lesson",
    slug: "if-gives-a-value",
    title: "If gives a value",
    steps: [
      {
        text: "An `if` has no parentheses around the condition. The braces are always needed.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${advice(3)}\\n")?
}

fn advice(degrees: i64) -> str {
    let text = "Take a coat"
    if degrees > 15 {
        text = "No coat"
    }
    text
}`,
        focus: [9, 10, 11],
        seconds: 9,
      },
      {
        text: "In Blood, an `if` is an expression: it has a value itself. That's the last line of the part that runs. So you can put it straight in a variable.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${advice(3)}\\n")?
}

fn advice(degrees: i64) -> str {
    let text = if degrees > 15 {
        "No coat"
    } else {
        "Take a coat"
    }
    text
}`,
        focus: [8, 9, 10, 11, 12],
        seconds: 10,
      },
      {
        text: "Or make it the answer of the function. Then you don't need the variable. It does what `? :` does in JavaScript, which Blood doesn't have.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${advice(3)}\\n")?
}

fn advice(degrees: i64) -> str {
    if degrees > 15 {
        "No coat"
    } else {
        "Take a coat"
    }
}`,
        focus: [8, 9, 10, 11, 12],
        seconds: 9,
      },
      {
        text: "Without the `else`, there's no answer if it's cold. Blood notices that, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${advice(3)}\\n")?
}

fn advice(degrees: i64) -> str {
    if degrees > 15 {
        "No coat"
    }
}`,
        focus: [8, 9, 10],
        seconds: 9,
        fails: true,
      },
      {
        text: "With `else if` you add more cases. The first one that's true wins.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${advice(3)}\\n")?
}

fn advice(degrees: i64) -> str {
    if degrees > 15 {
        "No coat"
    } else if degrees > 0 {
        "Take a coat"
    } else {
        "Stay inside"
    }
}`,
        focus: [10, 11],
        seconds: 8,
      },
      {
        text: "`return` stops the function right away. It's useful for a special case at the start, so the rest doesn't have to think about it anymore.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${advice(-40)}\\n")?
}

fn advice(degrees: i64) -> str {
    if degrees < -30 {
        return "Is your thermometer broken?"
    }
    if degrees > 15 {
        "No coat"
    } else {
        "Take a coat"
    }
}`,
        focus: [8, 9, 10],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "parking-fee",
    title: "Parking fee",
    assignment:
      "Write `fee`. It gets how many minutes a car was parked, and gives back the price in whole euros.\n\n- The first 30 minutes are free. 30 minutes exactly is still free.\n- After that you pay 3 euros for every hour, counted from the start. An hour that has started counts as a whole one. So 31 minutes is 3 euros, and 61 minutes is 6.\n- You never pay more than 20 euros.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${fee(61)} euros\\n")?
}

fn fee(minutes: u64) -> u64 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${fee(61)} euros\\n")?
}

fn fee(minutes: u64) -> u64 {
    if minutes <= 30 {
        return 0
    }
    // Adding 59 first rounds the hours up.
    let price = (minutes + 59) / 60 * 3
    if price > 20 { 20 } else { price }
}
`,
    checks: {
      tests: [
        {
          label: "Is free for half an hour",
          code: `assert fee(31) == 3
    assert fee(0) == 0
    assert fee(30) == 0`,
        },
        {
          label: "Counts every hour that has started",
          code: `assert fee(60) == 3
    assert fee(61) == 6
    assert fee(120) == 6
    assert fee(121) == 9`,
        },
        {
          label: "Never costs more than 20 euros",
          code: `assert fee(360) == 18
    assert fee(361) == 20
    assert fee(5000) == 20`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "for-and-ranges",
    title: "For and ranges",
    steps: [
      {
        text: "`for` runs once for every number in a range. `1..4` stops before the 4, just like in a slice. So this prints 1, 2 and 3.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for day in 1..4 {
        std.sys.Stdio.write_out("Day $day\\n")?
    }
}`,
        focus: [4, 5, 6],
        seconds: 9,
      },
      {
        text: "With `..=` the last number is part of it. Now it prints 4 as well.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for day in 1..=4 {
        std.sys.Stdio.write_out("Day $day\\n")?
    }
}`,
        focus: [4],
        seconds: 8,
      },
      {
        text: "To add things up, make a variable before the loop and change it inside. 1 + 2 + 3 + 4 is 10.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total: u64 = 0
    for day in 1..=4 {
        total += day
    }
    std.sys.Stdio.write_out("$total\\n")?
}`,
        focus: [4, 6, 8],
        seconds: 9,
      },
      {
        text: "A range only counts up. If the end isn't above the start, the loop doesn't run at all. So this prints 0, without an error.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total: u64 = 0
    for day in 4..1 {
        total += day
    }
    std.sys.Stdio.write_out("$total\\n")?
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "To count down, calculate the number yourself. This prints 3, 2 and 1. If you only want to repeat something, you can use `_` as the name.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for step in 0..3 {
        std.sys.Stdio.write_out("\${3 - step}\\n")?
    }
}`,
        focus: [4, 5],
        seconds: 9,
      },
      {
        text: "`.push()` puts something behind a text. That changes the text itself, so it works on your own variable, and not on a parameter.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let countdown = ""
    for step in 0..3 {
        countdown.push("\${3 - step}, ")
    }
    std.sys.Stdio.write_out("\${countdown}go\\n")?
}`,
        focus: [4, 6, 8],
        seconds: 11,
      },
      {
        text: "`continue` goes to the next round, and `break` stops the loop. You know them from JavaScript. This prints 1, 2 and 4.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for day in 1..=7 {
        if day == 3 { continue }
        if day == 5 { break }
        std.sys.Stdio.write_out("Day $day\\n")?
    }
}`,
        focus: [5, 6],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "build-the-stairs",
    title: "Build the stairs",
    assignment:
      "Write `stairs`. It gives back a drawing of stairs with a number of steps. This is `stairs(3)`:\n\n```\n  #\n ##\n###\n```\n\n- Every line is as wide as the last one, so there are spaces in front of the shorter ones.\n- There's no new line after the last step.\n- `stairs(0)` is an empty text.\n\n`.repeat()` from the shop sign helps here too.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${stairs(3)}\\n")?
}

fn stairs(steps: u64) -> str {
    "" // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${stairs(3)}\\n")?
}

fn stairs(steps: u64) -> str {
    let drawing = ""
    for step in 1..=steps {
        if step > 1 {
            drawing.push("\\n")
        }
        drawing.push(" ".repeat(steps - step))
        drawing.push("#".repeat(step))
    }
    drawing
}
`,
    checks: {
      tests: [
        { label: "Draws one step", code: `assert stairs(1) == "#"` },
        {
          label: "Puts spaces in front of the shorter steps",
          code: `assert stairs(2) == " #\\n##"
    assert stairs(4) == "   #\\n  ##\\n ###\\n####"`,
        },
        {
          label: "Draws nothing without steps",
          code: `assert stairs(1) == "#"
    assert stairs(0) == ""`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "rows-of-chairs",
    title: "Rows of chairs",
    assignment:
      "You put chairs in a room, in rows that are all equally long. With 6 chairs you can make 1 row of 6, 2 rows of 3, 3 rows of 2, or 6 rows of 1. That's 4 ways.\n\nWrite `ways`, which counts them. But there has to be a path to walk through, so **no row can have more than 10 chairs**. 20 chairs can stand in 2 rows of 10, 4 of 5, 5 of 4, 10 of 2 or 20 of 1, so that's 5 ways.\n\nWithout chairs, there are 0 ways.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${ways(6)} ways\\n")?
}

fn ways(chairs: u64) -> u64 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${ways(6)} ways\\n")?
}

fn ways(chairs: u64) -> u64 {
    if chairs == 0 {
        return 0
    }
    let count: u64 = 0
    for length in 1..=10 {
        if chairs % length == 0 {
            count += 1
        }
    }
    count
}
`,
    checks: {
      tests: [
        {
          label: "Counts the ways for a few chairs",
          code: `assert ways(6) == 4
    assert ways(1) == 1
    assert ways(9) == 3`,
        },
        {
          label: "Has no rows of more than 10",
          code: `assert ways(10) == 4
    assert ways(20) == 5
    assert ways(11) == 1`,
        },
        { label: "Works for a lot of chairs", code: `assert ways(2520) == 10` },
        {
          label: "Has no ways without chairs",
          code: `assert ways(6) == 4
    assert ways(0) == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "while",
    title: "While",
    steps: [
      {
        text: "Sometimes you don't know how often you have to repeat something. `while` goes on as long as its condition is true.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let water: u64 = 100
    while water > 10 {
        water = water / 2
    }
    std.sys.Stdio.write_out("$water left\\n")?
}`,
        focus: [5, 6, 7],
        seconds: 9,
      },
      {
        text: "Here the water is 100, 50, 25, 12 and then 6. That's no longer above 10, so the loop stops, and it prints 6.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let water: u64 = 100
    while water > 10 {
        water = water / 2
    }
    std.sys.Stdio.write_out("$water left\\n")?
}`,
        focus: [5, 8],
        seconds: 9,
      },
      {
        text: "Do you want to know how often it ran? Then count it yourself. It's 4 times here.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let water: u64 = 100
    let cups: u64 = 0
    while water > 10 {
        water = water / 2
        cups += 1
    }
    std.sys.Stdio.write_out("$water left after $cups cups\\n")?
}`,
        focus: [5, 8, 10],
        seconds: 8,
      },
      {
        text: "With `&&` you can stop for two reasons. Now it stops after 2 cups, and there is 25 left.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let water: u64 = 100
    let cups: u64 = 0
    while water > 10 && cups < 2 {
        water = water / 2
        cups += 1
    }
    std.sys.Stdio.write_out("$water left after $cups cups\\n")?
}`,
        focus: [6],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-new-bike",
    title: "The new bike",
    assignment:
      "You save for a bike. Every month you put some money in a jar. But you know yourself: after every third month, you take 10 out to buy ice cream. That's after month 3, 6, 9 and so on.\n\nWrite `months`. It says after how many months there is enough in the jar.\n\n- `price` is what the bike costs, and `saving` is what you put in every month. That's always at least 5.\n- You check the jar right after you put money in, so before the ice cream. For a bike of 30 with 10 a month, that's after 3 months.\n- With 10 a month and a bike of 31, you have 30 after month 3. You buy ice cream, so there's 20 left. After month 4 it's 30, and after month 5 it's 40. So the answer is 5.\n- A bike that costs 0 takes 0 months.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${months(31, 10)} months\\n")?
}

fn months(price: u64, saving: u64) -> u64 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${months(31, 10)} months\\n")?
}

fn months(price: u64, saving: u64) -> u64 {
    let jar: u64 = 0
    let month: u64 = 0
    while jar < price {
        // The ice cream of the month before.
        if month > 0 && month % 3 == 0 {
            jar -= 10
        }
        jar += saving
        month += 1
    }
    month
}
`,
    checks: {
      tests: [
        {
          label: "Works without ice cream",
          code: `assert months(20, 10) == 2
    assert months(1, 10) == 1`,
        },
        {
          label: "Checks the jar before the ice cream",
          code: `assert months(30, 10) == 3
    assert months(50, 10) == 6`,
        },
        {
          label: "Buys ice cream after every third month",
          code: `assert months(31, 10) == 5
    assert months(51, 10) == 8
    assert months(20, 5) == 6`,
        },
        {
          label: "Is done right away if the bike is free",
          code: `assert months(1, 10) == 1
    assert months(0, 10) == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "loop-with-values",
    title: "Loop with values",
    steps: [
      {
        text: "`loop` runs until you stop it with `break`. In Blood, `break` can take a value with it. That's the value of the whole loop.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let size: u64 = 1
    let answer = loop {
        if size * size > 50 { break size }
        size += 1
    }
    std.sys.Stdio.write_out("$answer\\n")?
}`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "A `loop` can also hold its own values, between parentheses. They start as you write them here. `continue` starts the next round, with the new values.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let answer = loop (size: u64 = 1) {
        if size * size > 50 { break size }
        continue(size + 1)
    }
    std.sys.Stdio.write_out("$answer\\n")?
}`,
        focus: [4, 6],
        seconds: 11,
      },
      {
        text: "Now nothing changes in the middle of a round. You see all the values at the top, and what they become in one place. This adds up 1 to 4, so it prints 10.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let answer = loop (n: u64 = 1, sum: u64 = 0) {
        if n > 4 { break sum }
        continue(n + 1, sum + n)
    }
    std.sys.Stdio.write_out("$answer\\n")?
}`,
        focus: [4, 5, 6],
        seconds: 12,
      },
      {
        text: "You give all the values, in the same order. With only one of the two, it doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let answer = loop (n: u64 = 1, sum: u64 = 0) {
        if n > 4 { break sum }
        continue(n + 1)
    }
    std.sys.Stdio.write_out("$answer\\n")?
}`,
        focus: [6],
        seconds: 9,
        fails: true,
      },
      {
        text: "And every path has to end in `continue` or `break`. A `loop` with values never goes on by itself, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let answer = loop (n: u64 = 1, sum: u64 = 0) {
        if n > 4 { break sum }
    }
    std.sys.Stdio.write_out("$answer\\n")?
}`,
        focus: [5],
        seconds: 10,
        fails: true,
      },
      {
        text: "If the loop is the last thing in a function, its value is the answer.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${sum_to(4)}\\n")?
}

fn sum_to(last: u64) -> u64 {
    loop (n: u64 = 1, sum: u64 = 0) {
        if n > last { break sum }
        continue(n + 1, sum + n)
    }
}`,
        focus: [8, 11],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "square-tiles",
    title: "Square tiles",
    assignment:
      "You want to cover a floor with square tiles, all the same size, without cutting any. Write `tile`, which finds the largest size that fits. For a floor of 12 by 18, that's 6.\n\nThere's a fast way to do this, called Euclid's algorithm. It's more than 2000 years old:\n\n- Take two numbers, `a` and `b`. They start as the two sides.\n- If `b` is 0, then `a` is the answer.\n- If not, start again. The new `a` is the old `b`, and the new `b` is what's left if you divide the old `a` by the old `b`.\n\nBoth sides are at least 1. They can be very large, so trying all the sizes takes far too long. A `loop` with two values fits well here.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${tile(12, 18)}\\n")?
}

fn tile(width: u64, length: u64) -> u64 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${tile(12, 18)}\\n")?
}

fn tile(width: u64, length: u64) -> u64 {
    loop (a: u64 = width, b: u64 = length) {
        if b == 0 { break a }
        continue(b, a % b)
    }
}
`,
    checks: {
      tests: [
        {
          label: "Finds the largest tile",
          code: `assert tile(12, 18) == 6
    assert tile(18, 12) == 6
    assert tile(100, 75) == 25`,
        },
        {
          label: "Uses one tile for a square floor",
          code: `assert tile(7, 7) == 7`,
        },
        {
          label: "Falls back to tiles of 1",
          code: `assert tile(8, 9) == 1
    assert tile(1, 500) == 1`,
        },
        {
          label: "Is fast for a very large floor",
          code: `assert tile(9000000000000000000, 6000000000000000000) == 3000000000000000000
    assert tile(9000000000000000001, 9000000000000000000) == 1`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-list-of-values",
    title: "A list of values",
    steps: [
      {
        text: "A `Vec` is a list that can grow, like an array in JavaScript. `Vec<u64>` is a list of numbers. All values in it have the same type.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<u64> = [4000, 9500, 7000]
    std.sys.Stdio.write_out("\${steps.len()} days\\n")?
}`,
        focus: [4, 5],
        seconds: 9,
      },
      {
        text: "You use square brackets to get one value, counting from 0. A place that doesn't exist gives no `undefined`. It stops the program.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<u64> = [4000, 9500, 7000]
    std.sys.Stdio.write_out("\${steps[1]} on day 2\\n")?
}`,
        focus: [5],
        seconds: 10,
      },
      {
        text: "`for` also runs through a list. Every round, `count` is the next value.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<u64> = [4000, 9500, 7000]
    for count in steps {
        std.sys.Stdio.write_out("$count\\n")?
    }
}`,
        focus: [5, 6, 7],
        seconds: 8,
      },
      {
        text: "A function can take a list too. The type goes behind the parameter, as always.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${total([4000, 9500, 7000])}\\n")?
}

fn total(steps: Vec<u64>) -> u64 {
    let sum: u64 = 0
    for count in steps {
        sum += count
    }
    sum
}`,
        focus: [4, 7],
        seconds: 9,
      },
      {
        text: "To give back a list, start with an empty one and fill it with `.push()`. An empty list has nothing to see its type from, so you write it down.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${good_days([4000, 9500])}\\n")?
}

fn good_days(steps: Vec<u64>) -> Vec<u64> {
    let good: Vec<u64> = []
    for count in steps {
        if count >= 7000 { good.push(count) }
    }
    good
}`,
        focus: [7, 8, 10, 12],
        seconds: 11,
      },
      {
        text: "Do you need to know where a value is? Then loop over a range up to the length. This prints the places 1 and 2, counting from 0.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<u64> = [4000, 9500, 7000]
    for place in 0..steps.len() {
        if steps[place] >= 7000 {
            std.sys.Stdio.write_out("$place\\n")?
        }
    }
}`,
        focus: [5, 6],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "new-records",
    title: "New records",
    assignment:
      "Someone wrote down how far they jumped, in centimeters, one jump after the other. Write `records`. It gives back only the jumps that were a new record: further than every jump before it.\n\n- For 310, 290, 325, 325 and 340, that's 310, 325 and 340.\n- The first jump is always a record, even if it's 0.\n- Jumping just as far as the record isn't a new one.\n- Without jumps, you give back an empty list.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${records([310, 290, 325, 325, 340])}\\n")?
}

fn records(jumps: Vec<u64>) -> Vec<u64> {
    [] // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${records([310, 290, 325, 325, 340])}\\n")?
}

fn records(jumps: Vec<u64>) -> Vec<u64> {
    let found: Vec<u64> = []
    for jump in jumps {
        // The last one we found is the record so far.
        if found.len() == 0 || jump > found[found.len() - 1] {
            found.push(jump)
        }
    }
    found
}
`,
    checks: {
      tests: [
        {
          label: "Keeps only the new records",
          code: `assert "\${records([310, 290, 325, 340])}" == "[310, 325, 340]"
    assert "\${records([500, 100, 200, 300])}" == "[500]"`,
        },
        {
          label: "Doesn't count the same distance twice",
          code: `assert "\${records([310, 325, 325, 310])}" == "[310, 325]"`,
        },
        {
          label: "Always counts the first jump",
          code: `assert "\${records([0, 0, 5])}" == "[0, 5]"`,
        },
        {
          label: "Works without jumps",
          code: `assert "\${records([7])}" == "[7]"
    assert "\${records([])}" == "[]"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-longest-streak",
    title: "The longest streak",
    assignment:
      "An app counts your steps each day. Write `streak`. It gives back the longest number of days in a row that you reached your goal.\n\nWith a goal of 8000, the days 9000, 8000, 3000, 8500 have a longest streak of 2. The streak can be anywhere in the list, also at the end. If you never reached the goal, or there are no days, the answer is 0.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${streak([9000, 8000, 3000, 8500], 8000)} days\\n")?
}

fn streak(days: Vec<u64>, goal: u64) -> u64 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${streak([9000, 8000, 3000, 8500], 8000)} days\\n")?
}

fn streak(days: Vec<u64>, goal: u64) -> u64 {
    let current: u64 = 0
    let longest: u64 = 0
    for steps in days {
        current = if steps >= goal { current + 1 } else { 0 }
        if current > longest {
            longest = current
        }
    }
    longest
}
`,
    checks: {
      tests: [
        {
          label: "Finds a streak at the start",
          code: `assert streak([9000, 8000, 3000, 8500], 8000) == 2`,
        },
        {
          label: "Finds a streak in the middle",
          code: `assert streak([1, 5, 5, 5, 1, 5, 5], 5) == 3`,
        },
        {
          label: "Finds a streak at the end",
          code: `assert streak([5, 1, 5, 5, 5, 5], 5) == 4`,
        },
        {
          label: "Works if every day is good",
          code: `assert streak([7, 7, 7], 7) == 3`,
        },
        {
          label: "Is 0 without good days",
          code: `assert streak([5], 5) == 1
    assert streak([1, 2, 3], 5) == 0
    assert streak([], 5) == 0`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "say-what-you-see",
    title: "Say what you see",
    assignment:
      "The last one, and the hardest. Look at this row of numbers, and say out loud what you see:\n\n```\n1\n1 1\n2 1\n1 2 1 1\n1 1 1 2 2 1\n```\n\nThe first line is “one 1”, so the second line is 1 1. That's “two 1s”, so the third is 2 1. That's “one 2, one 1”, and so on. Every line describes the line above it.\n\nWrite two functions:\n\n- `describe` gets a row, and gives back the next one. For every group of equal numbers next to each other, it puts in how many there are, and then the number itself. The row can have any numbers in it. An empty row stays empty.\n- `line` gives back the line with that number, and uses `describe` for it. `line(1)` is the row with only a 1, and `line(4)` is 1 2 1 1. The number is always at least 1.\n\nYou can put the answer of a function back in the same variable: `row = describe(row)`. Get `describe` right first, and think about when you know that a group is complete.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${describe([1, 2, 1, 1])}\\n")?
    std.sys.Stdio.write_out("\${line(4)}\\n")?
}

fn describe(row: Vec<u64>) -> Vec<u64> {
    [] // Replace this.
}

fn line(number: u64) -> Vec<u64> {
    [] // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${describe([1, 2, 1, 1])}\\n")?
    std.sys.Stdio.write_out("\${line(4)}\\n")?
}

fn describe(row: Vec<u64>) -> Vec<u64> {
    let next: Vec<u64> = []
    let start: u64 = 0
    while start < row.len() {
        // Find where this group ends.
        let end = start
        while end < row.len() && row[end] == row[start] {
            end += 1
        }
        next.push(end - start)
        next.push(row[start])
        start = end
    }
    next
}

fn line(number: u64) -> Vec<u64> {
    let row: Vec<u64> = [1]
    for _ in 1..number {
        row = describe(row)
    }
    row
}
`,
    checks: {
      tests: [
        {
          label: "Describes one group",
          code: `assert "\${describe([1])}" == "[1, 1]"
    assert "\${describe([5, 5, 5])}" == "[3, 5]"`,
        },
        {
          label: "Describes more groups, also the last one",
          code: `assert "\${describe([1, 2, 1, 1])}" == "[1, 1, 1, 2, 2, 1]"
    assert "\${describe([0, 0, 7])}" == "[2, 0, 1, 7]"`,
        },
        {
          label: "Works for an empty row",
          code: `assert "\${describe([4])}" == "[1, 4]"
    assert "\${describe([])}" == "[]"`,
        },
        {
          label: "Starts with a 1",
          code: `assert "\${line(1)}" == "[1]"
    assert "\${line(2)}" == "[1, 1]"`,
        },
        {
          label: "Finds a later line",
          code: `assert "\${line(5)}" == "[1, 1, 1, 2, 2, 1]"
    assert "\${line(8)}" == "[1, 1, 1, 3, 2, 1, 3, 2, 1, 1]"`,
        },
      ],
    },
  },
]
