import type { Item } from "@/lib/roadmaps/types"

export const basics: Item[] = [
  {
    kind: "lesson",
    slug: "your-first-program",
    title: "Your first program",
    steps: [
      {
        text: "Every Blood file starts with a `namespace`, the name of the place your code lives in. Here that's always `lab`. The program starts in `main`, and `fn` is short for function.",
        code: `namespace lab

pub fn main() {
}`,
        focus: [1, 3, 4],
        seconds: 9,
      },
      {
        text: "`std.sys.Stdio.write_out` writes text to the screen. That's the full address of the function: Blood has no imports, so you always write it out.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Good morning")?
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "`needs` says what a program uses from the outside world. This one needs `std.sys.Stdio`, the screen and the keyboard. Without it, you can't print.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Good morning")?
}`,
        focus: [3],
        seconds: 10,
      },
      {
        text: "`fails` says what can go wrong. Even printing can fail. The `?` means: if this fails, stop here and pass the failure on.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Good morning")?
}`,
        focus: [3, 4],
        seconds: 10,
      },
      {
        text: "You can't forget it. Without the `?` this doesn't compile, because nothing happens with the failure.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Good morning")
}`,
        focus: [4],
        seconds: 8,
        fails: true,
      },
      {
        text: "`write_out` prints exactly what you give it, so these two texts end up on one line. `console.log` would start a new line.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Good morning")?
    std.sys.Stdio.write_out("Coffee?")?
}`,
        focus: [4, 5],
        seconds: 9,
      },
      {
        text: "`\\n` starts a new line, so put it at the end. Two slashes start a comment. You don't need semicolons.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    // Be polite first.
    std.sys.Stdio.write_out("Good morning\\n")?
    std.sys.Stdio.write_out("Coffee?\\n")?
}`,
        focus: [4, 5, 6],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-postcard",
    title: "A postcard",
    assignment:
      "This program should print two lines:\n\n```\nDear Ada,\nGreetings from Norway\n```\n\nThere are three small mistakes in it. Run it, read what the compiler says, and fix them one by one. The last mistake is one that the compiler can't see.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out('Dear Ada,')?
    std.sys.Stdio.write_out("Greetings from Norway\\n")
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Dear Ada,\\n")?
    std.sys.Stdio.write_out("Greetings from Norway\\n")?
}
`,
    checks: { output: "Dear Ada,\nGreetings from Norway" },
  },
  {
    kind: "lesson",
    slug: "variables",
    title: "Variables",
    steps: [
      {
        text: "You make a variable with `let`. After the colon is its type. `u64` is a whole number that can't be negative.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lives: u64 = 3
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "To print it, put a dollar sign and its name inside the text. This is called interpolation.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lives: u64 = 3
    std.sys.Stdio.write_out("You have $lives lives\\n")?
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "Blood has several types for whole numbers, and doesn't pick one for you. If nothing says which type the 3 is, the program doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lives = 3
    std.sys.Stdio.write_out("You have $lives lives\\n")?
}`,
        focus: [4],
        seconds: 10,
        fails: true,
      },
      {
        text: "You can also put the type right behind the number. Text needs no type, because there is only one type for it: `str`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lives = 3u64
    let name = "Ada"
    std.sys.Stdio.write_out("$name has $lives lives\\n")?
}`,
        focus: [4, 5],
        seconds: 9,
      },
      {
        text: "A variable can change, just like with `let` in JavaScript. `+=` and `-=` work as you know them. `++` and `--` don't exist.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lives = 3u64
    let name = "Ada"
    lives -= 1
    std.sys.Stdio.write_out("$name has $lives lives\\n")?
}`,
        focus: [6],
        seconds: 9,
      },
      {
        text: "Its type can't change. `lives` is a number, so you can't put a text in it. This doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lives = 3u64
    let name = "Ada"
    lives = "two"
    std.sys.Stdio.write_out("$name has $lives lives\\n")?
}`,
        focus: [6],
        seconds: 8,
        fails: true,
      },
      {
        text: "For anything longer than a name, use `${ }`. You can put a whole calculation between the braces.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let lives = 3u64
    let name = "Ada"
    lives -= 1
    std.sys.Stdio.write_out("$name has $lives lives\\n")?
    std.sys.Stdio.write_out("With a bonus: \${lives + 1}\\n")?
}`,
        focus: [8],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "charge-the-phone",
    title: "Charge the phone",
    assignment:
      "This program should print `Battery: 95%`, but it doesn't compile. Two things are wrong.\n\nJavaScript would make `8015` of this. Blood never turns a text into a number, or a number into a text, unless you ask for it.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let battery = 80
    let charge = "15"
    battery += charge
    std.sys.Stdio.write_out("Battery: $battery%\\n")?
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let battery: u64 = 80
    let charge: u64 = 15
    battery += charge
    std.sys.Stdio.write_out("Battery: $battery%\\n")?
}
`,
    checks: { output: "Battery: 95%" },
  },
  {
    kind: "lesson",
    slug: "numbers",
    title: "Numbers",
    steps: [
      {
        text: "The number in a type is how many bits it uses. A `u64` has 64, so it goes up to more than 18 quintillion. The `u` stands for unsigned: never below zero.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coins: u64 = 7
    std.sys.Stdio.write_out("$coins\\n")?
}`,
        focus: [4],
        seconds: 10,
      },
      {
        text: "An `i64` can be negative. Use it for a temperature, or for money you may owe.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coins: i64 = -7
    std.sys.Stdio.write_out("$coins\\n")?
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "There are smaller types too. A `u8` goes from 0 to 255. The 256 doesn't fit, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coins: u8 = 256
    std.sys.Stdio.write_out("$coins\\n")?
}`,
        focus: [4],
        seconds: 9,
        fails: true,
      },
      {
        text: "If a calculation gets too big while the program runs, it stops with `integer_overflow`. Here that happens above 255. A `u64` also stops if it would go below 0.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coins: u8 = 250
    coins += 5
    std.sys.Stdio.write_out("$coins\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "Dividing whole numbers gives a whole number. 7 divided by 2 is 3 here, not 3.5. The rest is thrown away.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coins: u64 = 7
    std.sys.Stdio.write_out("\${coins / 2} each\\n")?
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "`%` gives you that rest. 7 coins for 2 people: 3 each, and 1 left.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coins: u64 = 7
    std.sys.Stdio.write_out("\${coins / 2} each\\n")?
    std.sys.Stdio.write_out("\${coins % 2} left\\n")?
}`,
        focus: [6],
        seconds: 8,
      },
      {
        text: "A number with a decimal point is an `f64`. If you write `7.0` instead of `7`, dividing does give 3.5.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let kilos: f64 = 7.0
    std.sys.Stdio.write_out("\${kilos / 2.0} each\\n")?
}`,
        focus: [4, 5],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-last-crate",
    title: "The last crate",
    assignment:
      "A crate holds 24 bottles, and only full crates go on the truck. How many bottles do you still need to fill the last one? With 30 bottles you have one full crate and 6 bottles, so you need 18 more.\n\nIf all the crates are already full, the answer is 0. That's also the answer if there are no bottles at all.\n\nFunctions come in the next topic, so this one is ready for you to fill in. `bottles` is the number you get. Replace the `0` with a calculation. The last line of a function is its answer. You don't need an `if`.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${missing(30)} more bottles\\n")?
}

