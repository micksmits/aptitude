import type { Item } from "@/lib/roadmaps/types"

export const functionsAndControlFlow: Item[] = [
  {
    kind: "lesson",
    slug: "your-own-functions",
    title: "Your own functions",
    steps: [
      {
        text: "You make a function with `fn`. It can be below `main`, because Rust reads the whole file first. Names are in small letters, with underscores.",
        code: `fn main() {
    say_hello();
}

fn say_hello() {
    println!("Hello!");
}`,
        focus: [5, 6, 7],
        seconds: 10,
      },
      {
        text: "A parameter always needs a type. In TypeScript you can sometimes leave it out, but Rust never guesses here.",
        code: `fn main() {
    say_hello(3);
}

fn say_hello(guests: u32) {
    println!("Hello to all {guests} of you!");
}`,
        focus: [2, 5],
        seconds: 9,
      },
      {
        text: "If a function gives something back, you write its type behind an arrow. `chairs` returns a `u32`.",
        code: `fn main() {
    println!("{}", chairs(3));
}

fn chairs(guests: u32) -> u32 {
    return guests + 2;
}`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "At the end of a function, you don't need `return`. The last line without a semicolon is the answer. This is how you'll see it in Rust code.",
        code: `fn main() {
    println!("{}", chairs(3));
}

fn chairs(guests: u32) -> u32 {
    guests + 2
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "Something that gives a value is an expression. A semicolon behind it throws that value away. So this doesn't compile: `chairs` promises a `u32`, but gives nothing.",
        code: `fn main() {
    println!("{}", chairs(3));
}

fn chairs(guests: u32) -> u32 {
    guests + 2;
}`,
        focus: [5, 6],
        seconds: 12,
        fails: true,
      },
      {
        text: "Lines before the last one do end with a semicolon. They are steps on the way to the answer.",
        code: `fn main() {
    println!("{}", chairs(3));
}

fn chairs(guests: u32) -> u32 {
    let hosts = 2;
    guests + hosts
}`,
        focus: [6, 7],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "film-night",
    title: "Film night",
    assignment:
      "`film_length` turns hours and minutes into only minutes, so 2 hours and 15 minutes become 135. `with_break` does the same, but adds 10 minutes for a break, so it gives 145.\n\nThe program doesn't compile. There is a mistake in both functions. Read what the compiler says, and fix them.",
    starter: `fn main() {
    println!("{} minutes", film_length(2, 15));
    println!("{} with a break", with_break(2, 15));
}

fn film_length(hours, minutes: u32) -> u32 {
    hours * 60 + minutes
}

fn with_break(hours: u32, minutes: u32) -> u32 {
    film_length(hours, minutes) + 10;
}
`,
    solution: `fn main() {
    println!("{} minutes", film_length(2, 15));
    println!("{} with a break", with_break(2, 15));
}

fn film_length(hours: u32, minutes: u32) -> u32 {
    hours * 60 + minutes
}

fn with_break(hours: u32, minutes: u32) -> u32 {
    film_length(hours, minutes) + 10
}
`,
    checks: {
      tests: [
        {
          label: "Turns hours into minutes",
          code: `assert_eq!(film_length(2, 15), 135);
    assert_eq!(film_length(0, 45), 45);`,
        },
        {
          label: "Adds the break",
          code: `assert_eq!(with_break(2, 15), 145);
    assert_eq!(with_break(1, 0), 70);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "if-gives-a-value",
    title: "If gives a value",
    steps: [
      {
        text: "`if` works as you know it, but without parentheses around the condition. The curly braces are always needed, even for one line.",
        code: `fn main() {
    let degrees = 4;
    if degrees < 10 {
        println!("Take a coat");
    } else {
        println!("No coat today");
    }
}`,
        focus: [3, 4, 5, 6, 7],
        seconds: 9,
      },
      {
        text: "The condition has to be a `bool`. In JavaScript, a 4 counts as true. In Rust, this doesn't compile.",
        code: `fn main() {
    let degrees = 4;
    if degrees {
        println!("Take a coat");
    } else {
        println!("No coat today");
    }
}`,
        focus: [3],
        seconds: 8,
        fails: true,
      },
      {
        text: "`if` is an expression too, so it gives a value. You can put it straight into a variable. That's why Rust has no `? :`.",
        code: `fn main() {
    let degrees = 4;
    let advice = if degrees < 10 {
        "Take a coat"
    } else {
        "No coat today"
    };
    println!("{advice}");
}`,
        focus: [3, 4, 5, 6, 7],
        seconds: 11,
      },
      {
        text: "It's the same rule as in a function: the last line without a semicolon is the value. The semicolon at the end belongs to `let`.",
        code: `fn main() {
    let degrees = 4;
    let advice = if degrees < 10 {
        "Take a coat"
    } else {
        "No coat today"
    };
    println!("{advice}");
}`,
        focus: [4, 6, 7],
        seconds: 10,
      },
      {
        text: "Both sides need the same type, because `advice` can only have one. A text on one side and a number on the other doesn't compile.",
        code: `fn main() {
    let degrees = 4;
    let advice = if degrees < 10 {
        "Take a coat"
    } else {
        0
    };
    println!("{advice}");
}`,
        focus: [4, 6],
        seconds: 9,
        fails: true,
      },
      {
        text: "With `else if` you add more choices. Rust takes the first one that is true. As the last thing in a function, the whole `if` is what you return.",
        code: `fn main() {
    println!("{} layers", layers(4));
}

fn layers(degrees: i32) -> u32 {
    if degrees < 0 {
        3
    } else if degrees < 10 {
        2
    } else {
        1
    }
}`,
        focus: [6, 7, 8, 9, 10, 11, 12],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-car-park",
    title: "The car park",
    assignment:
      "Fill in `parking`. It gets how many minutes a car was there, and gives back the price in cents.\n\n- The first 60 minutes are free.\n- After that, every hour that you start costs 250. So 61 minutes cost 250, and so do 120, but 121 minutes cost 500.\n- You never pay more than 1500.\n\nRemember that a `u32` can't go below zero, not even in the middle of a calculation.",
    starter: `fn main() {
    println!("{} cents", parking(121));
}

fn parking(minutes: u32) -> u32 {
    todo!()
}
`,
    solution: `fn main() {
    println!("{} cents", parking(121));
}

fn parking(minutes: u32) -> u32 {
    let hours = if minutes <= 60 {
        0
    } else {
        (minutes - 60 + 59) / 60
    };
    let price = hours * 250;
    if price > 1500 { 1500 } else { price }
}
`,
    checks: {
      tests: [
        {
          label: "Is free for the first hour",
          code: `assert_eq!(parking(60), 0);
    assert_eq!(parking(25), 0);
    assert_eq!(parking(0), 0);`,
        },
        {
          label: "Counts every hour that you start",
          code: `assert_eq!(parking(61), 250);
    assert_eq!(parking(121), 500);`,
        },
        {
          label: "Counts a full hour only once",
          code: `assert_eq!(parking(120), 250);
    assert_eq!(parking(180), 500);`,
        },
        {
          label: "Never costs more than 1500",
          code: `assert_eq!(parking(420), 1500);
    assert_eq!(parking(421), 1500);
    assert_eq!(parking(1440), 1500);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "while-and-for",
    title: "While and for",
    steps: [
      {
        text: "`while` repeats as long as its condition is true. Again, no parentheses.",
        code: `fn main() {
    let mut lap = 1;
    while lap <= 3 {
        println!("Lap {lap}");
        lap += 1;
    }
}`,
        focus: [3, 4, 5, 6],
        seconds: 7,
      },
      {
        text: "Rust doesn't have `for (let i = 0; ...)`. `for` goes through a range instead. You can't forget to count, and `lap` doesn't need `mut`.",
        code: `fn main() {
    for lap in 1..4 {
        println!("Lap {lap}");
    }
}`,
        focus: [2, 3, 4],
        seconds: 10,
      },
      {
        text: "The end isn't included: `1..4` gives 1, 2 and 3. With `=` it is, so `1..=3` does the same.",
        code: `fn main() {
    for lap in 1..=3 {
        println!("Lap {lap}");
    }
}`,
        focus: [2],
        seconds: 9,
      },
      {
        text: "To count down, turn the range around with `rev`. `3..=1` compiles, but it's an empty range, so its loop never runs.",
        code: `fn main() {
    for lap in (1..=3).rev() {
        println!("{lap} to go");
    }
}`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "To keep a result, make a `mut` variable before the loop. What you make inside the loop is gone after each round.",
        code: `fn main() {
    let mut meters = 0;
    for lap in (1..=3).rev() {
        println!("{lap} to go");
        meters += 400;
    }
    println!("{meters} meters");
}`,
        focus: [2, 5, 7],
        seconds: 10,
      },
      {
        text: "Don't you need the number? Then call it `_`. That says: there is a value here, but I don't use it.",
        code: `fn main() {
    let mut meters = 0;
    for _ in 0..3 {
        meters += 400;
    }
    println!("{meters} meters");
}`,
        focus: [3],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "countdown",
    title: "Countdown",
    assignment:
      'Fill in `countdown`. It gives back one text that counts down from a number to 1, and ends with `Go`. So `countdown(3)` is `3, 2, 1, Go`.\n\n`countdown(0)` is only `Go`.\n\nYou can build up a text in a loop. `String::new()` is an empty text, and `format!` makes a longer one out of it:\n\n```\nlet mut text = String::new();\ntext = format!("{text}more");\n```',
    starter: `fn main() {
    println!("{}", countdown(3));
}

fn countdown(from: u32) -> String {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", countdown(3));
}

fn countdown(from: u32) -> String {
    let mut text = String::new();
    for number in (1..=from).rev() {
        text = format!("{text}{number}, ");
    }
    format!("{text}Go")
}
`,
    checks: {
      tests: [
        {
          label: "Counts down to 1",
          code: `assert_eq!(countdown(3), "3, 2, 1, Go");`,
        },
        {
          label: "Works from a larger number",
          code: `assert_eq!(countdown(10), "10, 9, 8, 7, 6, 5, 4, 3, 2, 1, Go");`,
        },
        {
          label: "Says only Go from 0",
          code: `assert_eq!(countdown(0), "Go");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "fir-tree",
    title: "Fir tree",
    assignment:
      "Fill in `tree`. It draws a tree as high as you want. This is `tree(3)`:\n\n```\n  *\n ***\n*****\n```\n\n- The bottom row starts at the left edge.\n- There are no spaces behind the stars, and no new line after the last row.\n- `tree(0)` is an empty text.\n\nWrite down for each row how many spaces and how many stars it has, before you start. A loop can have other loops inside it.",
    starter: `fn main() {
    println!("{}", tree(3));
}

fn tree(height: u32) -> String {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", tree(3));
}

fn tree(height: u32) -> String {
    let mut text = String::new();
    for row in 1..=height {
        if row > 1 {
            text = format!("{text}\\n");
        }
        for _ in 0..height - row {
            text = format!("{text} ");
        }
        for _ in 0..row * 2 - 1 {
            text = format!("{text}*");
        }
    }
    text
}
`,
    checks: {
      tests: [
        {
          label: "Draws the tree from the example",
          code: `assert_eq!(tree(3), "  *\\n ***\\n*****");`,
        },
        {
          label: "Draws a higher tree",
          code: `assert_eq!(tree(5), "    *\\n   ***\\n  *****\\n *******\\n*********");`,
        },
        {
          label: "Works for one row",
          code: `assert_eq!(tree(1), "*");`,
        },
        {
          label: "Draws nothing without a height",
          code: `assert_eq!(tree(0), "");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "loop-and-break",
    title: "Loop and break",
    steps: [
      {
        text: "`loop` repeats forever, like `while (true)`. Only `break` stops it. Here the lilies in a pond double, until there are at least 100.",
        code: `fn main() {
    let mut lilies = 1;
    loop {
        lilies *= 2;
        if lilies >= 100 {
            break;
        }
    }
    println!("{lilies} lilies");
}`,
        focus: [3, 4, 5, 6, 7, 8],
        seconds: 10,
      },
      {
        text: "Now we want to know how many days that takes, so we count them.",
        code: `fn main() {
    let mut lilies = 1;
    let mut day = 0;
    loop {
        day += 1;
        lilies *= 2;
        if lilies >= 100 {
            break;
        }
    }
    println!("{lilies} lilies on day {day}");
}`,
        focus: [3, 5, 11],
        seconds: 7,
      },
      {
        text: "`loop` is an expression, just like `if`. What you put behind `break` is the value you get. This is something JavaScript can't do.",
        code: `fn main() {
    let mut lilies = 1;
    let mut day = 0;
    let full = loop {
        day += 1;
        lilies *= 2;
        if lilies >= 100 {
            break day;
        }
    };
    println!("Full on day {full}");
}`,
        focus: [4, 8, 10],
        seconds: 11,
      },
      {
        text: "It doesn't work with `while`. That can stop by itself, or never start, and then there is no value. So this doesn't compile.",
        code: `fn main() {
    let mut lilies = 1;
    let mut day = 0;
    let full = while lilies < 1000 {
        day += 1;
        lilies *= 2;
        if lilies >= 100 {
            break day;
        }
    };
    println!("Full on day {full}");
}`,
        focus: [4, 8],
        seconds: 10,
        fails: true,
      },
      {
        text: "`continue` skips the rest of this round. Every third day nothing grows, so now the pond is full on day 10 instead of 7.",
        code: `fn main() {
    let mut lilies = 1;
    let mut day = 0;
    let full = loop {
        day += 1;
        if day % 3 == 0 {
            continue;
        }
        lilies *= 2;
        if lilies >= 100 {
            break day;
        }
    };
    println!("Full on day {full}");
}`,
        focus: [6, 7, 8],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "down-to-one",
    title: "Down to one",
    assignment:
      "Take any number. If it's even, divide it by 2. If it's odd, multiply it by 3 and add 1. Do that again and again, and it seems you always end at 1. Nobody has been able to prove it.\n\nFill in `steps`. It counts how many steps it takes to reach 1.\n\n- From 6 you get 3, 10, 5, 16, 8, 4, 2, 1. So `steps(6)` is 8.\n- `steps(1)` is 0, because you're already there.\n\nThe number is always at least 1. It's a `u64`, a `u32` with twice the bits, because on the way down it can get very large.",
    starter: `fn main() {
    println!("{} steps", steps(6));
}

fn steps(number: u64) -> u32 {
    todo!()
}
`,
    solution: `fn main() {
    println!("{} steps", steps(6));
}

fn steps(number: u64) -> u32 {
    let mut number = number;
    let mut count = 0;
    loop {
        if number == 1 {
            break count;
        }
        number = if number % 2 == 0 {
            number / 2
        } else {
            number * 3 + 1
        };
        count += 1;
    }
}
`,
    checks: {
      tests: [
        {
          label: "Counts the steps from 6",
          code: `assert_eq!(steps(6), 8);`,
        },
        {
          label: "Works if you only have to divide",
          code: `assert_eq!(steps(2), 1);
    assert_eq!(steps(64), 6);`,
        },
        {
          label: "Needs no steps from 1",
          code: `assert_eq!(steps(1), 0);`,
        },
        {
          label: "Keeps going for a long time",
          code: `assert_eq!(steps(27), 111);
    assert_eq!(steps(837799), 524);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "leaving-early",
    title: "Leaving early",
    steps: [
      {
        text: "This function looks for the first day below zero. `usize` is the type for places in a list, so `days[day]` needs one.",
        code: `fn main() {
    println!("{}", first_frost([4, -2, 3, -5]));
}

fn first_frost(days: [i32; 4]) -> usize {
    for day in 0..4 {
        if days[day] < 0 {
            return day;
        }
    }
    4
}`,
        focus: [5, 6, 7],
        seconds: 10,
      },
      {
        text: "`return` ends the whole function, and not only the loop. So it gives 1, and never looks at the days after that.",
        code: `fn main() {
    println!("{}", first_frost([4, -2, 3, -5]));
}

fn first_frost(days: [i32; 4]) -> usize {
    for day in 0..4 {
        if days[day] < 0 {
            return day;
        }
    }
    4
}`,
        focus: [8],
        seconds: 9,
      },
      {
        text: "Without frost, the loop ends by itself, and you get to the last line. Here 4 means that no day was below zero.",
        code: `fn main() {
    println!("{}", first_frost([4, 2, 3, 5]));
}

fn first_frost(days: [i32; 4]) -> usize {
    for day in 0..4 {
        if days[day] < 0 {
            return day;
        }
    }
    4
}`,
        focus: [2, 11],
        seconds: 9,
      },
      {
        text: "You can't leave that line out. JavaScript would give you `undefined`, but Rust sees a way through the function without an answer. This doesn't compile.",
        code: `fn main() {
    println!("{}", first_frost([4, 2, 3, 5]));
}

fn first_frost(days: [i32; 4]) -> usize {
    for day in 0..4 {
        if days[day] < 0 {
            return day;
        }
    }
}`,
        focus: [5, 10],
        seconds: 10,
        fails: true,
      },
      {
        text: "`return` is also handy at the top, for a special case. In July you don't have to look at all. After that, the rest can forget about it.",
        code: `fn main() {
    println!("{}", first_frost(7, [4, 2, 3, 5]));
}

fn first_frost(month: u32, days: [i32; 4]) -> usize {
    if month == 7 {
        return 4;
    }
    for day in 0..4 {
        if days[day] < 0 {
            return day;
        }
    }
    4
}`,
        focus: [6, 7, 8],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "prime-number",
    title: "Prime number",
    assignment:
      "Fill in `is_prime`. A prime is a number above 1 that you can only divide by 1 and itself, without a rest. So 7 is a prime, and 9 isn't, because 3 times 3 is 9. 0 and 1 aren't primes either.\n\nOne of the checks asks 100 times about 2,147,483,647, which is a prime. If you try every smaller number, that takes too long. Look at how numbers can be divided: 36 is 2 × 18, 3 × 12, 4 × 9, 6 × 6, 9 × 4. From which point do you only see the same pairs again?",
    starter: `fn main() {
    println!("{}", is_prime(7));
}

fn is_prime(number: u32) -> bool {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", is_prime(7));
}

fn is_prime(number: u32) -> bool {
    if number < 2 {
        return false;
    }
    let mut divisor = 2;
    while divisor * divisor <= number {
        if number % divisor == 0 {
            return false;
        }
        divisor += 1;
    }
    true
}
`,
    checks: {
      tests: [
        {
          label: "Recognizes primes",
          code: `for number in [2, 3, 5, 7, 11, 97] {
        assert!(is_prime(number), "{number} is a prime");
    }`,
        },
        {
          label: "Says no to 0 and 1",
          code: `assert!(!is_prime(0), "0 isn't a prime");
    assert!(!is_prime(1), "1 isn't a prime");`,
        },
        {
          label: "Says no if you can divide it",
          code: `for number in [4, 6, 15, 91] {
        assert!(!is_prime(number), "{number} isn't a prime");
    }`,
        },
        {
          label: "Says no to a number times itself",
          code: `for number in [9, 25, 49, 121] {
        assert!(!is_prime(number), "{number} isn't a prime");
    }`,
        },
        {
          label: "Is fast enough for a large prime",
          code: `for _ in 0..100 {
        assert!(is_prime(2_147_483_647), "2147483647 is a prime");
    }`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "loops-inside-loops",
    title: "Loops inside loops",
    steps: [
      {
        text: "This hotel has three floors with two rooms each. It's an array of arrays, where `true` means taken. `for` can go through an array, one value at a time.",
        code: `fn main() {
    let hotel = [[true, true], [true, false], [false, true]];
    for floor in hotel {
        for taken in floor {
            println!("{taken}");
        }
    }
}`,
        focus: [2, 3, 4],
        seconds: 11,
      },
      {
        text: "We want to stop at the first free room, and count how many doors we knock on. That should be 4, but this prints 5.",
        code: `fn main() {
    let hotel = [[true, true], [true, false], [false, true]];
    let mut doors = 0;
    for floor in hotel {
        for taken in floor {
            doors += 1;
            if !taken {
                break;
            }
        }
    }
    println!("{doors} doors");
}`,
        focus: [6, 7, 8, 9, 12],
        seconds: 10,
      },
      {
        text: "`break` only ends the loop it's in. So we leave the second floor, and then just go on with the third.",
        code: `fn main() {
    let hotel = [[true, true], [true, false], [false, true]];
    let mut doors = 0;
    for floor in hotel {
        for taken in floor {
            doors += 1;
            if !taken {
                break;
            }
        }
    }
    println!("{doors} doors");
}`,
        focus: [4, 8],
        seconds: 9,
      },
      {
        text: "Give the outer loop a name, and you can break out of that one. Such a label starts with a single quote. Now it does print 4.",
        code: `fn main() {
    let hotel = [[true, true], [true, false], [false, true]];
    let mut doors = 0;
    'search: for floor in hotel {
        for taken in floor {
            doors += 1;
            if !taken {
                break 'search;
            }
        }
    }
    println!("{doors} doors");
}`,
        focus: [4, 8, 12],
        seconds: 10,
      },
      {
        text: "`continue` can use a label too. This one goes on to the next floor at the first free room, so you only read about full floors.",
        code: `fn main() {
    let hotel = [[true, true], [true, false], [false, true]];
    'search: for floor in hotel {
        for taken in floor {
            if !taken {
                continue 'search;
            }
        }
        println!("This floor is full");
    }
}`,
        focus: [3, 6, 9],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "seats-together",
    title: "Seats together",
    assignment:
      "A small cinema has 4 rows of 6 seats. `true` means that a seat is taken. A group wants to sit next to each other in one row.\n\nFill in `rows_for`. It counts in how many rows the group fits.\n\n- The free seats have to be next to each other. A row with one free seat on the left and one on the right doesn't fit a group of 2.\n- Count a row only once, even if there are more places for the group.\n- The group has at least 1 person, and can be larger than a row.",
    starter: `fn main() {
    let x = true;
    let o = false;
    let hall = [
        [x, o, o, x, o, x],
        [o, x, o, x, o, x],
        [x, x, x, x, x, x],
        [o, o, o, o, o, o],
    ];
    println!("{} rows", rows_for(2, hall));
}

fn rows_for(group: u32, hall: [[bool; 6]; 4]) -> u32 {
    todo!()
}
`,
    solution: `fn main() {
    let x = true;
    let o = false;
    let hall = [
        [x, o, o, x, o, x],
        [o, x, o, x, o, x],
        [x, x, x, x, x, x],
        [o, o, o, o, o, o],
    ];
    println!("{} rows", rows_for(2, hall));
}

fn rows_for(group: u32, hall: [[bool; 6]; 4]) -> u32 {
    let mut rows = 0;
    'rows: for row in hall {
        let mut free = 0;
        for taken in row {
            free = if taken { 0 } else { free + 1 };
            if free == group {
                rows += 1;
                continue 'rows;
            }
        }
    }
    rows
}
`,
    checks: {
      tests: [
        {
          label: "Counts the rows from the example",
          code: `let (x, o) = (true, false);
    let hall = [[x, o, o, x, o, x], [o, x, o, x, o, x], [x; 6], [o; 6]];
    assert_eq!(rows_for(2, hall), 2);
    assert_eq!(rows_for(1, hall), 3);`,
        },
        {
          label: "Only counts seats next to each other",
          code: `let (x, o) = (true, false);
    let hall = [[o, o, x, o, o, x], [o, x, o, x, o, x], [x, o, o, o, x, x], [o, x, x, x, o, o]];
    assert_eq!(rows_for(3, hall), 1);`,
        },
        {
          label: "Starts counting again in every row",
          code: `let (x, o) = (true, false);
    let hall = [[x, x, x, x, o, o], [o, o, x, x, x, x], [x, x, x, x, x, o], [o, o, o, x, x, x]];
    assert_eq!(rows_for(4, hall), 0);`,
        },
        {
          label: "Finds seats at the end of a row",
          code: `let (x, o) = (true, false);
    let hall = [[x, x, x, x, o, o], [x; 6], [x; 6], [x; 6]];
    assert_eq!(rows_for(2, hall), 1);`,
        },
        {
          label: "Works for a very large group",
          code: `assert_eq!(rows_for(6, [[false; 6]; 4]), 4);
    assert_eq!(rows_for(7, [[false; 6]; 4]), 0);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-first-match",
    title: "A first match",
    steps: [
      {
        text: "`match` compares one value with a list of patterns, like `switch`. Behind each arrow is what to do. Only one of them runs, so you don't need `break`.",
        code: `fn main() {
    let place = 2;
    match place {
        1 => println!("gold"),
        2 => println!("silver"),
        3 => println!("bronze"),
        _ => println!("nothing"),
    }
}`,
        focus: [3, 4, 5, 6, 7, 8],
        seconds: 12,
      },
      {
        text: "`_` matches everything that is left. Without it, this doesn't compile: `place` could be 4, and Rust wants an answer for every number.",
        code: `fn main() {
    let place = 2;
    match place {
        1 => println!("gold"),
        2 => println!("silver"),
        3 => println!("bronze"),
    }
}`,
        focus: [3, 4, 5, 6],
        seconds: 10,
        fails: true,
      },
      {
        text: "`match` is an expression as well. It gives the value of the line that fits.",
        code: `fn main() {
    let place = 2;
    let medal = match place {
        1 => "gold",
        2 => "silver",
        3 => "bronze",
        _ => "nothing",
    };
    println!("You win {medal}");
}`,
        focus: [3, 5, 8],
        seconds: 9,
      },
      {
        text: "A pattern can be more than one number. `|` means or, and `4..=10` is every number from 4 to 10.",
        code: `fn main() {
    let place = 7;
    let medal = match place {
        1 => "gold",
        2 | 3 => "a smaller medal",
        4..=10 => "a certificate",
        _ => "nothing",
    };
    println!("You win {medal}");
}`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "It works with letters too. If a line needs more code, use curly braces. Empty ones mean: do nothing.",
        code: `fn main() {
    let mut points = 0;
    for letter in ['w', 'd', 'l', 'w'] {
        match letter {
            'w' => {
                points += 3;
                println!("Won!");
            }
            'd' => points += 1,
            _ => {}
        }
    }
    println!("{points} points");
}`,
        focus: [5, 6, 7, 8, 9, 10],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "first-second-third",
    title: "First, second, third",
    assignment:
      'Fill in `ordinal`. It gives back a number with its English ending: `1st`, `2nd`, `3rd`, `4th`.\n\n- Most of the time, the last digit decides. So it\'s `21st` and `102nd`.\n- Numbers that end in 11, 12 or 13 are different. They get `th`: `11th`, and also `112th`.\n- All other numbers get `th`, and so does 0.\n\nTry it with `match`. The ending is a text like `"th"`, and you make the result with `format!`.',
    starter: `fn main() {
    for number in [1, 2, 3, 4, 11, 21] {
        println!("{}", ordinal(number));
    }
}

fn ordinal(number: u32) -> String {
    todo!()
}
`,
    solution: `fn main() {
    for number in [1, 2, 3, 4, 11, 21] {
        println!("{}", ordinal(number));
    }
}

fn ordinal(number: u32) -> String {
    let ending = match number % 100 {
        11..=13 => "th",
        _ => match number % 10 {
            1 => "st",
            2 => "nd",
            3 => "rd",
            _ => "th",
        },
    };
    format!("{number}{ending}")
}
`,
    checks: {
      tests: [
        {
          label: "Knows the first numbers",
          code: `assert_eq!([1, 2, 3, 4].map(ordinal), ["1st", "2nd", "3rd", "4th"]);
    assert_eq!([0, 9, 10].map(ordinal), ["0th", "9th", "10th"]);`,
        },
        {
          label: "Looks at the last digit",
          code: `assert_eq!([21, 42, 73, 100].map(ordinal), ["21st", "42nd", "73rd", "100th"]);
    assert_eq!([101, 102].map(ordinal), ["101st", "102nd"]);`,
        },
        {
          label: "Makes an exception for 11, 12 and 13",
          code: `assert_eq!([11, 12, 13].map(ordinal), ["11th", "12th", "13th"]);`,
        },
        {
          label: "Makes it for 112 and 1013 too",
          code: `assert_eq!([111, 112, 1013].map(ordinal), ["111th", "112th", "1013th"]);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-list-that-grows",
    title: "A list that grows",
    steps: [
      {
        text: "The length of an array is fixed. A `Vec` is a list that can grow, like an array in JavaScript. `Vec<u32>` means that it only holds `u32` numbers.",
        code: `fn main() {
    let mut scores: Vec<u32> = Vec::new();
    println!("{scores:?}");
}`,
        focus: [2],
        seconds: 11,
      },
      {
        text: "`push` adds a value to the end. That changes the list, so it needs `mut`.",
        code: `fn main() {
    let mut scores: Vec<u32> = Vec::new();
    scores.push(10);
    scores.push(25);
    println!("{scores:?}");
}`,
        focus: [2, 3, 4],
        seconds: 7,
      },
      {
        text: "If you already know what's in it, use `vec!`. Rust sees which type it is, so you can leave that out.",
        code: `fn main() {
    let mut scores = vec![10, 25];
    scores.push(5);
    println!("{scores:?}");
}`,
        focus: [2],
        seconds: 8,
      },
      {
        text: "`len` gives the length, as a `usize`. The places count from 0, so `0..scores.len()` is exactly all of them.",
        code: `fn main() {
    let mut scores = vec![10, 25];
    scores.push(5);
    for place in 0..scores.len() {
        println!("{place}: {}", scores[place]);
    }
}`,
        focus: [4, 5],
        seconds: 10,
      },
      {
        text: "A place that doesn't exist stops the program. Rust can't see that beforehand, because the length can change. So check it first if you're not sure.",
        code: `fn main() {
    let mut scores = vec![10, 25];
    scores.push(5);
    let place = 3;
    if place < scores.len() {
        println!("{}", scores[place]);
    } else {
        println!("There is no place {place}");
    }
}`,
        focus: [4, 5, 7, 8],
        seconds: 11,
      },
      {
        text: "A function can make a list and return it. Here Rust knows from `-> Vec<u32>` what kind of list `Vec::new()` has to be.",
        code: `fn main() {
    println!("{:?}", table_of(7));
}

fn table_of(number: u32) -> Vec<u32> {
    let mut table = Vec::new();
    for times in 1..=5 {
        table.push(number * times);
    }
    table
}`,
        focus: [5, 6, 8, 10],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "look-and-say",
    title: "Look and say",
    assignment:
      "In this puzzle, you read a row of digits out loud, and write down what you say. For `1 1 2` you say: two ones, one two. So the next row is `2 1 1 2`.\n\nFill in `look_and_say`. It gets a list of digits, and gives back the next one. For every group of equal digits next to each other, add how many there are, and then the digit.\n\n- `[3]` becomes `[1, 3]`.\n- `[1, 2, 1]` becomes `[1, 1, 1, 2, 1, 1]`: the ones aren't next to each other, so they are two groups.\n- An empty list stays empty.\n\n`len` is a `usize`, and the digits are `u32`. You may need `as u32`.",
    starter: `fn main() {
    let mut row = vec![1];
    for _ in 0..5 {
        println!("{row:?}");
        row = look_and_say(row);
    }
}

fn look_and_say(digits: Vec<u32>) -> Vec<u32> {
    todo!()
}
`,
    solution: `fn main() {
    let mut row = vec![1];
    for _ in 0..5 {
        println!("{row:?}");
        row = look_and_say(row);
    }
}

fn look_and_say(digits: Vec<u32>) -> Vec<u32> {
    let mut result = Vec::new();
    let mut start = 0;
    while start < digits.len() {
        let mut end = start;
        while end < digits.len() && digits[end] == digits[start] {
            end += 1;
        }
        result.push((end - start) as u32);
        result.push(digits[start]);
        start = end;
    }
    result
}
`,
    checks: {
      tests: [
        {
          label: "Reads groups of equal digits",
          code: `assert_eq!(look_and_say(vec![1, 1, 2]), [2, 1, 1, 2]);
    assert_eq!(look_and_say(vec![5, 5, 5, 5]), [4, 5]);`,
        },
        {
          label: "Includes the last group",
          code: `assert_eq!(look_and_say(vec![3]), [1, 3]);
    assert_eq!(look_and_say(vec![1, 2, 2, 2]), [1, 1, 3, 2]);`,
        },
        {
          label: "Keeps groups apart",
          code: `assert_eq!(look_and_say(vec![1, 2, 1]), [1, 1, 1, 2, 1, 1]);`,
        },
        {
          label: "Works with zeros",
          code: `assert_eq!(look_and_say(vec![0, 0, 7]), [2, 0, 1, 7]);`,
        },
        {
          label: "Keeps an empty list empty",
          code: `assert!(look_and_say(vec![]).is_empty());`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "tiny-computer",
    title: "Tiny computer",
    assignment:
      "The last one, and you need almost everything from this topic. You build a very small computer. Its program is a list of instructions, and each one is a letter with a number. It keeps one score, which starts at 0.\n\n- `('+', 5)` adds 5 to the score.\n- `('*', 3)` multiplies the score by 3.\n- `('<', 2)` goes 2 instructions back, but only if the score is under 100. Otherwise it does nothing.\n- `('!', 0)` stops right away. The number means nothing.\n- Any other letter does nothing.\n\nFill in `run`. It starts at the first instruction, and returns the score when the program stops, or when there are no instructions left.\n\nThis one jumps back to the `+` until the score is 195, and ends with 196:\n\n```\n[('+', 5), ('*', 3), ('<', 2), ('+', 1)]\n```\n\nSome programs never end. If a program has done 1,000 instructions and still isn't finished, return -1. All programs in the checks that do end, need far fewer. A program never jumps to before the first instruction.",
    starter: `fn main() {
    let program = vec![('+', 5), ('*', 3), ('<', 2), ('+', 1)];
    println!("{}", run(program));
}

fn run(program: Vec<(char, i32)>) -> i32 {
    todo!()
}
`,
    solution: `fn main() {
    let program = vec![('+', 5), ('*', 3), ('<', 2), ('+', 1)];
    println!("{}", run(program));
}

fn run(program: Vec<(char, i32)>) -> i32 {
    let mut score = 0;
    let mut line = 0;
    for _ in 0..1000 {
        if line >= program.len() {
            return score;
        }
        let (letter, number) = program[line];
        if letter == '<' && score < 100 {
            line -= number as usize;
            continue;
        }
        match letter {
            '+' => score += number,
            '*' => score *= number,
            '!' => return score,
            _ => {}
        }
        line += 1;
    }
    -1
}
`,
    checks: {
      tests: [
        {
          label: "Adds and multiplies in order",
          code: `assert_eq!(run(vec![('+', 5), ('*', 3), ('+', -20)]), -5);
    assert_eq!(run(vec![]), 0);`,
        },
        {
          label: "Jumps back until the score is 100",
          code: `assert_eq!(run(vec![('+', 5), ('*', 3), ('<', 2), ('+', 1)]), 196);
    assert_eq!(run(vec![('+', 50), ('<', 1)]), 100);`,
        },
        {
          label: "Stops at an exclamation mark",
          code: `assert_eq!(run(vec![('+', 7), ('!', 0), ('+', 100)]), 7);`,
        },
        {
          label: "Ignores other letters",
          code: `assert_eq!(run(vec![('?', 9), ('+', 2), ('x', 3)]), 2);`,
        },
        {
          label: "Gives up on a program that never ends",
          code: `assert_eq!(run(vec![('+', -1), ('<', 1)]), -1);
    assert_eq!(run(vec![('+', 1), ('<', 0)]), -1);`,
        },
      ],
    },
  },
]
