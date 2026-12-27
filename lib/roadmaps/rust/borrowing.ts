import type { Item } from "@/lib/roadmaps/types"

export const borrowing: Item[] = [
  {
    kind: "lesson",
    slug: "looking-without-taking",
    title: "Looking without taking",
    steps: [
      {
        text: "You saw this in the last topic. `greet` becomes the owner of the text, so `main` can't use it anymore. This doesn't compile.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(name);
    println!("Bye, {name}!");
}

fn greet(name: String) {
    println!("Hello, {name}!");
}`,
        focus: [3, 4],
        seconds: 9,
        fails: true,
      },
      {
        text: "But `greet` only wants to look at it. With `&` you lend it out: `main` stays the owner. The type also gets an `&`, so both sides agree on it.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(&name);
    println!("Bye, {name}!");
}

fn greet(name: &String) {
    println!("Hello, {name}!");
}`,
        focus: [3, 7],
        seconds: 11,
      },
      {
        text: "This is called borrowing, and `&name` is a reference. It's a pointer: a small value that only says where the text is. The text itself isn't copied.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(&name);
    println!("Bye, {name}!");
}

fn greet(name: &String) {
    println!("Hello, {name}!");
}`,
        focus: [3],
        seconds: 11,
      },
      {
        text: "When `greet` ends, only its reference is gone. The text is freed at the end of `main`, because that's where its owner is.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(&name);
    println!("Bye, {name}!");
}

fn greet(name: &String) {
    println!("Hello, {name}!");
}`,
        focus: [5, 9],
        seconds: 10,
      },
      {
        text: "You can lend it out as often as you want, also at the same time. Looking doesn't get in anyone's way.",
        code: `fn main() {
    let name = String::from("Ada");
    let first = &name;
    let second = &name;
    greet(first);
    greet(second);
    println!("Bye, {name}!");
}

fn greet(name: &String) {
    println!("Hello, {name}!");
}`,
        focus: [3, 4, 5, 6],
        seconds: 8,
      },
      {
        text: "Looking is all you can do with an `&`. `push_str` puts something behind the text, and that would change it. So this doesn't compile.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(&name);
    println!("Bye, {name}!");
}

fn greet(name: &String) {
    name.push_str("!");
    println!("Hello, {name}");
}`,
        focus: [7, 8],
        seconds: 10,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "invitations",
    title: "Invitations",
    assignment:
      "This program should print two invitations and a last line, but it doesn't compile. `invite` takes the texts away, and `main` still needs them.\n\nLet `invite` borrow both the guest and the day. You don't need `clone`.",
    starter: `fn main() {
    let day = String::from("Friday");
    let ada = String::from("Ada");
    let linus = String::from("Linus");
    println!("{}", invite(ada, day));
    println!("{}", invite(linus, day));
    println!("See you on {day}, {ada} and {linus}!");
}

fn invite(guest: String, day: String) -> String {
    format!("Dear {guest}, please come on {day}.")
}
`,
    solution: `fn main() {
    let day = String::from("Friday");
    let ada = String::from("Ada");
    let linus = String::from("Linus");
    println!("{}", invite(&ada, &day));
    println!("{}", invite(&linus, &day));
    println!("See you on {day}, {ada} and {linus}!");
}

fn invite(guest: &String, day: &String) -> String {
    format!("Dear {guest}, please come on {day}.")
}
`,
    checks: {
      output:
        "Dear Ada, please come on Friday.\nDear Linus, please come on Friday.\nSee you on Friday, Ada and Linus!",
      tests: [
        {
          label: "Borrows the guest and the day",
          code: `let guest = String::from("Grace");
    let day = String::from("Monday");
    assert_eq!(invite(&guest, &day), "Dear Grace, please come on Monday.");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "borrowing-to-change",
    title: "Borrowing to change",
    steps: [
      {
        text: "With `&mut` you lend something out to be changed. This function borrows a shopping list, and puts milk on it.",
        code: `fn main() {
    let mut list = String::from("tea");
    add_milk(&mut list);
    println!("{list}");
}

fn add_milk(list: &mut String) {
    list.push_str(", milk");
}`,
        focus: [7, 8],
        seconds: 9,
      },
      {
        text: "In JavaScript, any function can change an object that you give it. In Rust you see it in the call: `&mut` means that `list` may be different after this.",
        code: `fn main() {
    let mut list = String::from("tea");
    add_milk(&mut list);
    println!("{list}");
}

fn add_milk(list: &mut String) {
    list.push_str(", milk");
}`,
        focus: [3],
        seconds: 11,
      },
      {
        text: "The variable itself has to be `mut` too. You can't allow someone else to change what you can't change yourself. This doesn't compile.",
        code: `fn main() {
    let list = String::from("tea");
    add_milk(&mut list);
    println!("{list}");
}

fn add_milk(list: &mut String) {
    list.push_str(", milk");
}`,
        focus: [2, 3],
        seconds: 9,
        fails: true,
      },
      {
        text: "Now we also count what's on the list. This doesn't compile, because `count` isn't a number. It's a reference to one, and you can't add to a reference.",
        code: `fn main() {
    let mut list = String::from("tea");
    let mut count = 1;
    add_milk(&mut list, &mut count);
    println!("{count}: {list}");
}

fn add_milk(list: &mut String, count: &mut u32) {
    list.push_str(", milk");
    count += 1;
}`,
        focus: [8, 10],
        seconds: 11,
        fails: true,
      },
      {
        text: "A star follows the reference to the value behind it. `*count += 1` says: add 1 to the number that `count` points to.",
        code: `fn main() {
    let mut list = String::from("tea");
    let mut count = 1;
    add_milk(&mut list, &mut count);
    println!("{count}: {list}");
}

fn add_milk(list: &mut String, count: &mut u32) {
    list.push_str(", milk");
    *count += 1;
}`,
        focus: [10],
        seconds: 10,
      },
      {
        text: "Why does `list` not need a star? Because a dot follows the reference for you. The same goes for printing it with `println!`.",
        code: `fn main() {
    let mut list = String::from("tea");
    let mut count = 1;
    add_milk(&mut list, &mut count);
    println!("{count}: {list}");
}

fn add_milk(list: &mut String, count: &mut u32) {
    list.push_str(", milk");
    *count += 1;
}`,
        focus: [9],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "gift-card",
    title: "Gift card",
    assignment:
      "There is some money on a gift card. Fill in `pay`, which pays something with it.\n\n- If there is enough on the card, take the price off the balance, and return `true`. The balance may become exactly 0.\n- If there isn't enough, leave the balance as it is, and return `false`.\n\nYou'll need a star, for reading the number too.",
    starter: `fn main() {
    let mut balance = 50;
    let paid = pay(&mut balance, 30);
    println!("{paid} {balance}");
    let paid = pay(&mut balance, 30);
    println!("{paid} {balance}");
}

fn pay(balance: &mut u32, price: u32) -> bool {
    todo!()
}
`,
    solution: `fn main() {
    let mut balance = 50;
    let paid = pay(&mut balance, 30);
    println!("{paid} {balance}");
    let paid = pay(&mut balance, 30);
    println!("{paid} {balance}");
}

fn pay(balance: &mut u32, price: u32) -> bool {
    if *balance < price {
        return false;
    }
    *balance -= price;
    true
}
`,
    checks: {
      tests: [
        {
          label: "Takes the price off the balance",
          code: `let mut balance = 50;
    assert_eq!((pay(&mut balance, 30), balance), (true, 20));`,
        },
        {
          label: "Can use the last cent",
          code: `let mut balance = 50;
    assert_eq!((pay(&mut balance, 50), balance), (true, 0));`,
        },
        {
          label: "Changes nothing if there isn't enough",
          code: `let mut balance = 20;
    assert_eq!((pay(&mut balance, 21), balance), (false, 20));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "one-writer-or-many-readers",
    title: "One writer or many readers",
    steps: [
      {
        text: "You can borrow only one place of a list too. `first` points to the 10, and `all` to the whole list. Both only look, so that's fine.",
        code: `fn main() {
    let mut scores = vec![10, 25];
    let first = &scores[0];
    let all = &scores;
    println!("{first} is the first of {all:?}");
}`,
        focus: [3, 4],
        seconds: 10,
      },
      {
        text: "But this doesn't compile. `push` borrows the list as `&mut`, while `first` is still looking at it. You get many readers or one writer, never both.",
        code: `fn main() {
    let mut scores = vec![10, 25];
    let first = &scores[0];
    scores.push(5);
    println!("{first} is the first");
}`,
        focus: [3, 4, 5],
        seconds: 11,
        fails: true,
      },
      {
        text: "There's a good reason. If a list has no room left, `push` moves everything to a larger piece of memory. Then `first` would point to where the 10 used to be.",
        code: `fn main() {
    let mut scores = vec![10, 25];
    let first = &scores[0];
    scores.push(5);
    println!("{first} is the first");
}`,
        focus: [4, 5],
        seconds: 12,
        fails: true,
      },
      {
        text: "Now it works, only by swapping two lines. A borrow ends at the last place where you use it, not at the closing brace. After line 4, nobody is looking anymore.",
        code: `fn main() {
    let mut scores = vec![10, 25];
    let first = &scores[0];
    println!("{first} is the first");
    scores.push(5);
}`,
        focus: [4, 5],
        seconds: 12,
      },
      {
        text: "Two writers at the same time aren't allowed either. So nobody can change something behind your back. This doesn't compile.",
        code: `fn main() {
    let mut scores = vec![10, 25];
    let ada = &mut scores;
    let linus = &mut scores;
    ada.push(5);
    linus.push(8);
}`,
        focus: [3, 4, 5],
        seconds: 10,
        fails: true,
      },
      {
        text: "One after the other is fine. `ada` is done before `linus` starts.",
        code: `fn main() {
    let mut scores = vec![10, 25];
    let ada = &mut scores;
    ada.push(5);
    let linus = &mut scores;
    linus.push(8);
    println!("{scores:?}");
}`,
        focus: [3, 4, 5, 6],
        seconds: 7,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "take-a-number",
    title: "Take a number",
    assignment:
      "In a busy shop, you take a number when you come in. `take_number` puts the next number on the list, and tells you which one you have. After 7 comes 8, so you get this text:\n\n```\nYou have 8, right after 7\n```\n\nIt doesn't compile. Find out who is still looking at the list while it changes, and fix it. There is always at least one number on the list.",
    starter: `fn main() {
    let mut numbers = vec![6, 7];
    println!("{}", take_number(&mut numbers));
    println!("{}", take_number(&mut numbers));
}

fn take_number(numbers: &mut Vec<u32>) -> String {
    let last = &numbers[numbers.len() - 1];
    let next = last + 1;
    numbers.push(next);
    format!("You have {next}, right after {last}")
}
`,
    solution: `fn main() {
    let mut numbers = vec![6, 7];
    println!("{}", take_number(&mut numbers));
    println!("{}", take_number(&mut numbers));
}

fn take_number(numbers: &mut Vec<u32>) -> String {
    let last = numbers[numbers.len() - 1];
    let next = last + 1;
    numbers.push(next);
    format!("You have {next}, right after {last}")
}
`,
    checks: {
      tests: [
        {
          label: "Tells you your number",
          code: `assert_eq!(take_number(&mut vec![6, 7]), "You have 8, right after 7");`,
        },
        {
          label: "Puts it on the list",
          code: `let mut numbers = vec![6, 7];
    take_number(&mut numbers);
    assert_eq!(numbers, [6, 7, 8]);`,
        },
        {
          label: "Goes on from there",
          code: `let mut numbers = vec![99];
    take_number(&mut numbers);
    assert_eq!(take_number(&mut numbers), "You have 101, right after 100");
    assert_eq!(numbers, [99, 100, 101]);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "looping-over-a-borrow",
    title: "Looping over a borrow",
    steps: [
      {
        text: "A loop over the list itself uses it up, even if there are only numbers in it. So the last line doesn't compile.",
        code: `fn main() {
    let prices = vec![4, 12, 30];
    let mut total = 0;
    for price in prices {
        total += price;
    }
    println!("{total} for {prices:?}");
}`,
        focus: [4, 7],
        seconds: 9,
        fails: true,
      },
      {
        text: "Put an `&` in front of it, and the loop only borrows the list. After the loop, it's still there.",
        code: `fn main() {
    let prices = vec![4, 12, 30];
    let mut total = 0;
    for price in &prices {
        total += price;
    }
    println!("{total} for {prices:?}");
}`,
        focus: [4, 7],
        seconds: 8,
      },
      {
        text: "Now `price` is a reference as well. Calculating with it works, but you can't compare it with a plain number. This doesn't compile.",
        code: `fn main() {
    let prices = vec![4, 12, 30];
    let mut total = 0;
    for price in &prices {
        if price > 10 {
            total += price;
        }
    }
    println!("{total} for {prices:?}");
}`,
        focus: [4, 5],
        seconds: 10,
        fails: true,
      },
      {
        text: "With a star you get the number itself, and then it works. If the compiler expected a reference and found a number, or the other way around, think of the star.",
        code: `fn main() {
    let prices = vec![4, 12, 30];
    let mut total = 0;
    for price in &prices {
        if *price > 10 {
            total += price;
        }
    }
    println!("{total} for {prices:?}");
}`,
        focus: [5],
        seconds: 11,
      },
      {
        text: "With `&mut`, you can change every value where it is. `map` in JavaScript makes a new list, but here there is only one.",
        code: `fn main() {
    let mut prices = vec![4, 12, 30];
    for price in &mut prices {
        if *price > 10 {
            *price -= 1;
        }
    }
    println!("{prices:?}");
}`,
        focus: [2, 3, 5],
        seconds: 10,
      },
      {
        text: "In this function, `prices` already is a reference. So you can loop over it as it is, without another `&mut`.",
        code: `fn main() {
    let mut prices = vec![4, 12, 30];
    lower(&mut prices);
    println!("{prices:?}");
}

fn lower(prices: &mut Vec<u32>) {
    for price in prices {
        if *price > 10 {
            *price -= 1;
        }
    }
}`,
        focus: [3, 7, 8],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "warm-the-rooms",
    title: "Warm the rooms",
    assignment:
      "A thermostat keeps every room in a house at the same temperature. It does that slowly. Fill in `adjust`, which does one step.\n\n- A room that is too cold gets 1 degree warmer, and a room that is too warm gets 1 degree colder.\n- A room that already has the right temperature stays the same.\n- Return how many rooms changed.\n\nChange the rooms in the list itself. For a target of 20, `[18, 20, 25]` becomes `[19, 20, 24]`, and you return 2.",
    starter: `fn main() {
    let mut rooms = vec![18, 20, 25];
    let changed = adjust(&mut rooms, 20);
    println!("{changed} changed: {rooms:?}");
}

fn adjust(rooms: &mut Vec<i32>, target: i32) -> usize {
    todo!()
}
`,
    solution: `fn main() {
    let mut rooms = vec![18, 20, 25];
    let changed = adjust(&mut rooms, 20);
    println!("{changed} changed: {rooms:?}");
}

fn adjust(rooms: &mut Vec<i32>, target: i32) -> usize {
    let mut changed = 0;
    for room in rooms {
        if *room < target {
            *room += 1;
            changed += 1;
        } else if *room > target {
            *room -= 1;
            changed += 1;
        }
    }
    changed
}
`,
    checks: {
      tests: [
        {
          label: "Moves every room one degree",
          code: `let mut rooms = vec![18, 20, 25];
    adjust(&mut rooms, 20);
    assert_eq!(rooms, [19, 20, 24]);`,
        },
        {
          label: "Counts the rooms that changed",
          code: `assert_eq!(adjust(&mut vec![18, 20, 25], 20), 2);
    assert_eq!(adjust(&mut vec![21, 21], 21), 0);`,
        },
        {
          label: "Doesn't go past the target",
          code: `let mut rooms = vec![19, 21];
    adjust(&mut rooms, 20);
    assert_eq!(rooms, [20, 20]);`,
        },
        {
          label: "Gets there in the end",
          code: `let mut rooms = vec![-3, 22, 17];
    let mut rounds = 0;
    while rounds < 100 && adjust(&mut rooms, 20) > 0 {
        rounds += 1;
    }
    assert_eq!((rounds, rooms), (23, vec![20, 20, 20]));`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "pour-the-water",
    title: "Pour the water",
    assignment:
      "There are some glasses on a table, all with the same `size`. Fill in `pour`. It pours water from one glass into another, until the first is empty or the second is full. It returns how much water moved.\n\nWith glasses of 10, `[8, 5]` becomes `[3, 10]`, and you return 5.\n\n- `from` and `to` are always real places in the list.\n- If they are the same glass, nothing happens, and you return 0.\n- A glass never has more in it than its size.\n\nYour first idea may be to make two variables with `&mut glasses[from]` and `&mut glasses[to]`. Try it, and see what the compiler thinks of two writers in one list.",
    starter: `fn main() {
    let mut glasses = vec![8, 5];
    let moved = pour(&mut glasses, 0, 1, 10);
    println!("{moved} moved: {glasses:?}");
}

fn pour(glasses: &mut Vec<u32>, from: usize, to: usize, size: u32) -> u32 {
    todo!()
}
`,
    solution: `fn main() {
    let mut glasses = vec![8, 5];
    let moved = pour(&mut glasses, 0, 1, 10);
    println!("{moved} moved: {glasses:?}");
}

fn pour(glasses: &mut Vec<u32>, from: usize, to: usize, size: u32) -> u32 {
    if from == to {
        return 0;
    }
    let water = glasses[from];
    let room = size - glasses[to];
    let moved = if water < room { water } else { room };
    glasses[from] -= moved;
    glasses[to] += moved;
    moved
}
`,
    checks: {
      tests: [
        {
          label: "Stops when the second glass is full",
          code: `let mut glasses = vec![8, 5];
    assert_eq!((pour(&mut glasses, 0, 1, 10), glasses), (5, vec![3, 10]));`,
        },
        {
          label: "Stops when the first glass is empty",
          code: `let mut glasses = vec![1, 6, 3];
    assert_eq!((pour(&mut glasses, 2, 0, 10), glasses), (3, vec![4, 6, 0]));`,
        },
        {
          label: "Moves nothing if it can't",
          code: `let mut glasses = vec![0, 4, 10];
    assert_eq!(pour(&mut glasses, 0, 1, 10), 0);
    assert_eq!(pour(&mut glasses, 1, 2, 10), 0);
    assert_eq!(glasses, [0, 4, 10]);`,
        },
        {
          label: "Does nothing with the same glass",
          code: `let mut glasses = vec![4, 7];
    assert_eq!((pour(&mut glasses, 1, 1, 10), glasses), (0, vec![4, 7]));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "part-of-a-list",
    title: "Part of a list",
    steps: [
      {
        text: "With a range between the brackets, you borrow a part of a list. That's called a slice. This one goes from place 1 up to 3, without 3 itself.",
        code: `fn main() {
    let steps = vec![40, 70, 10, 90];
    let part = &steps[1..3];
    println!("{part:?}");
}`,
        focus: [3],
        seconds: 10,
      },
      {
        text: "`slice` in JavaScript makes a new array. Here, nothing is copied. A slice only knows where it starts and how long it is.",
        code: `fn main() {
    let steps = vec![40, 70, 10, 90];
    let part = &steps[1..3];
    println!("{part:?}");
}`,
        focus: [3],
        seconds: 9,
      },
      {
        text: "You can leave out the start or the end. `..2` is the first two, and `2..` is everything from place 2.",
        code: `fn main() {
    let steps = vec![40, 70, 10, 90];
    println!("{:?}", &steps[..2]);
    println!("{:?}", &steps[2..]);
}`,
        focus: [3, 4],
        seconds: 8,
      },
      {
        text: "The type is `&[u32]`: some numbers next to each other. A function that takes a slice works for a part, but also for a whole `Vec`.",
        code: `fn main() {
    let steps = vec![40, 70, 10, 90];
    println!("{}", total(&steps[..2]));
    println!("{}", total(&steps));
}

fn total(numbers: &[u32]) -> u32 {
    let mut sum = 0;
    for number in numbers {
        sum += number;
    }
    sum
}`,
        focus: [3, 4, 7],
        seconds: 11,
      },
      {
        text: "And for an array. That's why you'll see `&[u32]` as a parameter much more often than `&Vec<u32>`.",
        code: `fn main() {
    let steps = [40, 70, 10, 90];
    println!("{}", total(&steps[..2]));
    println!("{}", total(&steps));
}

fn total(numbers: &[u32]) -> u32 {
    let mut sum = 0;
    for number in numbers {
        sum += number;
    }
    sum
}`,
        focus: [2, 7],
        seconds: 9,
      },
      {
        text: "A slice has a length too, and can be empty: `[..0]` is. But a range that goes past the end stops the program, so `[..5]` wouldn't work here.",
        code: `fn main() {
    let steps = [40, 70, 10, 90];
    println!("{}", total(&steps[..0]));
    println!("{}", steps[1..].len());
}

fn total(numbers: &[u32]) -> u32 {
    let mut sum = 0;
    for number in numbers {
        sum += number;
    }
    sum
}`,
        focus: [3, 4],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "busiest-days",
    title: "Busiest days",
    assignment:
      "A museum counts its visitors every day. Fill in `busiest`. It finds the days in a row that had the most visitors together, and returns that part of the list.\n\nFor `[5, 9, 1, 8, 8]` and 2 days, that's `[8, 8]`: together 16, and no other two days in a row have more.\n\n- If two parts have the same total, return the first.\n- If you ask for more days than there are, return an empty slice.\n- You always ask for at least 1 day.\n\nYou return a part of what you borrowed, so you don't have to copy anything. You can add functions of your own.",
    starter: `fn main() {
    let visitors = vec![5, 9, 1, 8, 8];
    println!("{:?}", busiest(&visitors, 2));
}

fn busiest(visitors: &[u32], days: usize) -> &[u32] {
    todo!()
}
`,
    solution: `fn main() {
    let visitors = vec![5, 9, 1, 8, 8];
    println!("{:?}", busiest(&visitors, 2));
}

fn busiest(visitors: &[u32], days: usize) -> &[u32] {
    if days > visitors.len() {
        return &visitors[..0];
    }
    let mut best = &visitors[..days];
    for start in 1..=visitors.len() - days {
        let part = &visitors[start..start + days];
        if total(part) > total(best) {
            best = part;
        }
    }
    best
}

fn total(numbers: &[u32]) -> u32 {
    let mut sum = 0;
    for number in numbers {
        sum += number;
    }
    sum
}
`,
    checks: {
      tests: [
        {
          label: "Finds the busiest days",
          code: `assert_eq!(busiest(&[5, 9, 1, 3, 2], 2), [5, 9]);
    assert_eq!(busiest(&[1, 6, 2, 7, 1], 3), [6, 2, 7]);`,
        },
        {
          label: "Includes the last days",
          code: `assert_eq!(busiest(&[5, 9, 1, 8, 8], 2), [8, 8]);
    assert_eq!(busiest(&[1, 2, 3], 1), [3]);`,
        },
        {
          label: "Picks the first if two are the same",
          code: `assert_eq!(busiest(&[1, 6, 0, 4, 3], 2), [1, 6]);
    let quiet = [0, 0, 0];
    let part = busiest(&quiet, 2);
    assert_eq!(part, [0, 0]);
    assert_eq!(part.as_ptr(), quiet.as_ptr(), "This isn't the first part");`,
        },
        {
          label: "Can return all days",
          code: `assert_eq!(busiest(&[4, 2], 2), [4, 2]);`,
        },
        {
          label: "Returns nothing if there are too few days",
          code: `assert!(busiest(&[4, 2], 3).is_empty());
    assert!(busiest(&[], 1).is_empty());`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "part-of-a-text",
    title: "Part of a text",
    steps: [
      {
        text: "A text has slices too. The type of a piece of text is `&str`. It borrows from the `String` that owns the letters.",
        code: `fn main() {
    let name = String::from("Ada Lovelace");
    let first: &str = &name[..3];
    println!("{first}");
}`,
        focus: [2, 3],
        seconds: 9,
      },
      {
        text: "A text between quotes in your code is also a `&str`. Those letters are part of the program itself, so nobody has to free them.",
        code: `fn main() {
    let name = String::from("Ada Lovelace");
    let first: &str = &name[..3];
    let hello: &str = "Hello";
    println!("{hello}, {first}");
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "So a function that only reads a text should take a `&str`. Then you can give it a text between quotes, and a borrowed `String` works too.",
        code: `fn main() {
    let name = String::from("Ada Lovelace");
    greet(&name);
    greet("Linus");
}

fn greet(name: &str) {
    println!("Hello, {name}");
}`,
        focus: [3, 4, 7],
        seconds: 11,
      },
      {
        text: "You need a `String` if the text has to grow, or if you want to keep it. `to_string` makes one out of a `&str`, by copying the letters.",
        code: `fn main() {
    greet("Linus");
}

fn greet(name: &str) {
    let mut text = name.to_string();
    text.push_str("!");
    println!("Hello, {text}");
}`,
        focus: [6, 7],
        seconds: 10,
      },
      {
        text: "Be careful with places in a text. They count bytes, not letters, and an ë takes two of them. So “Zoë” has a length of 4, and `[..3]` would stop the program.",
        code: `fn main() {
    greet("Zoë");
}

fn greet(name: &str) {
    println!("Hello, {name}");
    println!("{} bytes", name.len());
}`,
        focus: [2, 7],
        seconds: 12,
      },
      {
        text: "`chars` goes through the letters one by one, and each of them is a `char`. If you only want to know how many there are, use `chars().count()`.",
        code: `fn main() {
    greet("Zoë");
}

fn greet(name: &str) {
    for letter in name.chars() {
        println!("{letter}");
    }
    println!("{} letters", name.chars().count());
}`,
        focus: [6, 7, 8, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "without-the-comment",
    title: "Without the comment",
    assignment:
      'Fill in `code_only`. It gets one line of code, and returns the part before the comment. So `let a = 1; // one` becomes `let a = 1;`.\n\n- The comment starts at the first `//` in the line.\n- Spaces at the end are removed, also if there is no comment. Spaces at the start stay.\n- If the whole line is a comment, the result is empty.\n\n`find` gives you the place where a text starts, in an `Option`. `trim_end` returns the same piece of text without the spaces at the end.\n\n```\nif let Some(place) = line.find("//") {\n    // place is a usize\n}\n```',
    starter: `fn main() {
    println!("[{}]", code_only("let a = 1; // one"));
}

fn code_only(line: &str) -> &str {
    todo!()
}
`,
    solution: `fn main() {
    println!("[{}]", code_only("let a = 1; // one"));
}

fn code_only(line: &str) -> &str {
    if let Some(place) = line.find("//") {
        line[..place].trim_end()
    } else {
        line.trim_end()
    }
}
`,
    checks: {
      tests: [
        {
          label: "Removes the comment",
          code: `assert_eq!(code_only("let a = 1; // one"), "let a = 1;");
    assert_eq!(code_only("stop();//now"), "stop();");`,
        },
        {
          label: "Works without a comment",
          code: `assert_eq!(code_only("let a = 6 / 2;"), "let a = 6 / 2;");
    assert_eq!(code_only("}  "), "}");`,
        },
        {
          label: "Keeps spaces at the start",
          code: `assert_eq!(code_only("    go(); // now"), "    go();");`,
        },
        {
          label: "Starts at the first two slashes",
          code: `assert_eq!(code_only("a(); // b(); // c();"), "a();");`,
        },
        {
          label: "Is empty if there is only a comment",
          code: `assert_eq!(code_only("// nothing here"), "");
    assert_eq!(code_only("  // or here"), "");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "references-to-nothing",
    title: "References to nothing",
    steps: [
      {
        text: "`label` makes a new text, and returns a reference to it. That doesn't compile. Can you see why?",
        code: `fn main() {
    println!("{}", label("tea"));
}

fn label(product: &str) -> &str {
    let text = format!("Fresh {product}");
    &text
}`,
        focus: [5, 6, 7],
        seconds: 9,
        fails: true,
      },
      {
        text: "`text` owns the letters, and it stops existing at the closing brace. You would get a pointer to memory that is already freed: a dangling reference. Rust never lets that happen.",
        code: `fn main() {
    println!("{}", label("tea"));
}

fn label(product: &str) -> &str {
    let text = format!("Fresh {product}");
    &text
}`,
        focus: [6, 7, 8],
        seconds: 12,
        fails: true,
      },
      {
        text: "If you make something new, give the value itself back. The `String` moves to `main`, which becomes its owner.",
        code: `fn main() {
    println!("{}", label("tea"));
}

fn label(product: &str) -> String {
    let text = format!("Fresh {product}");
    text
}`,
        focus: [5, 7],
        seconds: 9,
      },
      {
        text: "A reference is fine if you return a part of what you borrowed. Those letters belong to someone else, and they'll still be there.",
        code: `fn main() {
    println!("{}", label("tea"));
}

fn label(product: &str) -> &str {
    &product[..1]
}`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "Rust remembers where that part came from. Here `product` stops existing at the inner brace, while `short` still points into it. This doesn't compile.",
        code: `fn main() {
    let short;
    {
        let product = String::from("tea");
        short = label(&product);
    }
    println!("{short}");
}

fn label(product: &str) -> &str {
    &product[..1]
}`,
        focus: [4, 5, 6, 7],
        seconds: 12,
        fails: true,
      },
      {
        text: "If the owner lives long enough, there's no problem. So remember: return a `&str` for a part of what you got, and a `String` for something new.",
        code: `fn main() {
    let product = String::from("tea");
    let short = label(&product);
    println!("{short}");
}

fn label(product: &str) -> &str {
    &product[..1]
}`,
        focus: [2, 3, 7],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "shorten",
    title: "Shorten",
    assignment:
      "A menu has only little room for the name of a dish. Fill in `shorten`, which makes a text fit.\n\n- A text of at most `max` letters stays as it is.\n- From a longer text, you keep the start, and put three dots behind it. Together, that's exactly `max` letters.\n- `max` is at least 3.\n\nSo `shorten(\"Chocolate cake\", 10)` is `Chocola...`.\n\nCount letters, not bytes: “Crème brûlée” has 12 letters. Your texts can have an è or a û at any place.\n\nWith `text.push('a')` you put one `char` behind a `String`.",
    starter: `fn main() {
    println!("{}", shorten("Chocolate cake", 10));
    println!("{}", shorten("Crème brûlée", 10));
}

fn shorten(text: &str, max: usize) -> String {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", shorten("Chocolate cake", 10));
    println!("{}", shorten("Crème brûlée", 10));
}

fn shorten(text: &str, max: usize) -> String {
    if text.chars().count() <= max {
        return text.to_string();
    }
    let mut short = String::new();
    let mut count = 0;
    for letter in text.chars() {
        if count == max - 3 {
            break;
        }
        short.push(letter);
        count += 1;
    }
    short.push_str("...");
    short
}
`,
    checks: {
      tests: [
        {
          label: "Shortens a long text",
          code: `assert_eq!(shorten("Chocolate cake", 10), "Chocola...");`,
        },
        {
          label: "Leaves a text that fits",
          code: `assert_eq!(shorten("Soup", 10), "Soup");
    assert_eq!(shorten("Fish soup", 9), "Fish soup");
    assert_eq!(shorten("", 3), "");`,
        },
        {
          label: "Counts letters, not bytes",
          code: `assert_eq!(shorten("Crème brûlée", 12), "Crème brûlée");
    assert_eq!(shorten("Crème brûlée", 11), "Crème br...");`,
        },
        {
          label: "Never cuts a letter in half",
          code: `assert_eq!(shorten("Crème brûlée", 6), "Crè...");
    assert_eq!(shorten("ééééé", 4), "é...");`,
        },
        {
          label: "Can leave only the dots",
          code: `assert_eq!(shorten("Soup", 3), "...");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "a-shorter-log",
    title: "A shorter log",
    assignment:
      "A thermometer writes down the temperature every minute. Most of the time nothing changes, so the log is full of the same numbers. Fill in `limit_repeats`. It keeps at most `max` equal numbers in a row, and removes the rest.\n\nWith a `max` of 2, `[7, 7, 7, 7, 8, 7]` becomes `[7, 7, 8, 7]`. The last 7 stays, because it isn't next to the others.\n\n- `max` is at least 1.\n- The log is long, so do it **in the list itself**, without making a second one. The checks look at that.\n\nYou can write a number to an earlier place, while you read further on. `log.truncate(5)` cuts off a list after the first 5 values.",
    starter: `fn main() {
    let mut log = vec![7, 7, 7, 7, 8, 7];
    limit_repeats(&mut log, 2);
    println!("{log:?}");
}

fn limit_repeats(log: &mut Vec<i32>, max: usize) {
    todo!()
}
`,
    solution: `fn main() {
    let mut log = vec![7, 7, 7, 7, 8, 7];
    limit_repeats(&mut log, 2);
    println!("{log:?}");
}

fn limit_repeats(log: &mut Vec<i32>, max: usize) {
    let mut kept = 0;
    let mut in_a_row = 0;
    for place in 0..log.len() {
        let degrees = log[place];
        // The last one we kept is always equal to the one before this.
        if kept > 0 && log[kept - 1] == degrees {
            in_a_row += 1;
        } else {
            in_a_row = 1;
        }
        if in_a_row <= max {
            log[kept] = degrees;
            kept += 1;
        }
    }
    log.truncate(kept);
}
`,
    checks: {
      tests: [
        {
          label: "Keeps at most two in a row",
          code: `let mut log = vec![7, 7, 7, 7, 8, 7];
    limit_repeats(&mut log, 2);
    assert_eq!(log, [7, 7, 8, 7]);`,
        },
        {
          label: "Works with other limits",
          code: `let mut log = vec![1, 1, 2, 2, 2, 2, 3];
    limit_repeats(&mut log, 3);
    assert_eq!(log, [1, 1, 2, 2, 2, 3]);
    limit_repeats(&mut log, 1);
    assert_eq!(log, [1, 2, 3]);`,
        },
        {
          label: "Works at the start and the end",
          code: `let mut log = vec![0, 0, 0, 5, 0, 0, 0];
    limit_repeats(&mut log, 1);
    assert_eq!(log, [0, 5, 0]);`,
        },
        {
          label: "Leaves a log that is fine",
          code: `let mut log = vec![-1, 0, 1, 1];
    limit_repeats(&mut log, 2);
    assert_eq!(log, [-1, 0, 1, 1]);
    let mut log = vec![];
    limit_repeats(&mut log, 2);
    assert!(log.is_empty());`,
        },
        {
          label: "Uses the same list",
          code: `let mut log = vec![4, 4, 4, 9, 9, 9];
    let before = log.as_ptr();
    limit_repeats(&mut log, 1);
    assert_eq!(log, [4, 9]);
    assert!(log.as_ptr() == before, "The result is in another list");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "text-editor",
    title: "Text editor",
    assignment:
      "The last one, and you need almost everything from this topic. Fill in `edit`. It changes a text with a list of commands, and returns how many of them failed. The first letter of a command says what to do:\n\n- `+tea` puts the word `tea` at the end, with a space before it. If the text is still empty, there is no space.\n- `-` removes the last word, and the space before it.\n- `*` repeats the last word, so `hello you` becomes `hello you you`.\n\n`-` and `*` fail if the text is empty. Any other command always fails. A command that fails changes nothing, and after that you go on with the next one.\n\nCommands are never empty, and start with a plain letter or sign of one byte. The words are always separated by exactly one space, but they can have letters like é.\n\n`text.rfind(' ')` works like `find`, but it finds the last one. Write a few small functions, and think about which of them only have to look. If the compiler complains with `*`, ask yourself who owns that last word while the text grows.",
    starter: `fn main() {
    let mut text = String::from("I like tea");
    let failed = edit(&mut text, &["-", "+café", "*", "?"]);
    println!("{text}");
    println!("{failed} failed");
}

fn edit(text: &mut String, commands: &[&str]) -> usize {
    todo!()
}
`,
    solution: `fn main() {
    let mut text = String::from("I like tea");
    let failed = edit(&mut text, &["-", "+café", "*", "?"]);
    println!("{text}");
    println!("{failed} failed");
}

fn edit(text: &mut String, commands: &[&str]) -> usize {
    let mut failed = 0;
    for command in commands {
        let action = &command[..1];
        if action == "+" {
            add_word(text, &command[1..]);
        } else if action == "-" && !text.is_empty() {
            let end = text.len() - last_word(text).len();
            text.truncate(end);
            // Now the space is last, if there was one.
            text.pop();
        } else if action == "*" && !text.is_empty() {
            let word = last_word(text).to_string();
            add_word(text, &word);
        } else {
            failed += 1;
        }
    }
    failed
}

fn add_word(text: &mut String, word: &str) {
    if !text.is_empty() {
        text.push(' ');
    }
    text.push_str(word);
}

fn last_word(text: &str) -> &str {
    if let Some(space) = text.rfind(' ') {
        &text[space + 1..]
    } else {
        text
    }
}
`,
    checks: {
      tests: [
        {
          label: "Adds words",
          code: `let mut text = String::new();
    assert_eq!(edit(&mut text, &["+one", "+two"]), 0);
    assert_eq!(text, "one two");`,
        },
        {
          label: "Removes the last word",
          code: `let mut text = String::from("one two three");
    assert_eq!(edit(&mut text, &["-"]), 0);
    assert_eq!(text, "one two");
    assert_eq!(edit(&mut text, &["-", "-"]), 0);
    assert_eq!(text, "");`,
        },
        {
          label: "Repeats the last word",
          code: `let mut text = String::from("hello you");
    assert_eq!(edit(&mut text, &["*"]), 0);
    assert_eq!(text, "hello you you");
    let mut text = String::from("ha");
    assert_eq!(edit(&mut text, &["*", "*"]), 0);
    assert_eq!(text, "ha ha ha");`,
        },
        {
          label: "Counts what fails, and goes on",
          code: `let mut text = String::new();
    assert_eq!(edit(&mut text, &["-", "*", "+a", "?", "tea", "+b"]), 4);
    assert_eq!(text, "a b");`,
        },
        {
          label: "Works with letters of more bytes",
          code: `let mut text = String::from("één café");
    assert_eq!(edit(&mut text, &["*", "+à", "*", "-"]), 0);
    assert_eq!(text, "één café café à");`,
        },
      ],
    },
  },
]