fn missing(bottles: u64) -> u64 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${missing(30)} more bottles\\n")?
}

fn missing(bottles: u64) -> u64 {
    // The last % 24 turns 24 into 0.
    (24 - bottles % 24) % 24
}
`,
    checks: {
      tests: [
        {
          label: "Fills up the last crate",
          code: `assert missing(30) == 18
    assert missing(47) == 1`,
        },
        {
          label: "Works for less than one crate",
          code: `assert missing(1) == 23`,
        },
        {
          label: "Needs nothing if every crate is full",
          code: `assert missing(24) == 0
    assert missing(240) == 0`,
        },
        {
          label: "Needs nothing without bottles",
          code: `assert missing(0) == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "from-one-number-to-another",
    title: "From one number to another",
    steps: [
      {
        text: "Blood never mixes number types by itself. `boxes` is a `u8` and `each` is a `u64`, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let boxes: u8 = 3
    let each: u64 = 100
    std.sys.Stdio.write_out("\${boxes * each}\\n")?
}`,
        focus: [6],
        seconds: 9,
        fails: true,
      },
      {
        text: "`.to_u64()` gives you the same number as a `u64`. Every number type has this, and also `.to_u8()`, `.to_i64()`, `.to_f64()` and so on.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let boxes: u8 = 3
    let each: u64 = 100
    std.sys.Stdio.write_out("\${boxes.to_u64() * each}\\n")?
}`,
        focus: [6],
        seconds: 9,
      },
      {
        text: "Going to a smaller type is risky. 300 doesn't fit in a `u8`, but this doesn't stop. It starts again at 0 after 255, so you get 44.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let boxes: u8 = 3
    let each: u64 = 100
    let total = boxes.to_u64() * each
    std.sys.Stdio.write_out("\${total.to_u8()}\\n")?
}`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "From an `f64` to a whole number, everything after the decimal point is cut off. So this prints 2, not 3.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let grade: f64 = 2.9
    std.sys.Stdio.write_out("\${grade.to_u64()}\\n")?
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "Do you want the nearest whole number? Then use `.round()` first. This prints 3.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let grade: f64 = 2.9
    std.sys.Stdio.write_out("\${grade.round().to_u64()}\\n")?
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "Watch where you convert. Here, `total / 2` is calculated first, with whole numbers. The half is already gone, so you get 3.0.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total: u64 = 7
    let half = (total / 2).to_f64()
    std.sys.Stdio.write_out("$half\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "Convert before you divide, and the answer is 3.5.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let total: u64 = 7
    let half = total.to_f64() / 2.0
    std.sys.Stdio.write_out("$half\\n")?
}`,
        focus: [5],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "average-speed",
    title: "Average speed",
    assignment:
      "Fill in `speed`. It gets how many kilometers you cycled, and in how many minutes. It gives back your average speed in kilometers per hour, including what comes after the decimal point.\n\n45 kilometers in 40 minutes is 67.5 kilometers per hour.\n\n`minutes` is never 0.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${speed(45, 40)} km/h\\n")?
}

