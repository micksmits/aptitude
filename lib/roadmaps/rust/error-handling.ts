import type { Item } from "@/lib/roadmaps/types"

export const errorHandling: Item[] = [
  {
    kind: "lesson",
    slug: "when-there-is-nothing",
    title: "When there is nothing",
    steps: [
      {
        text: "Rust has no `null`. A function that may have no answer returns an `Option`. This one knows two codes, and gives `None` for all others.",
        code: `fn main() {
    println!("{:?}", discount("SUMMER"));
}

fn discount(code: &str) -> Option<u32> {
    match code {
        "SUMMER" => Some(20),
        "FRIEND" => Some(10),
        _ => None,
    }
}`,
        focus: [5, 7, 8, 9],
        seconds: 10,
      },
      {
        text: "You can't calculate with it right away. An `Option<u32>` isn't a number, so this doesn't compile. In JavaScript, you'd only notice a missing value later.",
        code: `fn main() {
    let percent = 100 - discount("SUMMER");
    println!("You pay {percent}%");
}

fn discount(code: &str) -> Option<u32> {
    match code {
        "SUMMER" => Some(20),
        "FRIEND" => Some(10),
        _ => None,
    }
}`,
        focus: [2],
        seconds: 10,
        fails: true,
      },
      {
        text: "`unwrap_or` gives the value inside, or your own value if there is none. It's like `??` in JavaScript. The code has a typo, so the discount is 0.",
        code: `fn main() {
    let percent = 100 - discount("SUMER").unwrap_or(0);
    println!("You pay {percent}%");
}

fn discount(code: &str) -> Option<u32> {
    match code {
        "SUMMER" => Some(20),
        "FRIEND" => Some(10),
        _ => None,
    }
}`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "`or` tries a second `Option` if the first one is `None`. Now you pay 90%.",
        code: `fn main() {
    let found = discount("SUMER").or(discount("FRIEND"));
    let percent = 100 - found.unwrap_or(0);
    println!("You pay {percent}%");
}

fn discount(code: &str) -> Option<u32> {
    match code {
        "SUMMER" => Some(20),
        "FRIEND" => Some(10),
        _ => None,
    }
}`,
        focus: [2, 3],
        seconds: 8,
      },
      {
        text: "`unwrap` takes the value out without a plan B. If it's `None`, the program panics: it stops with an error. Here it goes well, but only use it if you're sure.",
        code: `fn main() {
    let found = discount("SUMER").or(discount("FRIEND"));
    let percent = 100 - found.unwrap();
    println!("You pay {percent}%");
}

fn discount(code: &str) -> Option<u32> {
    match code {
        "SUMMER" => Some(20),
        "FRIEND" => Some(10),
        _ => None,
    }
}`,
        focus: [3],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "name-on-the-screen",
    title: "Name on the screen",
    assignment:
      "A game shows a name for every player: the nickname if there is one, otherwise the first name, and otherwise `Guest`.\n\n`shown_name` works for Ada, but the program panics on the next player. Fix it, so that it never panics. You don't need an `if` or a `match`.",
    starter: `fn main() {
    let nickname = Some(String::from("Countess"));
    let first_name = Some(String::from("Ada"));
    println!("{}", shown_name(nickname, first_name));
    println!("{}", shown_name(None, Some(String::from("Linus"))));
    println!("{}", shown_name(None, None));
}

fn shown_name(nickname: Option<String>, first_name: Option<String>) -> String {
    nickname.unwrap()
}
`,
    solution: `fn main() {
    let nickname = Some(String::from("Countess"));
    let first_name = Some(String::from("Ada"));
    println!("{}", shown_name(nickname, first_name));
    println!("{}", shown_name(None, Some(String::from("Linus"))));
    println!("{}", shown_name(None, None));
}

fn shown_name(nickname: Option<String>, first_name: Option<String>) -> String {
    nickname.or(first_name).unwrap_or(String::from("Guest"))
}
`,
    checks: {
      tests: [
        {
          label: "Prefers the nickname",
          code: `let name = shown_name(Some("Countess".into()), Some("Ada".into()));
    assert_eq!(name, "Countess");
    assert_eq!(shown_name(Some("Root".into()), None), "Root");`,
        },
        {
          label: "Uses the first name without a nickname",
          code: `assert_eq!(shown_name(None, Some("Linus".into())), "Linus");`,
        },
        {
          label: "Calls everyone else Guest",
          code: `assert_eq!(shown_name(None, None), "Guest");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "it-worked-or-it-did-not",
    title: "It worked or it didn't",
    steps: [
      {
        text: "`parse` turns a text into a number. `::<u32>` says which type you want. That can go wrong, so you get a `Result`. This one is `Ok(36)`.",
        code: `fn main() {
    let age = "36".parse::<u32>();
    println!("{age:?}");
}`,
        focus: [2, 3],
        seconds: 10,
      },
      {
        text: "If it fails, you get an `Err`. An `Option` only says that there's nothing. A `Result` also has something inside that tells you why: here, that a digit is invalid.",
        code: `fn main() {
    let age = "36 years".parse::<u32>();
    println!("{age:?}");
}`,
        focus: [2, 3],
        seconds: 11,
      },
      {
        text: "`Result` is an enum with two variants, so you can use `match`. Rust has no `try` and `catch`. An error is a normal value that you get back.",
        code: `fn main() {
    let age = "36 years".parse::<u32>();
    match age {
        Ok(age) => println!("Next year: {}", age + 1),
        Err(error) => println!("Sorry: {error}"),
    }
}`,
        focus: [3, 4, 5],
        seconds: 11,
      },
      {
        text: "`parse` is strict. `parseInt` in JavaScript stops at the first strange character, but Rust says no to spaces too. Use `trim` to remove those at both ends first.",
        code: `fn main() {
    let age = " 36 ".trim().parse::<u32>();
    match age {
        Ok(age) => println!("Next year: {}", age + 1),
        Err(error) => println!("Sorry: {error}"),
    }
}`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "If only one of the two matters, `if let` works as well.",
        code: `fn main() {
    let age = " 36 ".trim().parse::<u32>();
    if let Ok(age) = age {
        println!("Next year: {}", age + 1);
    }
}`,
        focus: [3, 4, 5],
        seconds: 6,
      },
      {
        text: "And you know most of the methods already. `unwrap_or`, `unwrap` and `or` do the same for a `Result`. `ok()` turns it into an `Option`, and throws the reason away.",
        code: `fn main() {
    let age = " 36 ".trim().parse::<u32>();
    println!("Next year: {}", age.unwrap_or(0) + 1);
}`,
        focus: [3],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "add-the-steps",
    title: "Add the steps",
    assignment:
      'Someone wrote down how many steps they took each day, but not very neatly. Fill in `add_steps`, which gives back the total of the days, and how many of them it couldn\'t read.\n\nFor `["4000", " 250 ", "forgot", ""]` that is `(4250, 2)`.\n\n- Spaces around a number are fine.\n- Anything else that isn\'t a `u32` counts as unreadable: an empty text, a word, a negative number, or `4.5`.',
    starter: `fn main() {
    let days = ["4000", " 250 ", "forgot", ""];
    println!("{:?}", add_steps(&days));
}

fn add_steps(days: &[&str]) -> (u32, u32) {
    todo!()
}
`,
    solution: `fn main() {
    let days = ["4000", " 250 ", "forgot", ""];
    println!("{:?}", add_steps(&days));
}

fn add_steps(days: &[&str]) -> (u32, u32) {
    let mut total = 0;
    let mut unreadable = 0;
    for day in days {
        match day.trim().parse::<u32>() {
            Ok(steps) => total += steps,
            Err(_) => unreadable += 1,
        }
    }
    (total, unreadable)
}
`,
    checks: {
      tests: [
        {
          label: "Adds the numbers",
          code: `assert_eq!(add_steps(&["4000", "250", "8"]), (4258, 0));`,
        },
        {
          label: "Allows spaces around a number",
          code: `assert_eq!(add_steps(&[" 250 ", "10  "]), (260, 0));`,
        },
        {
          label: "Counts what it can't read",
          code: `assert_eq!(add_steps(&["4000", "forgot", "", "12a"]), (4000, 3));
    assert_eq!(add_steps(&["-5", "4.5"]), (0, 2));`,
        },
        {
          label: "Knows that 0 steps is readable",
          code: `assert_eq!(add_steps(&["0", "7"]), (7, 0));`,
        },
        {
          label: "Works without days",
          code: `assert_eq!(add_steps(&[]), (0, 0));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "saying-what-went-wrong",
    title: "Saying what went wrong",
    steps: [
      {
        text: "Your own functions can return a `Result` too. First the type if it works, then the type of the error. Here, the error is a text.",
        code: `fn main() {
    println!("{:?}", pay(100, 30));
}

fn pay(balance: u32, price: u32) -> Result<u32, String> {
    if price > balance {
        return Err(String::from("Not enough money"));
    }
    Ok(balance - price)
}`,
        focus: [5, 7, 9],
        seconds: 10,
      },
      {
        text: "The caller sees in the type that it can fail. In JavaScript you'd have to read the whole function to find a `throw`.",
        code: `fn main() {
    match pay(100, 130) {
        Ok(left) => println!("{left} left"),
        Err(message) => println!("{message}"),
    }
}

fn pay(balance: u32, price: u32) -> Result<u32, String> {
    if price > balance {
        return Err(String::from("Not enough money"));
    }
    Ok(balance - price)
}`,
        focus: [2, 3, 4],
        seconds: 9,
      },
      {
        text: "Some calculations panic on bad numbers: a `u32` that gets below 0, or dividing by 0. `checked_sub` subtracts, but gives `None` in that case. You can match on that.",
        code: `fn main() {
    match pay(100, 130) {
        Ok(left) => println!("{left} left"),
        Err(message) => println!("{message}"),
    }
}

fn pay(balance: u32, price: u32) -> Result<u32, String> {
    match balance.checked_sub(price) {
        Some(left) => Ok(left),
        None => Err(String::from("Not enough money")),
    }
}`,
        focus: [9, 10, 11],
        seconds: 12,
      },
      {
        text: "So when do you panic yourself? If it can only happen through a mistake in your own code. A price of 0 is such a bug here. `panic!` stops the program.",
        code: `fn main() {
    match pay(100, 130) {
        Ok(left) => println!("{left} left"),
        Err(message) => println!("{message}"),
    }
}

fn pay(balance: u32, price: u32) -> Result<u32, String> {
    if price == 0 {
        panic!("Every product should have a price");
    }
    match balance.checked_sub(price) {
        Some(left) => Ok(left),
        None => Err(String::from("Not enough money")),
    }
}`,
        focus: [9, 10, 11],
        seconds: 11,
      },
      {
        text: "But a customer without enough money is normal, and so is a typo or a missing file. For those, return a `Result`, and let the caller decide what to do.",
        code: `fn main() {
    match pay(100, 130) {
        Ok(left) => println!("{left} left"),
        Err(message) => println!("{message}"),
    }
}

fn pay(balance: u32, price: u32) -> Result<u32, String> {
    if price == 0 {
        panic!("Every product should have a price");
    }
    match balance.checked_sub(price) {
        Some(left) => Ok(left),
        None => Err(String::from("Not enough money")),
    }
}`,
        focus: [2, 3, 4, 14],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "split-the-bill",
    title: "Split the bill",
    assignment:
      '`split` divides a restaurant bill, after a discount. It works for the first table, but it panics for the other two. Let it return a `Result` that is always useful:\n\n- `Err("The discount is too large")` if the discount is more than the total. If it\'s exactly the total, everyone pays 0.\n- `Err("Nobody is paying")` if there are 0 people.\n- If both are wrong, the discount goes first.\n\nEverything is in whole cents, and the cents that are left over don\'t matter.',
    starter: `fn main() {
    println!("{:?}", split(9000, 600, 4));
    println!("{:?}", split(9000, 600, 0));
    println!("{:?}", split(500, 600, 4));
}

fn split(total: u32, discount: u32, people: u32) -> Result<u32, String> {
    Ok((total - discount) / people)
}
`,
    solution: `fn main() {
    println!("{:?}", split(9000, 600, 4));
    println!("{:?}", split(9000, 600, 0));
    println!("{:?}", split(500, 600, 4));
}

fn split(total: u32, discount: u32, people: u32) -> Result<u32, String> {
    let Some(left) = total.checked_sub(discount) else {
        return Err(String::from("The discount is too large"));
    };
    if people == 0 {
        return Err(String::from("Nobody is paying"));
    }
    Ok(left / people)
}
`,
    checks: {
      tests: [
        {
          label: "Splits the bill",
          code: `assert_eq!(split(9000, 600, 4), Ok(2100));
    assert_eq!(split(1000, 0, 3), Ok(333));`,
        },
        {
          label: "Lets everyone pay 0 with a full discount",
          code: `assert_eq!(split(600, 600, 2), Ok(0));`,
        },
        {
          label: "Refuses a discount that is too large",
          code: `assert_eq!(split(500, 501, 4), Err("The discount is too large".into()));`,
        },
        {
          label: "Needs someone who pays",
          code: `assert_eq!(split(9000, 600, 0), Err("Nobody is paying".into()));`,
        },
        {
          label: "Looks at the discount first",
          code: `assert_eq!(split(500, 600, 0), Err("The discount is too large".into()));`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "set-the-alarm",
    title: "Set the alarm",
    assignment:
      "Fill in `alarm`. It reads a time like `7:30`, and gives back how many minutes after midnight that is: `Ok(450)`.\n\nIf something is wrong, the error says what:\n\n- `7.30` gives `There is no colon`\n- `7:3o` gives `Not a number: 3o`, with the part that is wrong. If both parts are wrong, take the hours.\n- `24:00` gives `No such hour: 24`\n- `7:60` gives `No such minute: 60`\n\nThe checks go in this order, so `99:xx` gives `Not a number: xx`. You don't have to deal with spaces, or with minutes of one digit: `7:5` is just five past seven.\n\n`time.split_once(':')` splits a text in two, and gives an `Option` with a tuple.",
    starter: `fn main() {
    for time in ["7:30", "7.30", "7:3o", "24:00"] {
        println!("{:?}", alarm(time));
    }
}

fn alarm(time: &str) -> Result<u32, String> {
    todo!()
}
`,
    solution: `fn main() {
    for time in ["7:30", "7.30", "7:3o", "24:00"] {
        println!("{:?}", alarm(time));
    }
}

fn alarm(time: &str) -> Result<u32, String> {
    let Some((hours, minutes)) = time.split_once(':') else {
        return Err(String::from("There is no colon"));
    };
    let Ok(hours) = hours.parse::<u32>() else {
        return Err(format!("Not a number: {hours}"));
    };
    let Ok(minutes) = minutes.parse::<u32>() else {
        return Err(format!("Not a number: {minutes}"));
    };
    if hours > 23 {
        return Err(format!("No such hour: {hours}"));
    }
    if minutes > 59 {
        return Err(format!("No such minute: {minutes}"));
    }
    Ok(hours * 60 + minutes)
}
`,
    checks: {
      tests: [
        {
          label: "Reads a time",
          code: `assert_eq!(alarm("7:30"), Ok(450));
    assert_eq!(alarm("0:00"), Ok(0));
    assert_eq!(alarm("23:59"), Ok(1439));`,
        },
        {
          label: "Needs a colon",
          code: `assert_eq!(alarm("7.30"), Err("There is no colon".into()));
    assert_eq!(alarm(""), Err("There is no colon".into()));`,
        },
        {
          label: "Says which part isn't a number",
          code: `assert_eq!(alarm("7:3o"), Err("Not a number: 3o".into()));
    assert_eq!(alarm("x:y"), Err("Not a number: x".into()));
    assert_eq!(alarm("7:"), Err("Not a number: ".into()));`,
        },
        {
          label: "Knows which times exist",
          code: `assert_eq!(alarm("24:00"), Err("No such hour: 24".into()));
    assert_eq!(alarm("7:60"), Err("No such minute: 60".into()));
    assert_eq!(alarm("24:60"), Err("No such hour: 24".into()));`,
        },
        {
          label: "Checks everything in the right order",
          code: `assert_eq!(alarm("99:xx"), Err("Not a number: xx".into()));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-question-mark",
    title: "The question mark",
    steps: [
      {
        text: "Often you can't do anything about an error, except give it to your caller. Here we do that for both texts. It works, but it's a lot of code.",
        code: `use std::num::ParseIntError;

fn main() {
    println!("{:?}", area("4", "x"));
}

fn area(w: &str, h: &str) -> Result<u32, ParseIntError> {
    let width: u32 = match w.parse() {
        Ok(number) => number,
        Err(error) => return Err(error),
    };
    let height: u32 = match h.parse() {
        Ok(number) => number,
        Err(error) => return Err(error),
    };
    Ok(width * height)
}`,
        focus: [8, 9, 10, 11, 12, 13, 14, 15],
        seconds: 11,
      },
      {
        text: "`?` does exactly that. With `Ok`, you get the value inside, and the code goes on. With `Err`, the function returns that error right away.",
        code: `use std::num::ParseIntError;

fn main() {
    println!("{:?}", area("4", "x"));
}

fn area(w: &str, h: &str) -> Result<u32, ParseIntError> {
    let width: u32 = w.parse()?;
    let height: u32 = match h.parse() {
        Ok(number) => number,
        Err(error) => return Err(error),
    };
    Ok(width * height)
}`,
        focus: [8],
        seconds: 11,
      },
      {
        text: "With both, only the interesting part is left. And you can still see every place where the function may stop.",
        code: `use std::num::ParseIntError;

fn main() {
    println!("{:?}", area("4", "x"));
}

fn area(w: &str, h: &str) -> Result<u32, ParseIntError> {
    let width: u32 = w.parse()?;
    let height: u32 = h.parse()?;
    Ok(width * height)
}`,
        focus: [8, 9, 10],
        seconds: 8,
      },
      {
        text: "`?` returns an error, so the function has to return a `Result` itself. `main` returns nothing here, and this doesn't compile.",
        code: `use std::num::ParseIntError;

fn main() {
    let size = area("4", "5")?;
    println!("{size}");
}

fn area(w: &str, h: &str) -> Result<u32, ParseIntError> {
    let width: u32 = w.parse()?;
    let height: u32 = h.parse()?;
    Ok(width * height)
}`,
        focus: [3, 4],
        seconds: 9,
        fails: true,
      },
      {
        text: "But `main` can return one too. `()` is Rust's word for nothing, so `Ok(())` means: it worked, and there's no value. After an `Err`, the program prints it and ends as failed.",
        code: `use std::num::ParseIntError;

fn main() -> Result<(), ParseIntError> {
    let size = area("4", "5")?;
    println!("{size}");
    Ok(())
}

fn area(w: &str, h: &str) -> Result<u32, ParseIntError> {
    let width: u32 = w.parse()?;
    let height: u32 = h.parse()?;
    Ok(width * height)
}`,
        focus: [3, 4, 6],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-boss-of-the-boss",
    title: "The boss of the boss",
    assignment:
      "`?` also works on an `Option`, in a function that returns an `Option`. With `None`, the function returns `None` right away.\n\nEveryone in this company has a boss, except the person at the top. `boss` is the place of that person in the list. Fill in `top_boss`, which gives the name of the boss of someone's boss. You get the place of that someone.\n\n- If there is no boss, or the boss has no boss, the answer is `None`.\n- The list isn't always right. A place that doesn't exist also gives `None`, for the person you ask about and for every boss.\n\n`people.get(place)` gives an `Option` with a reference, where `people[place]` would panic.",
    starter: `struct Person {
    name: String,
    boss: Option<usize>,
}

fn main() {
    let people = vec![
        Person { name: String::from("Grace"), boss: None },
        Person { name: String::from("Ada"), boss: Some(0) },
        Person { name: String::from("Linus"), boss: Some(1) },
    ];
    println!("{:?}", top_boss(&people, 2));
    println!("{:?}", top_boss(&people, 1));
}

fn top_boss(people: &[Person], place: usize) -> Option<&String> {
    todo!()
}
`,
    solution: `struct Person {
    name: String,
    boss: Option<usize>,
}

fn main() {
    let people = vec![
        Person { name: String::from("Grace"), boss: None },
        Person { name: String::from("Ada"), boss: Some(0) },
        Person { name: String::from("Linus"), boss: Some(1) },
    ];
    println!("{:?}", top_boss(&people, 2));
    println!("{:?}", top_boss(&people, 1));
}

fn top_boss(people: &[Person], place: usize) -> Option<&String> {
    let person = people.get(place)?;
    let boss = people.get(person.boss?)?;
    let top = people.get(boss.boss?)?;
    Some(&top.name)
}
`,
    checks: {
      tests: [
        {
          label: "Finds the boss of the boss",
          code: `let people = [("Grace", None), ("Ada", Some(0)), ("Linus", Some(1)), ("Alan", Some(2))]
        .map(|(name, boss)| Person { name: name.into(), boss });
    assert_eq!(top_boss(&people, 2), Some(&String::from("Grace")));
    assert_eq!(top_boss(&people, 3), Some(&String::from("Ada")));`,
        },
        {
          label: "Gives None near the top",
          code: `let people = [("Grace", None), ("Ada", Some(0))]
        .map(|(name, boss)| Person { name: name.into(), boss });
    assert_eq!(top_boss(&people, 0), None);
    assert_eq!(top_boss(&people, 1), None);`,
        },
        {
          label: "Survives a place that doesn't exist",
          code: `let people = [("Grace", Some(8)), ("Ada", Some(0))]
        .map(|(name, boss)| Person { name: name.into(), boss });
    assert_eq!(top_boss(&people, 0), None);
    assert_eq!(top_boss(&people, 1), None);
    assert_eq!(top_boss(&people, 2), None);
    assert_eq!(top_boss(&[], 0), None);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "errors-with-a-type",
    title: "Errors with a type",
    steps: [
      {
        text: "A text is fine to show, but hard to work with. Code that wants to know what went wrong would have to compare sentences.",
        code: `fn main() {
    println!("{:?}", order(5, 3));
}

fn order(amount: u32, stock: u32) -> Result<u32, String> {
    if stock == 0 {
        return Err(String::from("Sold out"));
    }
    if amount > stock {
        return Err(String::from("Not enough left"));
    }
    Ok(stock - amount)
}`,
        focus: [7, 10],
        seconds: 9,
      },
      {
        text: "So most Rust code uses an enum, with a variant for everything that can go wrong. `derive(Debug)` makes sure that `{:?}` can print it.",
        code: `#[derive(Debug)]
enum OrderError {
    SoldOut,
    NotEnough,
}

fn main() {
    println!("{:?}", order(5, 3));
}

fn order(amount: u32, stock: u32) -> Result<u32, OrderError> {
    if stock == 0 {
        return Err(OrderError::SoldOut);
    }
    if amount > stock {
        return Err(OrderError::NotEnough);
    }
    Ok(stock - amount)
}`,
        focus: [1, 2, 3, 4, 5, 11, 13, 16],
        seconds: 11,
      },
      {
        text: "A variant can hold data. Now the error also says how many are left, and the caller doesn't have to look that up.",
        code: `#[derive(Debug)]
enum OrderError {
    SoldOut,
    NotEnough { left: u32 },
}

fn main() {
    println!("{:?}", order(5, 3));
}

fn order(amount: u32, stock: u32) -> Result<u32, OrderError> {
    if stock == 0 {
        return Err(OrderError::SoldOut);
    }
    if amount > stock {
        return Err(OrderError::NotEnough { left: stock });
    }
    Ok(stock - amount)
}`,
        focus: [4, 16],
        seconds: 9,
      },
      {
        text: "The caller can react to one kind of error, and order the last 3 instead. `catch` in TypeScript gives you an `unknown`. Here, the compiler knows every error that is possible.",
        code: `#[derive(Debug)]
enum OrderError {
    SoldOut,
    NotEnough { left: u32 },
}

fn main() {
    if let Err(OrderError::NotEnough { left }) = order(5, 3) {
        println!("{:?}", order(left, 3));
    }
}

fn order(amount: u32, stock: u32) -> Result<u32, OrderError> {
    if stock == 0 {
        return Err(OrderError::SoldOut);
    }
    if amount > stock {
        return Err(OrderError::NotEnough { left: stock });
    }
    Ok(stock - amount)
}`,
        focus: [8, 9],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "reserve-a-seat",
    title: "Reserve a seat",
    assignment:
      "Fill in `reserve`. It puts a name on a seat in a small theater. A seat is `None` if it's free, and otherwise it has the name of the person who sits there.\n\n- Without a name, it's `NoName`. A name with only spaces is no name either.\n- A seat that doesn't exist is `NoSuchSeat`, with how many seats there are.\n- A seat that isn't free is `Taken`, with the name of the person who has it.\n\nCheck them in this order. If it works, return `Ok(())`. After an error, all seats are still the same.\n\n`name.trim()` removes the spaces around a text. The name on the seat should be without them. And `is_empty()` tells you if a text is empty.",
    starter: `#[derive(Debug, PartialEq)]
enum SeatError {
    NoName,
    NoSuchSeat { seats: usize },
    Taken { by: String },
}

fn main() {
    let mut seats = vec![None, Some(String::from("Ada"))];
    println!("{:?}", reserve(&mut seats, 0, "Linus"));
    println!("{:?}", reserve(&mut seats, 1, "Linus"));
    println!("{seats:?}");
}

fn reserve(
    seats: &mut Vec<Option<String>>,
    place: usize,
    name: &str,
) -> Result<(), SeatError> {
    todo!()
}
`,
    solution: `#[derive(Debug, PartialEq)]
enum SeatError {
    NoName,
    NoSuchSeat { seats: usize },
    Taken { by: String },
}

fn main() {
    let mut seats = vec![None, Some(String::from("Ada"))];
    println!("{:?}", reserve(&mut seats, 0, "Linus"));
    println!("{:?}", reserve(&mut seats, 1, "Linus"));
    println!("{seats:?}");
}

fn reserve(
    seats: &mut Vec<Option<String>>,
    place: usize,
    name: &str,
) -> Result<(), SeatError> {
    let name = name.trim();
    if name.is_empty() {
        return Err(SeatError::NoName);
    }
    match seats.get(place) {
        None => Err(SeatError::NoSuchSeat { seats: seats.len() }),
        Some(Some(by)) => Err(SeatError::Taken { by: by.clone() }),
        Some(None) => {
            seats[place] = Some(String::from(name));
            Ok(())
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Puts the name on a free seat",
          code: `let mut seats = vec![None, None];
    assert_eq!(reserve(&mut seats, 1, " Ada "), Ok(()));
    assert_eq!(seats, [None, Some(String::from("Ada"))]);`,
        },
        {
          label: "Says who has the seat",
          code: `let mut seats = vec![Some(String::from("Ada"))];
    let taken = SeatError::Taken { by: String::from("Ada") };
    assert_eq!(reserve(&mut seats, 0, "Linus"), Err(taken));
    assert_eq!(seats, [Some(String::from("Ada"))]);`,
        },
        {
          label: "Knows which seats exist",
          code: `let mut seats = vec![None, None];
    let error = Err(SeatError::NoSuchSeat { seats: 2 });
    assert_eq!(reserve(&mut seats, 2, "Ada"), error);
    assert_eq!(seats, [None, None]);`,
        },
        {
          label: "Needs a name, before anything else",
          code: `let mut seats = vec![None];
    assert_eq!(reserve(&mut seats, 0, ""), Err(SeatError::NoName));
    assert_eq!(reserve(&mut seats, 0, "   "), Err(SeatError::NoName));
    assert_eq!(reserve(&mut seats, 9, ""), Err(SeatError::NoName));
    assert_eq!(seats, [None]);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "errors-you-can-read",
    title: "Errors you can read",
    steps: [
      {
        text: "An error can be a struct as well. `{:?}` shows it the way you wrote it in the code. That's for programmers, not for users.",
        code: `#[derive(Debug)]
struct TooMany {
    left: u32,
}

fn main() {
    let error = TooMany { left: 2 };
    println!("{error:?}");
}`,
        focus: [1, 8],
        seconds: 9,
      },
      {
        text: "`{error}` is for users. But Rust can't know which sentence you want to show, so this doesn't compile.",
        code: `#[derive(Debug)]
struct TooMany {
    left: u32,
}

fn main() {
    let error = TooMany { left: 2 };
    println!("{error}");
}`,
        focus: [8],
        seconds: 8,
        fails: true,
      },
      {
        text: "You say so with `Display`. That's a trait: a promise that a type has certain functions. Traits get their own topic. For now, copy this shape. Only the `write!` line is yours.",
        code: `use std::fmt;

#[derive(Debug)]
struct TooMany {
    left: u32,
}

impl fmt::Display for TooMany {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "only {} left", self.left)
    }
}

fn main() {
    let error = TooMany { left: 2 };
    println!("{error}");
}`,
        focus: [1, 8, 9, 10, 11, 12],
        seconds: 14,
      },
      {
        text: "`write!` works like `println!`, but writes to `f`. It gives back a `Result`, and `fmt` returns that. So there is no semicolon behind it.",
        code: `use std::fmt;

#[derive(Debug)]
struct TooMany {
    left: u32,
}

impl fmt::Display for TooMany {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "only {} left", self.left)
    }
}

fn main() {
    let error = TooMany { left: 2 };
    println!("{error}");
}`,
        focus: [9, 10],
        seconds: 10,
      },
      {
        text: "With this line, it officially is an error. It needs `Debug` and `Display`, and the braces can stay empty. Other code can now treat it like any other error. You'll soon see why that's useful.",
        code: `use std::fmt;

#[derive(Debug)]
struct TooMany {
    left: u32,
}

impl fmt::Display for TooMany {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "only {} left", self.left)
    }
}

impl std::error::Error for TooMany {}

fn main() {
    let error = TooMany { left: 2 };
    println!("{error}");
}`,
        focus: [3, 8, 14],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "choose-a-password",
    title: "Choose a password",
    assignment:
      "A website checks new passwords. Make three things.\n\n**`check`** returns the first problem it finds, in this order:\n\n- `TooShort` if there are fewer than 8 characters, with how many are missing.\n- `NotAllowed` for a space, or for a `/`. It has the character that is wrong, and if there are more, the first one.\n- `NoDigit` if there is no digit in it.\n\n**`Display`** shows them like this:\n\n- `add 3 more characters`, but `add 1 more character`\n- `you can't use '/'`\n- `add a digit`\n\n**`Error`** makes it official, just like in the lesson.\n\nLoop over `password.chars()` to see every character. `password.chars().count()` is how many there are, and that isn't always the same as `password.len()`: an `é` counts as 2 there. `letter.is_ascii_digit()` tells you if a character is a digit.",
    starter: `use std::fmt;

#[derive(Debug, PartialEq)]
enum PasswordError {
    TooShort { missing: usize },
    NotAllowed(char),
    NoDigit,
}

impl fmt::Display for PasswordError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        todo!()
    }
}

fn main() {
    for password in ["hello", "hello/world", "hello world 1", "hell0world"] {
        match check(password) {
            Ok(()) => println!("{password}: fine"),
            Err(error) => println!("{password}: {error}"),
        }
    }
}

fn check(password: &str) -> Result<(), PasswordError> {
    todo!()
}
`,
    solution: `use std::fmt;

#[derive(Debug, PartialEq)]
enum PasswordError {
    TooShort { missing: usize },
    NotAllowed(char),
    NoDigit,
}

impl fmt::Display for PasswordError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            PasswordError::TooShort { missing: 1 } => {
                write!(f, "add 1 more character")
            }
            PasswordError::TooShort { missing } => {
                write!(f, "add {missing} more characters")
            }
            PasswordError::NotAllowed(letter) => {
                write!(f, "you can't use '{letter}'")
            }
            PasswordError::NoDigit => write!(f, "add a digit"),
        }
    }
}

impl std::error::Error for PasswordError {}

fn main() {
    for password in ["hello", "hello/world", "hello world 1", "hell0world"] {
        match check(password) {
            Ok(()) => println!("{password}: fine"),
            Err(error) => println!("{password}: {error}"),
        }
    }
}

fn check(password: &str) -> Result<(), PasswordError> {
    let length = password.chars().count();
    if length < 8 {
        return Err(PasswordError::TooShort { missing: 8 - length });
    }
    let mut has_digit = false;
    for letter in password.chars() {
        if letter == ' ' || letter == '/' {
            return Err(PasswordError::NotAllowed(letter));
        }
        if letter.is_ascii_digit() {
            has_digit = true;
        }
    }
    if has_digit { Ok(()) } else { Err(PasswordError::NoDigit) }
}
`,
    checks: {
      tests: [
        {
          label: "Accepts a good password",
          code: `assert_eq!(check("hell0world"), Ok(()));
    assert_eq!(check("1234567é"), Ok(()));`,
        },
        {
          label: "Counts the missing characters",
          code: `assert_eq!(check("abc/1"), Err(PasswordError::TooShort { missing: 3 }));
    assert_eq!(check("ééééé77"), Err(PasswordError::TooShort { missing: 1 }));
    assert_eq!(check(""), Err(PasswordError::TooShort { missing: 8 }));`,
        },
        {
          label: "Finds the first wrong character, or a missing digit",
          code: `assert_eq!(check("hello/big world"), Err(PasswordError::NotAllowed('/')));
    assert_eq!(check("hello big/world1"), Err(PasswordError::NotAllowed(' ')));
    assert_eq!(check("helloworld"), Err(PasswordError::NoDigit));`,
        },
        {
          label: "Shows errors people can read",
          code: `let one = PasswordError::TooShort { missing: 1 };
    let three = PasswordError::TooShort { missing: 3 };
    assert_eq!(one.to_string(), "add 1 more character");
    assert_eq!(three.to_string(), "add 3 more characters");
    assert_eq!(PasswordError::NotAllowed('/').to_string(), "you can't use '/'");
    assert_eq!(PasswordError::NoDigit.to_string(), "add a digit");`,
        },
        {
          label: "Is an official error",
          code: `let error: Box<dyn std::error::Error> = Box::new(PasswordError::NoDigit);
    assert_eq!(error.to_string(), "add a digit");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "one-kind-of-error",
    title: "One kind of error",
    steps: [
      {
        text: "This reads the age from a line like `Ada:36`. `split_once` gives an `Option`, but the function returns a `Result`. So `?` doesn't fit here, and this doesn't compile.",
        code: `#[derive(Debug)]
enum LineError {
    NoColon,
}

fn main() {
    println!("{:?}", read_age("Ada:x"));
}

fn read_age(line: &str) -> Result<&str, LineError> {
    let parts = line.split_once(':');
    let (_, age) = parts?;
    Ok(age)
}`,
        focus: [11, 12],
        seconds: 12,
        fails: true,
      },
      {
        text: "`ok_or` turns an `Option` into a `Result`. You say which error belongs to `None`. After that, `?` works.",
        code: `#[derive(Debug)]
enum LineError {
    NoColon,
}

fn main() {
    println!("{:?}", read_age("Ada:x"));
}

fn read_age(line: &str) -> Result<&str, LineError> {
    let parts = line.split_once(':');
    let (_, age) = parts.ok_or(LineError::NoColon)?;
    Ok(age)
}`,
        focus: [12],
        seconds: 9,
      },
      {
        text: "Now the age should be a number. But `parse` has its own kind of error, a `ParseIntError`, and we promised a `LineError`. This doesn't compile either.",
        code: `#[derive(Debug)]
enum LineError {
    NoColon,
    BadAge,
}

fn main() {
    println!("{:?}", read_age("Ada:x"));
}

fn read_age(line: &str) -> Result<u32, LineError> {
    let parts = line.split_once(':');
    let (_, age) = parts.ok_or(LineError::NoColon)?;
    let age = age.parse()?;
    Ok(age)
}`,
        focus: [11, 14],
        seconds: 10,
        fails: true,
      },
      {
        text: "`map_err` changes the error, and leaves an `Ok` alone. It wants a function. `|error| ...` is a closure, Rust's arrow function, with the parameters between bars. `_` means we don't use it.",
        code: `#[derive(Debug)]
enum LineError {
    NoColon,
    BadAge,
}

fn main() {
    println!("{:?}", read_age("Ada:x"));
}

fn read_age(line: &str) -> Result<u32, LineError> {
    let parts = line.split_once(':');
    let (_, age) = parts.ok_or(LineError::NoColon)?;
    let age = age.parse().map_err(|_| LineError::BadAge)?;
    Ok(age)
}`,
        focus: [14],
        seconds: 14,
      },
      {
        text: "You can keep the original error inside your own. Then nobody loses the reason.",
        code: `#[derive(Debug)]
enum LineError {
    NoColon,
    BadAge(std::num::ParseIntError),
}

fn main() {
    println!("{:?}", read_age("Ada:x"));
}

fn read_age(line: &str) -> Result<u32, LineError> {
    let parts = line.split_once(':');
    let (_, age) = parts.ok_or(LineError::NoColon)?;
    let age = age.parse().map_err(|e| LineError::BadAge(e))?;
    Ok(age)
}`,
        focus: [4, 14],
        seconds: 9,
      },
      {
        text: "`LineError::BadAge` is already a function that takes an error and wraps it. So you can also pass it without a closure.",
        code: `#[derive(Debug)]
enum LineError {
    NoColon,
    BadAge(std::num::ParseIntError),
}

fn main() {
    println!("{:?}", read_age("Ada:x"));
}

fn read_age(line: &str) -> Result<u32, LineError> {
    let parts = line.split_once(':');
    let (_, age) = parts.ok_or(LineError::NoColon)?;
    let age = age.parse().map_err(LineError::BadAge)?;
    Ok(age)
}`,
        focus: [14],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "read-a-recipe",
    title: "Read a recipe",
    assignment:
      "Fill in `read`. It reads one line of a recipe, like `200 g flour`: an amount, a unit, and what it is.\n\n- An empty line, or one with only spaces, is `Empty`.\n- If the amount isn't a `u32`, it's `BadAmount`, with the text that was there and the error of `parse`.\n- If there's nothing behind the amount, it's `NoUnit`. If there's nothing behind the unit, it's `NoName`.\n\nCheck from left to right. So `some` is a `BadAmount`, and not a `NoUnit`. A name can be more than one word: `2 tsp baking powder`.\n\n`line.split_whitespace()` gives you the words. Put it in a `let mut words`, and call `words.next()` for each word. It gives an `Option`: `None` if there are no more. After that, `words.collect::<Vec<&str>>().join(\" \")` gives all words that are left as one text.",
    starter: `use std::num::ParseIntError;

#[derive(Debug, PartialEq)]
struct Ingredient {
    amount: u32,
    unit: String,
    name: String,
}

#[derive(Debug, PartialEq)]
enum LineError {
    Empty,
    BadAmount { text: String, error: ParseIntError },
    NoUnit,
    NoName,
}

fn main() {
    for line in ["200 g flour", "some salt", "3 cups", "2 tsp baking powder"] {
        println!("{:?}", read(line));
    }
}

fn read(line: &str) -> Result<Ingredient, LineError> {
    todo!()
}
`,
    solution: `use std::num::ParseIntError;

#[derive(Debug, PartialEq)]
struct Ingredient {
    amount: u32,
    unit: String,
    name: String,
}

#[derive(Debug, PartialEq)]
enum LineError {
    Empty,
    BadAmount { text: String, error: ParseIntError },
    NoUnit,
    NoName,
}

fn main() {
    for line in ["200 g flour", "some salt", "3 cups", "2 tsp baking powder"] {
        println!("{:?}", read(line));
    }
}

fn read(line: &str) -> Result<Ingredient, LineError> {
    let mut words = line.split_whitespace();
    let text = words.next().ok_or(LineError::Empty)?;
    let amount = text.parse().map_err(|error| LineError::BadAmount {
        text: String::from(text),
        error,
    })?;
    let unit = words.next().ok_or(LineError::NoUnit)?;
    let name = words.collect::<Vec<&str>>().join(" ");
    if name.is_empty() {
        return Err(LineError::NoName);
    }
    Ok(Ingredient { amount, unit: String::from(unit), name })
}
`,
    checks: {
      tests: [
        {
          label: "Reads an ingredient",
          code: `let flour = Ingredient { amount: 200, unit: "g".into(), name: "flour".into() };
    assert_eq!(read("200 g flour"), Ok(flour));`,
        },
        {
          label: "Allows names of more words",
          code: `let powder =
        Ingredient { amount: 2, unit: "tsp".into(), name: "baking powder".into() };
    assert_eq!(read("  2 tsp  baking powder "), Ok(powder));`,
        },
        {
          label: "Keeps the text and the error of a bad amount",
          code: `let bad = |text: &str| {
        let error = text.parse::<u32>().unwrap_err();
        Err(LineError::BadAmount { text: text.into(), error })
    };
    assert_eq!(read("some salt"), bad("some"));
    assert_eq!(read("some"), bad("some"));
    assert_eq!(read("-1 g salt"), bad("-1"));
    assert_eq!(read("99999999999 g salt"), bad("99999999999"));`,
        },
        {
          label: "Says what is missing",
          code: `assert_eq!(read("3"), Err(LineError::NoUnit));
    assert_eq!(read("3 cups"), Err(LineError::NoName));
    assert_eq!(read(""), Err(LineError::Empty));
    assert_eq!(read("   "), Err(LineError::Empty));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "errors-that-convert-themselves",
    title: "Errors that convert themselves",
    steps: [
      {
        text: "Here we use `map_err` again, to put the error of `parse` in our own type. If a function does that five times, it gets in the way.",
        code: `use std::num::ParseIntError;

#[derive(Debug)]
struct BadAge(ParseIntError);

fn main() {
    println!("{:?}", next_age("thirty"));
}

fn next_age(text: &str) -> Result<u32, BadAge> {
    let age: u32 = text.parse().map_err(BadAge)?;
    Ok(age + 1)
}`,
        focus: [4, 11],
        seconds: 9,
      },
      {
        text: "So you can tell Rust once how to do it, with the trait `From`. Read it as: a `BadAge` can be made from a `ParseIntError`. `from` does the work.",
        code: `use std::num::ParseIntError;

#[derive(Debug)]
struct BadAge(ParseIntError);

impl From<ParseIntError> for BadAge {
    fn from(error: ParseIntError) -> BadAge {
        BadAge(error)
    }
}

fn main() {
    println!("{:?}", next_age("thirty"));
}

fn next_age(text: &str) -> Result<u32, BadAge> {
    let age: u32 = text.parse().map_err(BadAge)?;
    Ok(age + 1)
}`,
        focus: [6, 7, 8, 9, 10],
        seconds: 11,
      },
      {
        text: "`?` does more than return an error. It calls `from` first, if the types are different. So `map_err` can go, and the result is the same.",
        code: `use std::num::ParseIntError;

#[derive(Debug)]
struct BadAge(ParseIntError);

impl From<ParseIntError> for BadAge {
    fn from(error: ParseIntError) -> BadAge {
        BadAge(error)
    }
}

fn main() {
    println!("{:?}", next_age("thirty"));
}

fn next_age(text: &str) -> Result<u32, BadAge> {
    let age: u32 = text.parse()?;
    Ok(age + 1)
}`,
        focus: [17],
        seconds: 10,
      },
      {
        text: "Don't you care which error it is? `Box<dyn Error>` can hold any official error, and `?` puts it in there. A `Box` is a value on the heap, and `dyn Error` means: some type that is an error.",
        code: `use std::error::Error;

fn main() {
    println!("{:?}", next_age("thirty"));
}

fn next_age(text: &str) -> Result<u32, Box<dyn Error>> {
    let age: u32 = text.parse()?;
    Ok(age + 1)
}`,
        focus: [1, 7, 8],
        seconds: 13,
      },
      {
        text: "Even a text can become one, with `into`. It's handy in a small program. But the caller can't easily match on what went wrong, so for code that others use, an enum is better.",
        code: `use std::error::Error;

fn main() {
    println!("{:?}", next_age("150"));
}

fn next_age(text: &str) -> Result<u32, Box<dyn Error>> {
    let age: u32 = text.parse()?;
    if age > 130 {
        return Err("that is too old".into());
    }
    Ok(age + 1)
}`,
        focus: [9, 10, 11],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "top-up-the-card",
    title: "Top up the card",
    assignment:
      "You can put money on a bus card with a machine. `top_up` gets the balance and what someone typed, and gives the new balance. It's finished, and you don't have to change it. But it doesn't compile, because the two functions it calls have different errors.\n\n- Fill in `CardError`, so that it can hold both. Call the variants `Typo` and `Refused`.\n- Write what `?` needs to turn each of them into a `CardError`.\n- Give `CardError` a `Display`. A typo shows `please type a number`. When it's refused, it shows the amount, and the most you can still add: `50 is too much, you can add 20`.\n\nThere can be at most 100 on a card.",
    starter: `use std::num::ParseIntError;

#[derive(Debug, PartialEq)]
struct TooMuch {
    amount: u32,
    room: u32,
}

#[derive(Debug, PartialEq)]
enum CardError {}

fn main() {
    println!("{:?}", top_up(80, "15"));
    println!("{:?}", top_up(80, "50"));
    println!("{:?}", top_up(80, "a lot"));
}

fn top_up(balance: u32, typed: &str) -> Result<u32, CardError> {
    let amount = read(typed)?;
    let balance = add(balance, amount)?;
    Ok(balance)
}

fn read(typed: &str) -> Result<u32, ParseIntError> {
    typed.trim().parse()
}

fn add(balance: u32, amount: u32) -> Result<u32, TooMuch> {
    let room = 100 - balance;
    if amount > room {
        return Err(TooMuch { amount, room });
    }
    Ok(balance + amount)
}
`,
    solution: `use std::fmt;
use std::num::ParseIntError;

#[derive(Debug, PartialEq)]
struct TooMuch {
    amount: u32,
    room: u32,
}

#[derive(Debug, PartialEq)]
enum CardError {
    Typo(ParseIntError),
    Refused(TooMuch),
}

impl From<ParseIntError> for CardError {
    fn from(error: ParseIntError) -> CardError {
        CardError::Typo(error)
    }
}

impl From<TooMuch> for CardError {
    fn from(error: TooMuch) -> CardError {
        CardError::Refused(error)
    }
}

impl fmt::Display for CardError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            CardError::Typo(_) => write!(f, "please type a number"),
            CardError::Refused(TooMuch { amount, room }) => {
                write!(f, "{amount} is too much, you can add {room}")
            }
        }
    }
}

fn main() {
    println!("{:?}", top_up(80, "15"));
    println!("{:?}", top_up(80, "50"));
    println!("{:?}", top_up(80, "a lot"));
}

fn top_up(balance: u32, typed: &str) -> Result<u32, CardError> {
    let amount = read(typed)?;
    let balance = add(balance, amount)?;
    Ok(balance)
}

fn read(typed: &str) -> Result<u32, ParseIntError> {
    typed.trim().parse()
}

fn add(balance: u32, amount: u32) -> Result<u32, TooMuch> {
    let room = 100 - balance;
    if amount > room {
        return Err(TooMuch { amount, room });
    }
    Ok(balance + amount)
}
`,
    checks: {
      tests: [
        {
          label: "Puts money on the card",
          code: `assert_eq!(top_up(80, "15"), Ok(95));
    assert_eq!(top_up(80, "20"), Ok(100));`,
        },
        {
          label: "Keeps the original error of a typo",
          code: `let error = "a lot".parse::<u32>().unwrap_err();
    assert_eq!(top_up(80, "a lot"), Err(CardError::Typo(error)));`,
        },
        {
          label: "Keeps the details if it's too much",
          code: `let error = TooMuch { amount: 50, room: 20 };
    assert_eq!(top_up(80, "50"), Err(CardError::Refused(error)));`,
        },
        {
          label: "Shows errors people can read",
          code: `let message = |typed| top_up(80, typed).unwrap_err().to_string();
    assert_eq!(message("a lot"), "please type a number");
    assert_eq!(message("50"), "50 is too much, you can add 20");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "bank-statement",
    title: "Bank statement",
    assignment:
      "The last one. You read a whole bank statement, with one action on each line:\n\n```\n# January\nin 200\nout 45\n\nout 30\n```\n\nFill in `balance`. It starts at 0, does everything from top to bottom, and returns what is left: `Ok(125)`. Skip empty lines, lines with only spaces, and lines that start with `#`.\n\nIt stops at the first problem, and returns a `StatementError` with the number of the line, counting from 1. **Skipped lines count too.** These are the problems, in the order you check them:\n\n- `UnknownAction` if the first word isn't `in` or `out`, with that word.\n- `NoAmount` if there's nothing behind it.\n- `BadAmount` if the amount isn't a `u32`, with the error of `parse`.\n- `TooLittle` if you take out more than there is, with how much you are short.\n\nAlso write `Display` for both, so that you see messages like these:\n\n```\nline 3: I don't know 'give'\nline 3: there is no amount\nline 3: invalid digit found in string\nline 3: you are 25 short\n```\n\nThe third one is what the error of `parse` says by itself. Every balance fits in a `u32`, and you can ignore anything behind the amount.\n\n`text.lines()` gives you all the lines to loop over. Think about which part knows the line number, and which part doesn't need it. A function of your own for one line makes this a lot easier.",
    starter: `use std::fmt;
use std::num::ParseIntError;

#[derive(Debug, PartialEq)]
enum Problem {
    UnknownAction(String),
    NoAmount,
    BadAmount(ParseIntError),
    TooLittle { short: u32 },
}

#[derive(Debug, PartialEq)]
struct StatementError {
    line: usize,
    problem: Problem,
}

impl fmt::Display for Problem {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        todo!()
    }
}

impl fmt::Display for StatementError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        todo!()
    }
}

fn main() {
    for text in ["# January\\nin 200\\nout 45\\n\\nout 30", "in 20\\n\\nout 45"] {
        match balance(text) {
            Ok(left) => println!("{left} left"),
            Err(error) => println!("{error}"),
        }
    }
}

fn balance(text: &str) -> Result<u32, StatementError> {
    todo!()
}
`,
    solution: `use std::fmt;
use std::num::ParseIntError;

#[derive(Debug, PartialEq)]
enum Problem {
    UnknownAction(String),
    NoAmount,
    BadAmount(ParseIntError),
    TooLittle { short: u32 },
}

#[derive(Debug, PartialEq)]
struct StatementError {
    line: usize,
    problem: Problem,
}

impl From<ParseIntError> for Problem {
    fn from(error: ParseIntError) -> Problem {
        Problem::BadAmount(error)
    }
}

impl fmt::Display for Problem {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Problem::UnknownAction(word) => write!(f, "I don't know '{word}'"),
            Problem::NoAmount => write!(f, "there is no amount"),
            Problem::BadAmount(error) => write!(f, "{error}"),
            Problem::TooLittle { short } => write!(f, "you are {short} short"),
        }
    }
}

impl fmt::Display for StatementError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "line {}: {}", self.line, self.problem)
    }
}

fn main() {
    for text in ["# January\\nin 200\\nout 45\\n\\nout 30", "in 20\\n\\nout 45"] {
        match balance(text) {
            Ok(left) => println!("{left} left"),
            Err(error) => println!("{error}"),
        }
    }
}

fn balance(text: &str) -> Result<u32, StatementError> {
    let mut money = 0;
    let mut line = 0;
    for action in text.lines() {
        line += 1;
        money = apply(money, action)
            .map_err(|problem| StatementError { line, problem })?;
    }
    Ok(money)
}

/// Gives the balance after one line.
fn apply(money: u32, line: &str) -> Result<u32, Problem> {
    let mut words = line.split_whitespace();
    let Some(action) = words.next() else {
        return Ok(money);
    };
    if action.starts_with('#') {
        return Ok(money);
    }
    if action != "in" && action != "out" {
        return Err(Problem::UnknownAction(String::from(action)));
    }
    let amount: u32 = words.next().ok_or(Problem::NoAmount)?.parse()?;
    match action {
        "in" => Ok(money + amount),
        _ if amount > money => {
            Err(Problem::TooLittle { short: amount - money })
        }
        _ => Ok(money - amount),
    }
}
`,
    checks: {
      tests: [
        {
          label: "Calculates the balance",
          code: `assert_eq!(balance("in 200\\nout 45\\nout 30"), Ok(125));
    assert_eq!(balance("in 20\\nout 20"), Ok(0));`,
        },
        {
          label: "Skips comments and empty lines",
          code: `assert_eq!(balance("# January\\n\\n   \\nin 5\\n#out 3"), Ok(5));
    assert_eq!(balance(""), Ok(0));`,
        },
        {
          label: "Finds the first problem and its line",
          code: `let error = |line, problem| Err(StatementError { line, problem });
    let text = "# May\\n\\ngive 5\\nout 9";
    assert_eq!(balance(text), error(3, Problem::UnknownAction("give".into())));
    assert_eq!(balance("in 5\\nin"), error(2, Problem::NoAmount));
    let digit = "5x".parse::<u32>().unwrap_err();
    assert_eq!(balance("in 5x"), error(1, Problem::BadAmount(digit)));
    assert_eq!(balance("give"), error(1, Problem::UnknownAction("give".into())));`,
        },
        {
          label: "Never lets you take out too much",
          code: `let problem = Problem::TooLittle { short: 25 };
    let error = Err(StatementError { line: 3, problem });
    assert_eq!(balance("in 20\\n\\nout 45\\nin 100"), error);`,
        },
        {
          label: "Shows errors people can read",
          code: `let message = |text| balance(text).unwrap_err().to_string();
    assert_eq!(message("\\n\\ngive 5"), "line 3: I don't know 'give'");
    assert_eq!(message("out"), "line 1: there is no amount");
    assert_eq!(message("out x"), "line 1: invalid digit found in string");
    assert_eq!(message("in 5\\nout 30"), "line 2: you are 25 short");`,
        },
      ],
    },
  },
]
