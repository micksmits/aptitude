import type { Item } from "@/lib/roadmaps/types"

export const closures: Item[] = [
  {
    kind: "lesson",
    slug: "behavior-as-an-argument",
    title: "Behavior as an argument",
    steps: [
      {
        text: "Most parameters are values. `change` also takes a function. The type `u64 -> u64` says: it gets a number, and gives one back.",
        code: `namespace lab

fn change(price: u64, how: u64 -> u64) -> u64 {
    how(price)
}

fn half(price: u64) -> u64 {
    price / 2
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${change(80, half)}\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 9,
      },
      {
        text: "You pass a function by its name, without parentheses. `change` decides when to call it. This prints 40.",
        code: `namespace lab

fn change(price: u64, how: u64 -> u64) -> u64 {
    how(price)
}

fn half(price: u64) -> u64 {
    price / 2
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${change(80, half)}\\n")?
}`,
        focus: [12],
        seconds: 8,
      },
      {
        text: "For something this small, you don't need a name. This is a closure: a function you write right where you need it. In JavaScript, it would be `p => p / 2`.",
        code: `namespace lab

fn change(price: u64, how: u64 -> u64) -> u64 {
    how(price)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${change(80, { p => p / 2 })}\\n")?
}`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "In Blood, the braces go around the whole closure, so also around its parameters. Without them, this doesn't compile.",
        code: `namespace lab

fn change(price: u64, how: u64 -> u64) -> u64 {
    how(price)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${change(80, p => p / 2)}\\n")?
}`,
        focus: [8],
        seconds: 10,
        fails: true,
      },
      {
        text: "If the closure is the last argument, it can go behind the parentheses. You will see this a lot. It's the same call as before.",
        code: `namespace lab

fn change(price: u64, how: u64 -> u64) -> u64 {
    how(price)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let price = change(80) { p => p / 2 }
    std.sys.Stdio.write_out("$price\\n")?
}`,
        focus: [8],
        seconds: 9,
      },
      {
        text: "A closure can use the variables around it. That's called capturing. `half` could never do this, because a normal function only sees its own parameters.",
        code: `namespace lab

fn change(price: u64, how: u64 -> u64) -> u64 {
    how(price)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coupon: u64 = 15
    let price = change(80) { p => p - coupon }
    std.sys.Stdio.write_out("$price\\n")?
}`,
        focus: [8, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-coupon",
    title: "The coupon",
    assignment: `\`with_coupon\` should take the coupon off the price, with the help of \`change\`. The closure is written the way you would do it in JavaScript, so it doesn't compile.

There's also a mistake in what it calculates. A coupon can be worth more than the price. Then the customer pays 0, and never less. \`if\` is an expression, so you can use it inside a closure.

- \`with_coupon(80, 15)\` is 65.
- \`with_coupon(10, 15)\` is 0.`,
    starter: `namespace lab

fn change(price: u64, how: u64 -> u64) -> u64 {
    how(price)
}

fn with_coupon(price: u64, coupon: u64) -> u64 {
    change(price, p => p - coupon)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${with_coupon(80, 15)}\\n")?
    std.sys.Stdio.write_out("\${with_coupon(10, 15)}\\n")?
}
`,
    solution: `namespace lab

fn change(price: u64, how: u64 -> u64) -> u64 {
    how(price)
}

fn with_coupon(price: u64, coupon: u64) -> u64 {
    change(price) { p => if p > coupon { p - coupon } else { 0 } }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${with_coupon(80, 15)}\\n")?
    std.sys.Stdio.write_out("\${with_coupon(10, 15)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Takes the coupon off the price",
          code: `assert with_coupon(80, 15) == 65
    assert with_coupon(80, 0) == 80`,
        },
        {
          label: "Gives 0 if the coupon is worth more",
          code: `assert with_coupon(10, 15) == 0
    assert with_coupon(0, 5) == 0`,
        },
        {
          label: "Gives 0 if the coupon is worth exactly the price",
          code: `assert with_coupon(15, 15) == 0`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "shipping-costs",
    title: "Shipping costs",
    assignment: `Every country has its own rule for shipping costs, so \`order_total\` gets that rule as a function. Fill it in.

- Add up all the prices.
- Call \`shipping\` **once**, with that sum. It gives you the shipping costs.
- Return the sum and the shipping costs together.

With prices 30 and 25, and a rule that always says 5, the answer is 60. An empty order has a sum of 0, and still goes through the rule.`,
    starter: `namespace lab

fn order_total(prices: Vec<u64>, shipping: u64 -> u64) -> u64 {
    0
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let free_from: u64 = 50
    let total = order_total([30, 25]) { sum =>
        if sum >= free_from { 0 } else { 7 }
    }
    std.sys.Stdio.write_out("Total: $total\\n")?
}
`,
    solution: `namespace lab

fn order_total(prices: Vec<u64>, shipping: u64 -> u64) -> u64 {
    let sum: u64 = 0
    for price in prices {
        sum += price
    }
    sum + shipping(sum)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let free_from: u64 = 50
    let total = order_total([30, 25]) { sum =>
        if sum >= free_from { 0 } else { 7 }
    }
    std.sys.Stdio.write_out("Total: $total\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Adds the shipping costs",
          code: `assert order_total([30, 25], { _ => 5 }) == 60`,
        },
        {
          label: "Gives the rule the sum of all prices",
          code: `assert order_total([30, 25], { sum => if sum >= 50 { 0 } else { 7 } }) == 55
    assert order_total([20, 25], { sum => if sum >= 50 { 0 } else { 7 } }) == 52`,
        },
        {
          label: "Works with a rule that calculates",
          code: `assert order_total([10, 20, 70], { sum => sum / 10 }) == 110`,
        },
        {
          label: "Calls the rule only once",
          code: `let calls: u64 = 0
    let total = order_total([1, 2, 3]) { _ =>
        calls += 1
        4
    }
    assert total == 10
    assert calls == 1`,
        },
        {
          label: "Uses the rule for an empty order too",
          code: `assert order_total([], { sum => sum + 3 }) == 3`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "asking-a-list",
    title: "Asking a list",
    steps: [
      {
        text: "`filter`, `map` and friends work like in JavaScript, but directly on a `Vec`. `filter` keeps the items for which your closure says `true`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [31, 12, 45, 8]
    let adults = ages.filter { age => age >= 18 }
    std.sys.Stdio.write_out("\${adults.len()} adults\\n")?
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "`map` makes a new list, with whatever your closure returns for each item. Here, numbers go in and texts come out.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [31, 12, 45, 8]
    let adults = ages.filter { age => age >= 18 }
    let texts = adults.map { age => "$age years" }
    std.sys.Stdio.write_out("\${std.text.join(texts, ", ")}\\n")?
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "`fold` is what JavaScript calls `reduce`. It starts with the 0, and your closure adds one item at a time. What it returns goes into the next round.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [31, 12, 45, 8]
    let sum = ages.fold(0) { total, age => total + age }
    std.sys.Stdio.write_out("$sum years together\\n")?
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "`any` and `count` also take a question. `any` stops at the first yes. `count` tells you how many there are.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let ages: Vec<u64> = [31, 12, 45, 8]
    let kids = ages.any { age => age < 18 }
    let count = ages.count { age => age < 18 }
    std.sys.Stdio.write_out("$kids, $count of them\\n")?
}`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "The closure only borrows each item. So you can't move a name out of a guest, and this doesn't compile. The list still needs it.",
        code: `namespace lab

struct Guest { name: str, age: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let guests: Vec<Guest> = [Guest { name: "Ada", age: 36 }]
    let names = guests.map { guest => guest.name }
    std.sys.Stdio.write_out("\${names[0]}\\n")?
}`,
        focus: [7],
        seconds: 11,
        fails: true,
      },
      {
        text: "With `clone`, the new list gets a copy of its own. The guests stay as they were.",
        code: `namespace lab

struct Guest { name: str, age: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let guests: Vec<Guest> = [Guest { name: "Ada", age: 36 }]
    let names = guests.map { guest => guest.name.clone() }
    std.sys.Stdio.write_out("\${names[0]}\\n")?
}`,
        focus: [7],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "what-can-we-eat",
    title: "What can we eat",
    assignment: `Fill in \`choices\`. It gives the names of all dishes that fit the budget, in the order of the menu.

- A dish that costs exactly the budget fits.
- If \`vegetarian\` is true, only vegetarian dishes count. If it's false, everything does.

Can you do it without a loop?`,
    starter: `namespace lab

struct Dish { name: str, price: u64, meat: bool }

fn choices(menu: Vec<Dish>, budget: u64, vegetarian: bool) -> Vec<str> {
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let menu: Vec<Dish> = [
        Dish { name: "Soup", price: 6, meat: false },
        Dish { name: "Burger", price: 12, meat: true },
        Dish { name: "Risotto", price: 14, meat: false },
    ]
    let names = choices(menu, 12, false)
    std.sys.Stdio.write_out("You can have: \${std.text.join(names, ", ")}\\n")?
}
`,
    solution: `namespace lab

struct Dish { name: str, price: u64, meat: bool }

fn choices(menu: Vec<Dish>, budget: u64, vegetarian: bool) -> Vec<str> {
    let fits = menu.filter { dish =>
        dish.price <= budget && !(vegetarian && dish.meat)
    }
    fits.map { dish => dish.name.clone() }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let menu: Vec<Dish> = [
        Dish { name: "Soup", price: 6, meat: false },
        Dish { name: "Burger", price: 12, meat: true },
        Dish { name: "Risotto", price: 14, meat: false },
    ]
    let names = choices(menu, 12, false)
    std.sys.Stdio.write_out("You can have: \${std.text.join(names, ", ")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Keeps the order of the menu",
          code: `let menu: Vec<Dish> = [
        Dish { name: "Soup", price: 6, meat: false },
        Dish { name: "Burger", price: 12, meat: true },
        Dish { name: "Risotto", price: 14, meat: false },
    ]
    assert std.text.join(choices(menu, 20, false), ", ") == "Soup, Burger, Risotto"`,
        },
        {
          label: "Includes a dish that costs exactly the budget",
          code: `let menu: Vec<Dish> = [
        Dish { name: "Soup", price: 6, meat: false },
        Dish { name: "Burger", price: 12, meat: true },
        Dish { name: "Risotto", price: 14, meat: false },
    ]
    assert std.text.join(choices(menu, 12, false), ", ") == "Soup, Burger"`,
        },
        {
          label: "Leaves out the meat for vegetarians",
          code: `let menu: Vec<Dish> = [
        Dish { name: "Ribs", price: 9, meat: true },
        Dish { name: "Salad", price: 9, meat: false },
        Dish { name: "Risotto", price: 14, meat: false },
    ]
    assert std.text.join(choices(menu, 10, true), ", ") == "Salad"`,
        },
        {
          label: "Gives an empty list if nothing fits",
          code: `let menu: Vec<Dish> = [Dish { name: "Soup", price: 6, meat: false }]
    assert choices(menu, 5, false).is_empty()`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "closures-that-change-things",
    title: "Closures that change things",
    steps: [
      {
        text: "This function does something a number of times. `() -> ()` is the type of a closure that gets nothing and returns nothing.",
        code: `namespace lab

fn repeat(times: u64, action: () -> ()) {
    for _ in 0..times { action() }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let water: u64 = 0
    std.sys.Stdio.write_out("$water liters\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 9,
      },
      {
        text: "Without parameters, there's nothing to put before an arrow. So behind the parentheses, you only write the braces.",
        code: `namespace lab

fn repeat(times: u64, action: () -> ()) {
    for _ in 0..times { action() }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let water: u64 = 0
    repeat(3) { water += 5 }
    std.sys.Stdio.write_out("$water liters\\n")?
}`,
        focus: [9],
        seconds: 10,
      },
      {
        text: "The closure changes `water` itself, not a copy. After three times, this prints 15. While `repeat` runs, the closure borrows `water` to change it.",
        code: `namespace lab

fn repeat(times: u64, action: () -> ()) {
    for _ in 0..times { action() }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let water: u64 = 0
    repeat(3) { water += 5 }
    std.sys.Stdio.write_out("$water liters\\n")?
}`,
        focus: [8, 9, 10],
        seconds: 10,
      },
      {
        text: "Give the closure something to work with, and it can do more. Now it gets the number of the round, and it needs a name and an arrow for that.",
        code: `namespace lab

fn repeat(times: u64, action: u64 -> ()) {
    for round in 1..=times { action(round) }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let water: u64 = 0
    repeat(3) { round => water += round }
    std.sys.Stdio.write_out("$water liters\\n")?
}`,
        focus: [4, 9],
        seconds: 11,
      },
      {
        text: "A closure can have more lines. If it returns something, that's its last line, like in a function. This prints 9.",
        code: `namespace lab

fn repeat(times: u64, action: u64 -> ()) {
    for round in 1..=times { action(round) }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let water: u64 = 0
    repeat(3) { round =>
        let liters = round * 2
        water += if liters > 5 { 3 } else { liters }
    }
    std.sys.Stdio.write_out("$water liters\\n")?
}`,
        focus: [9, 10, 11, 12],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "every-few-days",
    title: "Every few days",
    assignment: `A plant needs water every few days. Write \`every\`, which calls \`action\` for the days on which that happens.

\`every(10, 3, action)\` looks at days 1 to 10, and calls \`action\` with 3, then 6, then 9. The last day counts too, so \`every(9, 3, action)\` calls the same three.

\`step\` is always at least 1. If it's larger than the number of days, nothing happens.`,
    starter: `namespace lab

fn every(days: u64, step: u64, action: u64 -> ()) {
    action(0)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let plan: Vec<str> = []
    every(10, 3) { day => plan.push("day $day") }
    std.sys.Stdio.write_out("Water on: \${std.text.join(plan, ", ")}\\n")?
}
`,
    solution: `namespace lab

fn every(days: u64, step: u64, action: u64 -> ()) {
    for day in 1..=days {
        if day % step == 0 { action(day) }
    }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let plan: Vec<str> = []
    every(10, 3) { day => plan.push("day $day") }
    std.sys.Stdio.write_out("Water on: \${std.text.join(plan, ", ")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Calls the closure for every third day",
          code: `let days: Vec<u64> = []
    every(10, 3) { day => days.push(day) }
    assert days == [3, 6, 9]`,
        },
        {
          label: "Counts the last day too",
          code: `let days: Vec<u64> = []
    every(9, 3) { day => days.push(day) }
    assert days == [3, 6, 9]`,
        },
        {
          label: "Works for every day",
          code: `let days: Vec<u64> = []
    every(4, 1) { day => days.push(day) }
    assert days == [1, 2, 3, 4]`,
        },
        {
          label: "Does nothing if the step is too large",
          code: `let calls: u64 = 0
    every(5, 6) { _ => calls += 1 }
    every(0, 1) { _ => calls += 1 }
    assert calls == 0`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-lowest-point",
    title: "The lowest point",
    assignment: `Your bank account starts with an amount, and then money comes in and goes out. Fill in \`lowest\`. It says how low the account got at any moment.

With a start of 50 and the changes -30, 20 and -60, the account goes to 20, 40 and -20. So the answer is -20.

- The start counts too. If you only receive money, that was the lowest point.
- An \`i64\` is a whole number that can be negative.

Give the list a closure, and remember between the items what you need. \`std.num.min(a, b)\` gives the smallest of two numbers.`,
    starter: `namespace lab

fn lowest(start: i64, changes: Vec<i64>) -> i64 {
    start
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Lowest: \${lowest(50, [-30, 20, -60])}\\n")?
}
`,
    solution: `namespace lab

fn lowest(start: i64, changes: Vec<i64>) -> i64 {
    let now = start
    let low = start
    changes.for_each { change =>
        now += change
        low = std.num.min(low, now)
    }
    low
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Lowest: \${lowest(50, [-30, 20, -60])}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Finds the lowest point at the end",
          code: `assert lowest(50, [-30, 20, -60]) == -20`,
        },
        {
          label: "Finds the lowest point in the middle",
          code: `assert lowest(100, [-90, 50, -20, 500]) == 10`,
        },
        { label: "Counts the start", code: `assert lowest(5, [10, 10]) == 5` },
        { label: "Works without changes", code: `assert lowest(-8, []) == -8` },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "sorting-your-way",
    title: "Sorting your way",
    steps: [
      {
        text: "`sort` puts numbers from low to high, in the list itself. In JavaScript, 10 would come before 9, because it sorts them as texts. Here it doesn't.",
        code: `namespace lab

struct Runner { name: str, seconds: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let times: Vec<u64> = [10, 9, 12]
    times.sort()
    std.sys.Stdio.write_out("\${times[0]} is the fastest\\n")?
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "Blood doesn't know how to order runners, so you tell it with `sort_by`. Your closure gets two of them, and `cmp` says which one goes first.",
        code: `namespace lab

struct Runner { name: str, seconds: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let runners: Vec<Runner> = [
        Runner { name: "Linus", seconds: 71 },
        Runner { name: "Ada", seconds: 64 },
    ]
    runners.sort_by { a, b => a.seconds.cmp(b.seconds) }
    std.sys.Stdio.write_out("\${runners[0].name} wins\\n")?
}`,
        focus: [10],
        seconds: 11,
      },
      {
        text: "Trade `a` and `b`, and the order turns around. Now the slowest runner is first, so this prints Linus.",
        code: `namespace lab

struct Runner { name: str, seconds: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let runners: Vec<Runner> = [
        Runner { name: "Linus", seconds: 71 },
        Runner { name: "Ada", seconds: 64 },
    ]
    runners.sort_by { a, b => b.seconds.cmp(a.seconds) }
    std.sys.Stdio.write_out("\${runners[0].name} is last\\n")?
}`,
        focus: [10],
        seconds: 10,
      },
      {
        text: "JavaScript uses a negative number, 0 or a positive number for this. `cmp` returns an enum called `Ordering`: `.Less`, `.Equal` or `.Greater`.",
        code: `namespace lab

struct Runner { name: str, seconds: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let runners: Vec<Runner> = [
        Runner { name: "Linus", seconds: 64 },
        Runner { name: "Ada", seconds: 64 },
    ]
    runners.sort_by { a, b => a.seconds.cmp(b.seconds) }
    std.sys.Stdio.write_out("\${runners[0].name} comes first\\n")?
}`,
        focus: [10],
        seconds: 11,
      },
      {
        text: "Because it's an enum, you can use `match`. If the times are equal, the names decide. In all other cases, you keep the order you had. Now Ada is first.",
        code: `namespace lab

struct Runner { name: str, seconds: u64 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let runners: Vec<Runner> = [
        Runner { name: "Linus", seconds: 64 },
        Runner { name: "Ada", seconds: 64 },
    ]
    runners.sort_by { a, b =>
        match a.seconds.cmp(b.seconds) {
            .Equal => a.name.cmp(b.name),
            order => order,
        }
    }
    std.sys.Stdio.write_out("\${runners[0].name} comes first\\n")?
}`,
        focus: [10, 11, 12, 13, 14, 15],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-ranking",
    title: "The ranking",
    assignment: `Fill in \`ranking\`. It returns the names of all teams, with the best one first.

- The team with the most points is first.
- With equal points, the team with the best goal difference goes first. That's \`scored\` minus \`against\`, and it can be negative.
- Is that equal too? Then the name decides, from A to Z.

\`teams\` is only borrowed, so sort a \`clone\`. \`x.to_i64()\` turns a \`u64\` into a number that can be negative.`,
    starter: `namespace lab

struct Team { name: str, points: u64, scored: u64, against: u64 }

fn ranking(teams: Vec<Team>) -> Vec<str> {
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let teams: Vec<Team> = [
        Team { name: "Reds", points: 4, scored: 3, against: 5 },
        Team { name: "Blues", points: 7, scored: 6, against: 2 },
        Team { name: "Greens", points: 4, scored: 2, against: 2 },
    ]
    std.sys.Stdio.write_out("\${std.text.join(ranking(teams), "\\n")}\\n")?
}
`,
    solution: `namespace lab

struct Team { name: str, points: u64, scored: u64, against: u64 }

fn difference(team: Team) -> i64 {
    team.scored.to_i64() - team.against.to_i64()
}

fn ranking(teams: Vec<Team>) -> Vec<str> {
    let sorted = teams.clone()
    sorted.sort_by { a, b =>
        match b.points.cmp(a.points) {
            .Equal => match difference(b).cmp(difference(a)) {
                .Equal => a.name.cmp(b.name),
                order => order,
            },
            order => order,
        }
    }
    sorted.map { team => team.name.clone() }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let teams: Vec<Team> = [
        Team { name: "Reds", points: 4, scored: 3, against: 5 },
        Team { name: "Blues", points: 7, scored: 6, against: 2 },
        Team { name: "Greens", points: 4, scored: 2, against: 2 },
    ]
    std.sys.Stdio.write_out("\${std.text.join(ranking(teams), "\\n")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Puts the most points first",
          code: `let teams: Vec<Team> = [
        Team { name: "A", points: 3, scored: 9, against: 0 },
        Team { name: "B", points: 10, scored: 1, against: 1 },
        Team { name: "C", points: 5, scored: 1, against: 1 },
    ]
    assert std.text.join(ranking(teams), " ") == "B C A"`,
        },
        {
          label: "Looks at the goal difference if points are equal",
          code: `let teams: Vec<Team> = [
        Team { name: "A", points: 4, scored: 3, against: 5 },
        Team { name: "B", points: 4, scored: 2, against: 3 },
        Team { name: "C", points: 4, scored: 1, against: 0 },
    ]
    assert std.text.join(ranking(teams), " ") == "C B A"`,
        },
        {
          label: "Looks at the name if everything else is equal",
          code: `let teams: Vec<Team> = [
        Team { name: "Lions", points: 4, scored: 5, against: 4 },
        Team { name: "Bears", points: 4, scored: 2, against: 1 },
        Team { name: "Foxes", points: 4, scored: 1, against: 0 },
    ]
    assert std.text.join(ranking(teams), " ") == "Bears Foxes Lions"`,
        },
        { label: "Works without teams", code: `assert ranking([]).is_empty()` },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "closures-for-any-type",
    title: "Closures for any type",
    steps: [
      {
        text: "Closures and generics go well together. `twice` does something two times, and with `<T>` it doesn't matter with what.",
        code: `namespace lab

fn twice<T>(value: T, step: T -> T) -> T {
    step(step(value))
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let number: u64 = twice(5) { n => n * 3 }
    std.sys.Stdio.write_out("$number\\n")?
}`,
        focus: [3, 4, 5],
        seconds: 10,
      },
      {
        text: "Here, `T` is a text. The same function works, and Blood finds out the types by itself.",
        code: `namespace lab

fn twice<T>(value: T, step: T -> T) -> T {
    step(step(value))
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let number: u64 = twice(5) { n => n * 3 }
    let text = twice("hey") { t => "$t!" }
    std.sys.Stdio.write_out("$number $text\\n")?
}`,
        focus: [9],
        seconds: 8,
      },
      {
        text: "In the guide and the standard library, you may see `from { step }` behind such a type. It says that the result can borrow something from the closure. Here, it changes nothing.",
        code: `namespace lab

fn twice<T>(value: T, step: T -> T from { step }) -> T {
    step(step(value))
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let number: u64 = twice(5) { n => n * 3 }
    let text = twice("hey") { t => "$t!" }
    std.sys.Stdio.write_out("$number $text\\n")?
}`,
        focus: [3],
        seconds: 12,
      },
      {
        text: "The type that goes in and the one that comes out can differ. This is your own `map`: `T` goes in, `U` comes out.",
        code: `namespace lab

fn change_all<T, U>(items: Vec<T>, how: T -> U) -> Vec<U> {
    let result: Vec<U> = []
    for item in items {
        result.push(how(item))
    }
    result
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sizes: Vec<u64> = [38, 42]
    let labels = change_all(sizes) { size => "size $size" }
    std.sys.Stdio.write_out("\${std.text.join(labels, ", ")}\\n")?
}`,
        focus: [3, 4, 5, 6, 7, 8, 9],
        seconds: 11,
      },
      {
        text: "Two parameters go between parentheses: `(T, T) -> bool`. This checks if every neighbor fits with the next one.",
        code: `namespace lab

fn all_pairs<T>(items: Vec<T>, fits: (T, T) -> bool) -> bool {
    for i in 1..items.len() {
        if !fits(items[i - 1], items[i]) {
            return false
        }
    }
    true
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let sizes: Vec<u64> = [38, 42, 40]
    let rising = all_pairs(sizes) { a, b => a < b }
    std.sys.Stdio.write_out("rising: $rising\\n")?
}`,
        focus: [3, 4, 5, 6, 7, 8, 9, 10],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-winner",
    title: "The winner",
    assignment: `Write \`winner\`. It works for a list of anything, because the closure \`beats\` knows the rules: \`beats(a, b)\` says if \`a\` beats \`b\`.

- Start with the first item. Every next one challenges the best so far, and takes its place if it wins.
- If neither beats the other, the one who was there first stays.
- For an empty list, return \`.None\`.

\`T: std.Clone\` means that you can \`clone\` an item, so you can return one of your own.`,
    starter: `namespace lab

fn winner<T: std.Clone>(items: Vec<T>, beats: (T, T) -> bool) -> Option<T> {
    .None
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["tea", "coffee", "juice"]
    let longest = winner(words) { a, b => a.len() > b.len() }
    std.sys.Stdio.write_out("\${longest ?? "nobody"}\\n")?
}
`,
    solution: `namespace lab

fn winner<T: std.Clone>(items: Vec<T>, beats: (T, T) -> bool) -> Option<T> {
    if items.is_empty() { return .None }
    let best: u64 = 0
    for i in 1..items.len() {
        if beats(items[i], items[best]) { best = i }
    }
    .Some(items[best].clone())
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let words: Vec<str> = ["tea", "coffee", "juice"]
    let longest = winner(words) { a, b => a.len() > b.len() }
    std.sys.Stdio.write_out("\${longest ?? "nobody"}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Finds the highest number",
          code: `let numbers: Vec<u64> = [4, 9, 2]
    assert (winner(numbers) { a, b => a > b } ?? 0) == 9`,
        },
        {
          label: "Follows other rules too",
          code: `let words: Vec<str> = ["tea", "coffee", "juice"]
    assert (winner(words) { a, b => a.len() > b.len() } ?? "") == "coffee"
    assert (winner(words) { a, b => a.len() < b.len() } ?? "") == "tea"`,
        },
        {
          label: "Keeps the first if neither beats the other",
          code: `let words: Vec<str> = ["kiwi", "plum", "pear"]
    assert (winner(words) { a, b => a.len() > b.len() } ?? "") == "kiwi"`,
        },
        {
          label: "Gives None for an empty list",
          code: `let numbers: Vec<u64> = []
    assert winner(numbers) { a, b => a > b } is .None`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "keeping-a-closure",
    title: "Keeping a closure",
    steps: [
      {
        text: "In JavaScript, you can put any function in a variable. Here, that depends on what it captures. This closure uses `coupon`, so you can't keep it. It doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coupon: u64 = 15
    let cheaper: fn(u64) -> u64 = { p => p - coupon }
    std.sys.Stdio.write_out("\${cheaper(80)}\\n")?
}`,
        focus: [5],
        seconds: 11,
        fails: true,
      },
      {
        text: "Why not? A kept closure could be called much later, when `coupon` is already gone. JavaScript solves that with a garbage collector. Blood only lets you pass it straight to a call.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coupon: u64 = 15
    let cheaper: fn(u64) -> u64 = { p => p - coupon }
    std.sys.Stdio.write_out("\${cheaper(80)}\\n")?
}`,
        focus: [5],
        seconds: 11,
        fails: true,
      },
      {
        text: "Without captures, there's no problem. The type for something you can keep starts with `fn`. This prints 65.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let cheaper: fn(u64) -> u64 = { p => p - 15 }
    std.sys.Stdio.write_out("\${cheaper(80)}\\n")?
}`,
        focus: [4],
        seconds: 10,
      },
      {
        text: "You can also put them in a list or a struct, next to normal functions. All of them take a `u64` and return one.",
        code: `namespace lab

fn half(price: u64) -> u64 { price / 2 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<fn(u64) -> u64> = [
        { p => p - 15 },
        half,
    ]
    std.sys.Stdio.write_out("\${steps.len()} steps\\n")?
}`,
        focus: [6, 7, 8, 9],
        seconds: 10,
      },
      {
        text: "Then you can go through them, and give the result of each one to the next. 80 becomes 65, and then 32.",
        code: `namespace lab

fn half(price: u64) -> u64 { price / 2 }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<fn(u64) -> u64> = [
        { p => p - 15 },
        half,
    ]
    let price: u64 = 80
    for step in steps {
        price = step(price)
    }
    std.sys.Stdio.write_out("$price\\n")?
}`,
        focus: [10, 11, 12, 13],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "show-your-steps",
    title: "Show your steps",
    assignment: `A calculation is a list of steps, and each step has a name and a function. Fill in \`explain\`. It does all the steps in order, and gives back a line for each one, with the result so far.

If you start with 5, and the steps are \`double\` and \`add one\`, you get:

\`\`\`
double: 10
add one: 11
\`\`\`

There's no line for the start itself. Without steps, the list is empty.

To call a function that's in a field, first put it in a variable: \`let run = step.run\`.`,
    starter: `namespace lab

struct Step { name: str, run: fn(u64) -> u64 }

fn explain(start: u64, steps: Vec<Step>) -> Vec<str> {
    []
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<Step> = [
        Step { name: "double", run: { n => n * 2 } },
        Step { name: "add one", run: { n => n + 1 } },
    ]
    std.sys.Stdio.write_out("\${std.text.join(explain(5, steps), "\\n")}\\n")?
}
`,
    solution: `namespace lab

struct Step { name: str, run: fn(u64) -> u64 }

fn explain(start: u64, steps: Vec<Step>) -> Vec<str> {
    let now = start
    let lines: Vec<str> = []
    for step in steps {
        let run = step.run
        now = run(now)
        lines.push("\${step.name}: $now")
    }
    lines
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let steps: Vec<Step> = [
        Step { name: "double", run: { n => n * 2 } },
        Step { name: "add one", run: { n => n + 1 } },
    ]
    std.sys.Stdio.write_out("\${std.text.join(explain(5, steps), "\\n")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Shows the result of every step",
          code: `let steps: Vec<Step> = [
        Step { name: "double", run: { n => n * 2 } },
        Step { name: "add one", run: { n => n + 1 } },
    ]
    assert std.text.join(explain(5, steps), ", ") == "double: 10, add one: 11"`,
        },
        {
          label: "Does the steps in the right order",
          code: `let steps: Vec<Step> = [
        Step { name: "add one", run: { n => n + 1 } },
        Step { name: "double", run: { n => n * 2 } },
        Step { name: "clear", run: { _ => 0 } },
    ]
    assert std.text.join(explain(5, steps), ", ") == "add one: 6, double: 12, clear: 0"`,
        },
        {
          label: "Gives no lines without steps",
          code: `assert explain(5, []).is_empty()`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "closures-that-can-fail",
    title: "Closures that can fail",
    steps: [
      {
        text: "Many closures do something that can fail, like printing. But the type `str -> ()` promises that this one never does. So this doesn't compile.",
        code: `namespace lab

fn each(items: Vec<str>, action: str -> ()) {
    for item in items { action(item) }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Linus"]
    each(names) { name => std.sys.Stdio.write_out("$name\\n")? }
}`,
        focus: [3, 9],
        seconds: 11,
        fails: true,
      },
      {
        text: "You allow it by adding `fails E`. `E` stands for whatever the closure fails with. If it does, `each` fails with the same, and passes it on with `?`.",
        code: `namespace lab

fn each(items: Vec<str>, action: str -> () fails E) fails E {
    for item in items { action(item)? }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Linus"]
    each(names) { name => std.sys.Stdio.write_out("$name\\n")? }?
}`,
        focus: [3, 4],
        seconds: 12,
      },
      {
        text: "There are two question marks now. The first is for printing, inside the closure. The second is for `each` itself.",
        code: `namespace lab

fn each(items: Vec<str>, action: str -> () fails E) fails E {
    for item in items { action(item)? }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Linus"]
    each(names) { name => std.sys.Stdio.write_out("$name\\n")? }?
}`,
        focus: [9],
        seconds: 10,
      },
      {
        text: "If the closure can't fail, `E` is empty. Then `each` can't fail either, and you don't need the second question mark.",
        code: `namespace lab

fn each(items: Vec<str>, action: str -> () fails E) fails E {
    for item in items { action(item)? }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let names: Vec<str> = ["Ada", "Linus"]
    let letters: u64 = 0
    each(names) { name => letters += name.len() }
    std.sys.Stdio.write_out("$letters letters\\n")?
}`,
        focus: [9],
        seconds: 9,
      },
      {
        text: "`each` can only pass on that failure, not catch it. Do you want to look at it? Then let the closure return a `Result`. This tries once more if the first time fails.",
        code: `namespace lab

struct Busy { by: str }

fn try_twice(call: u64 -> Result<str, Busy>) -> bool {
    call(1).is_ok() || call(2).is_ok()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let answered = try_twice { attempt =>
        if attempt == 1 { .Err(Busy { by: "Ada" }) }
        else { .Ok("Hello?") }
    }
    std.sys.Stdio.write_out("answered: $answered\\n")?
}`,
        focus: [5, 6, 7],
        seconds: 12,
      },
      {
        text: "You know `try` from the topic about failures. It turns a call that can fail into a `Result`, so exactly what this closure has to return.",
        code: `namespace lab

struct Busy { by: str }

fn dial(attempt: u64) -> str fails { Busy } {
    if attempt == 1 { fail Busy { by: "Ada" } }
    "Hello?"
}

fn try_twice(call: u64 -> Result<str, Busy>) -> bool {
    call(1).is_ok() || call(2).is_ok()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let answered = try_twice { attempt => try dial(attempt) }
    std.sys.Stdio.write_out("answered: $answered\\n")?
}`,
        focus: [5, 6, 7, 8, 15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "try-again",
    title: "Try again",
    assignment: `Networks fail all the time, and often it works the second time. Write \`retry\`, which calls \`action\` until it works, but at most \`times\` times.

- \`action\` gets the number of the attempt: 1, then 2, and so on.
- As soon as you get an \`.Ok\`, return it. Don't call \`action\` again.
- If it never works, return the \`.Err\` of the **last** attempt.

\`times\` is always at least 1.`,
    starter: `namespace lab

struct Offline { attempt: u64 }

fn download(attempt: u64) -> str fails { Offline } {
    if attempt < 3 { fail Offline { attempt } }
    "photo.jpg"
}

fn retry<T, E>(times: u64, action: u64 -> Result<T, E>) -> Result<T, E> {
    action(times)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let calls: u64 = 0
    let result = retry(5) { attempt =>
        calls += 1
        try download(attempt)
    }
    std.sys.Stdio.write_out("worked: \${result.is_ok()}, after $calls calls\\n")?
}
`,
    solution: `namespace lab

struct Offline { attempt: u64 }

fn download(attempt: u64) -> str fails { Offline } {
    if attempt < 3 { fail Offline { attempt } }
    "photo.jpg"
}

fn retry<T, E>(times: u64, action: u64 -> Result<T, E>) -> Result<T, E> {
    for attempt in 1..times {
        let result = action(attempt)
        if result.is_ok() { return result }
    }
    action(times)
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let calls: u64 = 0
    let result = retry(5) { attempt =>
        calls += 1
        try download(attempt)
    }
    std.sys.Stdio.write_out("worked: \${result.is_ok()}, after $calls calls\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Stops as soon as it works",
          code: `let calls: u64 = 0
    let result = retry(5) { attempt =>
        calls += 1
        try download(attempt)
    }
    assert result.is_ok()
    assert calls == 3`,
        },
        {
          label: "Returns what the action gave",
          code: `let result = retry(4) { attempt => try download(attempt) }
    assert (result.ok() ?? "nothing") == "photo.jpg"`,
        },
        {
          label: "Returns the last failure if it never works",
          code: `let calls: u64 = 0
    let result = retry(2) { attempt =>
        calls += 1
        try download(attempt)
    }
    let last: u64 = match result {
        .Ok(_) => 0,
        .Err(offline) => offline.attempt,
    }
    assert last == 2
    assert calls == 2`,
        },
        {
          label: "Works with a single attempt",
          code: `let calls: u64 = 0
    let result = retry(1) { attempt =>
        calls += 1
        try download(attempt + 5)
    }
    assert result.is_ok()
    assert calls == 1`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "import-the-list",
    title: "Import the list",
    assignment: `The last one, and it needs almost everything from this topic. You get lines of text from a file, and want the best few items out of them. What an item is, and what makes it good, comes in as closures.

Fill in \`best_of\`:

- \`parse\` turns a line into an item. If that fails, skip the line, and count it.
- \`score\` gives an item a number. Higher is better.
- Return at most \`limit\` items, the best ones first. Items with the same score stay in the order of the file.
- \`skipped\` is the number of lines that \`parse\` couldn't read, also if they come after enough good ones.

A few functions that help: \`sort_by\` keeps equal items in the order they had, and \`list.truncate(3)\` throws away everything after the first three. If the list is shorter, it does nothing.`,
    starter: `namespace lab

struct Best<T> { items: Vec<T>, skipped: u64 }

struct Song { title: str, plays: u64 }

struct BadLine { line: str }

fn parse_song(line: str) -> Song fails { BadLine } {
    let parts = line.split(";")
    if parts.len() != 2 { fail BadLine { line: line.clone() } }
    let plays = std.num.parse_u64(parts[1]) catch {
        _ => fail BadLine { line: line.clone() },
    }
    Song { title: parts[0].clone(), plays }
}

fn best_of<T, E>(
    lines: Vec<str>,
    limit: u64,
    parse: str -> Result<T, E>,
    score: T -> u64,
) -> Best<T> {
    Best { items: [], skipped: 0 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let file: Vec<str> = ["Hello;120", "Yesterday", "Jolene;300", "Help;95"]
    let best = best_of(file, 2, { line => try parse_song(line) }) { song =>
        song.plays
    }
    for song in best.items {
        std.sys.Stdio.write_out("\${song.title}: \${song.plays}\\n")?
    }
    std.sys.Stdio.write_out("\${best.skipped} skipped\\n")?
}
`,
    solution: `namespace lab

struct Best<T> { items: Vec<T>, skipped: u64 }

struct Song { title: str, plays: u64 }

struct BadLine { line: str }

fn parse_song(line: str) -> Song fails { BadLine } {
    let parts = line.split(";")
    if parts.len() != 2 { fail BadLine { line: line.clone() } }
    let plays = std.num.parse_u64(parts[1]) catch {
        _ => fail BadLine { line: line.clone() },
    }
    Song { title: parts[0].clone(), plays }
}

fn best_of<T, E>(
    lines: Vec<str>,
    limit: u64,
    parse: str -> Result<T, E>,
    score: T -> u64,
) -> Best<T> {
    let items: Vec<T> = []
    let skipped: u64 = 0
    for line in lines {
        match parse(line) {
            .Ok(item) => items.push(move item),
            .Err(_) => skipped += 1,
        }
    }
    items.sort_by { a, b => score(b).cmp(score(a)) }
    items.truncate(limit)
    Best { items: move items, skipped }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let file: Vec<str> = ["Hello;120", "Yesterday", "Jolene;300", "Help;95"]
    let best = best_of(file, 2, { line => try parse_song(line) }) { song =>
        song.plays
    }
    for song in best.items {
        std.sys.Stdio.write_out("\${song.title}: \${song.plays}\\n")?
    }
    std.sys.Stdio.write_out("\${best.skipped} skipped\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Puts the best items first",
          code: `let file: Vec<str> = ["Hello;120", "Jolene;300", "Help;95"]
    let best = best_of(file, 3, { line => try parse_song(line) }, { song => song.plays })
    let titles = best.items.map { song => song.title.clone() }
    assert std.text.join(titles, " ") == "Jolene Hello Help"`,
        },
        {
          label: "Returns at most the limit",
          code: `let file: Vec<str> = ["Hello;120", "Jolene;300", "Help;95"]
    let best = best_of(file, 2, { line => try parse_song(line) }, { song => song.plays })
    let titles = best.items.map { song => song.title.clone() }
    assert std.text.join(titles, " ") == "Jolene Hello"
    let all = best_of(file, 9, { line => try parse_song(line) }, { song => song.plays })
    assert all.items.len() == 3`,
        },
        {
          label: "Counts every line it can't read",
          code: `let file: Vec<str> = ["Oops", "Hello;120", "Help;many", "Jolene;300", "Yesterday"]
    let best = best_of(file, 1, { line => try parse_song(line) }, { song => song.plays })
    assert best.skipped == 3
    assert best.items.len() == 1`,
        },
        {
          label: "Keeps the order if scores are equal",
          code: `let file: Vec<str> = ["C;5", "A;5", "D;9", "B;5"]
    let best = best_of(file, 3, { line => try parse_song(line) }, { song => song.plays })
    let titles = best.items.map { song => song.title.clone() }
    assert std.text.join(titles, " ") == "D C A"`,
        },
        {
          label: "Works with another kind of item",
          code: `let file: Vec<str> = ["a", "bbb", "", "cc"]
    let best = best_of(
        file,
        2,
        { line => if line.is_empty() { Result.Err(BadLine { line: "" }) } else { Result.Ok(line.clone()) } },
        { word => word.len() },
    )
    assert std.text.join(best.items, " ") == "bbb cc"
    assert best.skipped == 1`,
        },
      ],
    },
  },
]