fn speed(kilometers: u64, minutes: u64) -> f64 {
    0.0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${speed(45, 40)} km/h\\n")?
}

fn speed(kilometers: u64, minutes: u64) -> f64 {
    kilometers.to_f64() * 60.0 / minutes.to_f64()
}
`,
    checks: {
      tests: [
        {
          label: "Works for a whole hour",
          code: `assert "\${speed(20, 60)}" == "20.0"`,
        },
        {
          label: "Works for more than an hour",
          code: `assert "\${speed(30, 120)}" == "15.0"`,
        },
        {
          label: "Keeps what comes after the decimal point",
          code: `assert "\${speed(45, 40)}" == "67.5"
    assert "\${speed(5, 16)}" == "18.75"`,
        },
        {
          label: "Works if you stand still",
          code: `assert "\${speed(0, 10)}" == "0.0"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "download-progress",
    title: "Download progress",
    assignment:
      "Fill in `percent`. It gets how many bytes of a file are done, and how many there are in total. It gives back a percentage from 0 to 100, as a `u8`. Round it down: 2 out of 3 is 66.\n\n- Files can be large. Both numbers are a `u32`, which goes up to 4,294,967,295, and the checks get close to that.\n- Use only whole numbers, no `f64`.\n- `total` is never 0, and `done` is never more than `total`.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${percent(2, 3)}%\\n")?
}

fn percent(done: u32, total: u32) -> u8 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${percent(2, 3)}%\\n")?
}

fn percent(done: u32, total: u32) -> u8 {
    // 100 times a large u32 doesn't fit in a u32.
    let hundredfold = done.to_u64() * 100
    (hundredfold / total.to_u64()).to_u8()
}
`,
    checks: {
      tests: [
        {
          label: "Works halfway",
          code: `assert percent(50, 100) == 50
    assert percent(1, 2) == 50`,
        },
        {
          label: "Rounds down",
          code: `assert percent(2, 3) == 66
    assert percent(999, 1000) == 99`,
        },
        {
          label: "Works at the start and the end",
          code: `assert percent(0, 7) == 0
    assert percent(7, 7) == 100`,
        },
        {
          label: "Works for large files",
          code: `assert percent(3000000000, 4000000000) == 75
    assert percent(4294967295, 4294967295) == 100`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "text",
    title: "Text",
    steps: [
      {
        text: "`.len()` gives you the length of a text. It's a function, so it needs parentheses. In JavaScript it doesn't.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "blood"
    std.sys.Stdio.write_out("\${word.len()}\\n")?
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "It counts bytes, not letters. A plain letter is one byte, but `é` takes two. So this prints 5, not 4.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "café"
    std.sys.Stdio.write_out("\${word.len()}\\n")?
}`,
        focus: [4, 5],
        seconds: 10,
      },
      {
        text: "With `[0..2]` you get a piece: from place 0 up to, but not including, place 2. This is called a slice. It prints `bl`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "blood"
    std.sys.Stdio.write_out("\${word[0..2]}\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "Leave out the start or the end, and the slice goes all the way. This prints `bl` and `ood`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "blood"
    std.sys.Stdio.write_out("\${word[..2]}\\n")?
    std.sys.Stdio.write_out("\${word[2..]}\\n")?
}`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "For the last two letters, calculate where to start: the length minus 2. A place that doesn't exist stops the program.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "blood"
    std.sys.Stdio.write_out("\${word[word.len() - 2..]}\\n")?
}`,
        focus: [5],
        seconds: 10,
      },
      {
        text: "You can't add texts with `+`, so this doesn't compile. In Blood, `+` is only for numbers.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "blood"
    let kind = word + " type"
    std.sys.Stdio.write_out("$kind\\n")?
}`,
        focus: [5],
        seconds: 9,
        fails: true,
      },
      {
        text: "Make a new text with interpolation instead. If you want a real dollar sign in a text, write two.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let word = "blood"
    let kind = "$word type"
    std.sys.Stdio.write_out("One $kind test: $$5\\n")?
}`,
        focus: [5, 6],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "turn-the-date",
    title: "Turn the date",
    assignment:
      "Fill in `european`. It gets a date like `2026-12-27`, and gives back the same date as `27/12/2026`.\n\nThe date always has this shape: four digits, two digits and two digits, with a dash in between.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${european("2026-12-27")}\\n")?
}

fn european(date: str) -> str {
    "" // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${european("2026-12-27")}\\n")?
}

fn european(date: str) -> str {
    "\${date[8..]}/\${date[5..7]}/\${date[..4]}"
}
`,
    checks: {
      tests: [
        {
          label: "Turns the date around",
          code: `assert european("2026-12-27") == "27/12/2026"`,
        },
        {
          label: "Keeps the zeros",
          code: `assert european("2001-02-03") == "03/02/2001"`,
        },
        {
          label: "Works for a year long ago",
          code: `assert european("0987-10-31") == "31/10/0987"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "hide-the-card",
    title: "Hide the card",
    assignment:
      "A shop shouldn't show your whole card number on the receipt. Fill in `hide`. It gives back four stars, a space, and the last four digits. So `1234567812345678` becomes `**** 5678`.\n\nNot every card number is equally long, but there are always at least four digits.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${hide("1234567812345678")}\\n")?
}

fn hide(card: str) -> str {
    "" // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${hide("1234567812345678")}\\n")?
}

fn hide(card: str) -> str {
    "**** \${card[card.len() - 4..]}"
}
`,
    checks: {
      tests: [
        {
          label: "Shows the last four digits",
          code: `assert hide("1234567812345678") == "**** 5678"`,
        },
        {
          label: "Works for a longer card number",
          code: `assert hide("6759000000000004321") == "**** 4321"`,
        },
        {
          label: "Works if there are only four digits",
          code: `assert hide("0042") == "**** 0042"`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "true-and-false",
    title: "True and false",
    steps: [
      {
        text: "A comparison gives you a `bool`: `true` or `false`. There's only `==`, and no `===`, because Blood never compares two different types.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let age: u64 = 20
    let adult = age >= 18
    std.sys.Stdio.write_out("$adult\\n")?
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "`&&` is and, `||` is or, and `!` is not. You know these from JavaScript, but here both sides have to be a `bool`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let age: u64 = 20
    let adult = age >= 18
    let ticket = false
    std.sys.Stdio.write_out("Come in: \${adult && ticket}\\n")?
    std.sys.Stdio.write_out("At least one: \${adult || ticket}\\n")?
    std.sys.Stdio.write_out("No ticket: \${!ticket}\\n")?
}`,
        focus: [6, 7, 8, 9],
        seconds: 10,
      },
      {
        text: "So a number is never true or false by itself. In JavaScript, 20 would count as true. Here, this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let age: u64 = 20
    let ticket = false
    std.sys.Stdio.write_out("\${age && ticket}\\n")?
}`,
        focus: [6],
        seconds: 9,
        fails: true,
      },
      {
        text: "You can compare texts with `==` too. Capitals matter, so this prints false.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let name = "Ada"
    std.sys.Stdio.write_out("\${name == "ada"}\\n")?
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "`.starts_with()`, `.ends_with()` and `.contains()` look for a piece of text. All three answers here are true.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let name = "Ada Lovelace"
    std.sys.Stdio.write_out("\${name.starts_with("Ada")}\\n")?
    std.sys.Stdio.write_out("\${name.ends_with("lace")}\\n")?
    std.sys.Stdio.write_out("\${name.contains(" ")}\\n")?
}`,
        focus: [5, 6, 7],
        seconds: 9,
      },
      {
        text: "`&&` stops as soon as the answer is known. `code` is too short for this slice, but the program never gets there.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let code = "AB"
    let good = code.len() >= 4 && code[2..4] == "42"
    std.sys.Stdio.write_out("$good\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "coupon-codes",
    title: "Coupon codes",
    assignment:
      "Fill in `is_coupon`. It says whether a text looks like a coupon code of our shop:\n\n- It starts with `B-`.\n- It's exactly 8 bytes long.\n- There are no spaces in it.\n- The last two characters are not the same as the two after `B-`. So `B-42XY42` is wrong, and `B-42XY43` is fine.\n\nThe text can be anything a customer types, even nothing at all. You only get plain letters, digits, dashes and spaces. No `if` needed: the answer can be one expression, over more than one line if you like. A line can start with `&&`.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${is_coupon("B-42XY43")}\\n")?
    std.sys.Stdio.write_out("\${is_coupon("B-42XY42")}\\n")?
}

fn is_coupon(text: str) -> bool {
    false // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${is_coupon("B-42XY43")}\\n")?
    std.sys.Stdio.write_out("\${is_coupon("B-42XY42")}\\n")?
}

fn is_coupon(text: str) -> bool {
    // The length comes first, so the slices always exist.
    text.len() == 8
        && text.starts_with("B-")
        && !text.contains(" ")
        && text[2..4] != text[6..]
}
`,
    checks: {
      tests: [
        {
          label: "Accepts a good code",
          code: `assert is_coupon("B-42XY43") == true
    assert is_coupon("B-ABCDEF") == true`,
        },
        {
          label: "Checks how it starts",
          code: `assert is_coupon("B-42XY43") == true
    assert is_coupon("A-42XY43") == false`,
        },
        {
          label: "Refuses a code that's too long",
          code: `assert is_coupon("B-42XY43") == true
    assert is_coupon("B-42XY433") == false`,
        },
        {
          label: "Refuses spaces",
          code: `assert is_coupon("B-42XY43") == true
    assert is_coupon("B-42 Y43") == false`,
        },
        {
          label: "Refuses the same two characters twice",
          code: `assert is_coupon("B-42XY43") == true
    assert is_coupon("B-42XY42") == false`,
        },
        {
          label: "Doesn't stop on a short text",
          code: `assert is_coupon("B-42XY43") == true
    assert is_coupon("") == false
    assert is_coupon("B-") == false`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "names-that-stay",
    title: "Names that stay",
    steps: [
      {
        text: "For a value that's always the same, there is `const`. It's outside `main`, in capitals, and it always has a type.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let price: u64 = 20
    std.sys.Stdio.write_out("\${price + SHIPPING}\\n")?
}

const SHIPPING: u64 = 5`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "A `const` can't change, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let price: u64 = 20
    SHIPPING = 0
    std.sys.Stdio.write_out("\${price + SHIPPING}\\n")?
}

const SHIPPING: u64 = 5`,
        focus: [5],
        seconds: 8,
        fails: true,
      },
      {
        text: "In Blood you can use `let` twice for the same name. The second `price` is a new variable that hides the first. This is called shadowing.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let price: u64 = 20
    let price = price + SHIPPING
    std.sys.Stdio.write_out("$price\\n")?
}

const SHIPPING: u64 = 5`,
        focus: [5],
        seconds: 10,
      },
      {
        text: "The new one can have another type. That's handy if you turn a value into something else, and don't need the old one anymore.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let price: u64 = 20
    let price = price + SHIPPING
    let price = "$$$price"
    std.sys.Stdio.write_out("$price\\n")?
}

const SHIPPING: u64 = 5`,
        focus: [6],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "price-tag",
    title: "Price tag",
    assignment:
      "Fill in `price_tag`. It gets a price in cents, and gives back a text with a dollar sign, and always two digits for the cents. So 1250 becomes `$12.50`.\n\nWatch out for 1205. That's `$12.05`, not `$12.5`. There is no `if` needed: put a `0` in front of the cents, and think about which part of that text you want to keep.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${price_tag(1250)}\\n")?
    std.sys.Stdio.write_out("\${price_tag(1205)}\\n")?
}

fn price_tag(cents: u64) -> str {
    "" // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${price_tag(1250)}\\n")?
    std.sys.Stdio.write_out("\${price_tag(1205)}\\n")?
}

fn price_tag(cents: u64) -> str {
    let dollars = cents / 100
    // "050" or "05": the last two are always right.
    let rest = "0\${cents % 100}"
    "$$$dollars.\${rest[rest.len() - 2..]}"
}
`,
    checks: {
      tests: [
        {
          label: "Shows dollars and cents",
          code: `assert price_tag(1250) == "$$12.50"
    assert price_tag(9999) == "$$99.99"`,
        },
        {
          label: "Always shows two digits for the cents",
          code: `assert price_tag(1205) == "$$12.05"
    assert price_tag(300) == "$$3.00"`,
        },
        {
          label: "Works below one dollar",
          code: `assert price_tag(75) == "$$0.75"
    assert price_tag(5) == "$$0.05"`,
        },
        {
          label: "Works for free things",
          code: `assert price_tag(0) == "$$0.00"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "luggage-label",
    title: "Luggage label",
    assignment:
      'The last one, and you need almost everything from this topic. Fill in `label`, for the bags of one passenger. With `label("Amsterdam", "Brussels", 12340, 2)` it gives back this text:\n\n```\nAms-Bru\n2 x 12.3 kg\nTotal: 24.7 kg\nHeavy: true\n```\n\n- The first line has the first three letters of both cities. They always have at least three, all plain letters.\n- All bags weigh the same. `grams` is the weight of one.\n- Weights are in kilos, with one digit after the decimal point, **rounded to the nearest one**. 12,340 grams is 12.3 kilos, and 12,350 grams is 12.4.\n- Round the total from the grams, not from the rounded weight of one bag. That\'s why it says 24.7 here, and not 24.6.\n- `Heavy` is `true` if the total is more than 23 kilos. Exactly 23,000 grams is still fine.\n- There\'s no new line after the last one.\n\nLook at the types of the parameters: 10 bags of 12 kilos have to work too. And printing an `f64` shows all its digits, so 12.34 doesn\'t become 12.3 by itself.',
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${label("Amsterdam", "Brussels", 12340, 2)}\\n")?
}

fn label(from: str, to: str, grams: u16, bags: u16) -> str {
    "" // Replace this.
}
`,
    solution: `namespace lab

const LIMIT: u64 = 23000

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${label("Amsterdam", "Brussels", 12340, 2)}\\n")?
}

fn label(from: str, to: str, grams: u16, bags: u16) -> str {
    let one = grams.to_u64()
    let total = one * bags.to_u64()
    let heavy = total > LIMIT

    // Adding half of 100 first makes the division round.
    let one = (one + 50) / 100
    let total = (total + 50) / 100

    let route = "\${from[..3]}-\${to[..3]}"
    let each = "$bags x \${one / 10}.\${one % 10} kg"
    let sum = "Total: \${total / 10}.\${total % 10} kg"
    "$route\\n$each\\n$sum\\nHeavy: $heavy"
}
`,
    checks: {
      tests: [
        {
          label: "Makes the label from the example",
          code: `let text = label("Amsterdam", "Brussels", 12340, 2)
    assert text == "Ams-Bru\\n2 x 12.3 kg\\nTotal: 24.7 kg\\nHeavy: true"`,
        },
        {
          label: "Rounds both weights to the nearest one",
          code: `let text = label("Oslo", "Rome", 12350, 1)
    assert text == "Osl-Rom\\n1 x 12.4 kg\\nTotal: 12.4 kg\\nHeavy: false"
    let text = label("Oslo", "Rome", 1960, 3)
    assert text == "Osl-Rom\\n3 x 2.0 kg\\nTotal: 5.9 kg\\nHeavy: false"`,
        },
        {
          label: "Works for a very light bag",
          code: `let text = label("Paris", "Lyon", 40, 1)
    assert text == "Par-Lyo\\n1 x 0.0 kg\\nTotal: 0.0 kg\\nHeavy: false"`,
        },
        {
          label: "Is only heavy above 23 kilos",
          code: `assert label("Paris", "Lyon", 11500, 2).ends_with("Heavy: false") == true
    assert label("Paris", "Lyon", 23001, 1).ends_with("Heavy: true") == true`,
        },
        {
          label: "Works for a lot of bags",
          code: `let text = label("Paris", "Lyon", 12000, 10)
    assert text == "Par-Lyo\\n10 x 12.0 kg\\nTotal: 120.0 kg\\nHeavy: true"`,
        },
      ],
    },
  },
]
