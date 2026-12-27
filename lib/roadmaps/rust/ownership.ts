import type { Item } from "@/lib/roadmaps/types"

export const ownership: Item[] = [
  {
    kind: "lesson",
    slug: "one-owner",
    title: "One owner",
    steps: [
      {
        text: "In Rust, every value has one owner. Here, `a` owns the text “hello”.",
        code: `fn main() {
    let a = String::from("hello");
}`,
        seconds: 6,
      },
      {
        text: "As long as `a` is the owner, you can use it like any other variable.",
        code: `fn main() {
    let a = String::from("hello");
    println!("{a}");
}`,
        focus: [3],
        seconds: 6,
      },
      {
        text: "Now we assign `a` to `b`. With a JavaScript object, both would point to the same thing. In Rust, the value moves: `b` is the owner now.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a;
    println!("{a}");
}`,
        focus: [3],
        seconds: 10,
        fails: true,
      },
      {
        text: "So this line doesn't compile anymore. `a` gave its value away, and Rust won't let you use it again.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a;
    println!("{a}");
}`,
        focus: [4],
        seconds: 8,
        fails: true,
      },
      {
        text: "One way to fix it is to use the new owner.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a;
    println!("{b}");
}`,
        focus: [4],
        seconds: 6,
      },
      {
        text: "Do you need both? Then make a copy with `clone`. Now there are two texts, and each has its own owner.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a.clone();
    println!("{a} {b}");
}`,
        focus: [3, 4],
        seconds: 9,
      },
      {
        text: "At the closing brace, `a` and `b` stop existing, and Rust frees their memory right away. That's why it doesn't need a garbage collector.",
        code: `fn main() {
    let a = String::from("hello");
    let b = a.clone();
    println!("{a} {b}");
}`,
        focus: [5],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "fix-the-move",
    title: "Fix the move",
    assignment:
      "This program should say hello and goodbye to Ada, but it doesn't compile.\n\nRun it, read the error, and fix it. Leave the two `println!` lines as they are.",
    starter: `fn main() {
    let name = String::from("Ada");
    let greeting = name;
    println!("Hello, {greeting}!");
    println!("Goodbye, {name}!");
}
`,
    solution: `fn main() {
    let name = String::from("Ada");
    let greeting = name.clone();
    println!("Hello, {greeting}!");
    println!("Goodbye, {name}!");
}
`,
    checks: { output: "Hello, Ada!\nGoodbye, Ada!" },
  },
  {
    kind: "lesson",
    slug: "ownership-and-functions",
    title: "Ownership and functions",
    steps: [
      {
        text: "This function takes a `String`. Its parameter `name` becomes the owner of the text you pass in.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(name);
}

fn greet(name: String) {
    println!("Hello, {name}!");
}`,
        focus: [6, 7, 8],
        seconds: 8,
      },
      {
        text: "So this call moves the text out of `main` and into `greet`. When `greet` ends, the text is freed.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(name);
}

fn greet(name: String) {
    println!("Hello, {name}!");
}`,
        focus: [3],
        seconds: 8,
      },
      {
        text: "That means you can't use `name` after the call. This doesn't compile.",
        code: `fn main() {
    let name = String::from("Ada");
    greet(name);
    println!("Bye, {name}!");
}

fn greet(name: String) {
    println!("Hello, {name}!");
}`,
        focus: [4],
        seconds: 7,
        fails: true,
      },
      {
        text: "A function can give a value back by returning it. The last line, without a semicolon, is what it returns.",
        code: `fn main() {
    let name = String::from("Ada");
    let name = greet(name);
    println!("Bye, {name}!");
}

fn greet(name: String) -> String {
    println!("Hello, {name}!");
    name
}`,
        focus: [3, 7, 9],
        seconds: 10,
      },
      {
        text: "Small, simple values like numbers and booleans don't move. Rust copies them, so you can keep using `age` after the call.",
        code: `fn main() {
    let age = 36;
    let next = birthday(age);
    println!("{age}, then {next}");
}

fn birthday(age: u32) -> u32 {
    age + 1
}`,
        focus: [3, 4],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "give-it-back",
    title: "Give it back",
    assignment:
      "Finish `shout`. It takes ownership of a text, always puts an exclamation mark behind it, and gives the result back.\n\n`format!` works like `println!`, but it returns the text instead of printing it.",
    starter: `fn main() {
    let text = String::from("hello");
    let text = shout(text);
    println!("{text}");
}

fn shout(text: String) -> String {
    todo!()
}
`,
    solution: `fn main() {
    let text = String::from("hello");
    let text = shout(text);
    println!("{text}");
}

fn shout(text: String) -> String {
    format!("{text}!")
}
`,
    checks: {
      tests: [
        {
          label: "Adds an exclamation mark",
          code: `assert_eq!(shout(String::from("hello")), "hello!");`,
        },
        {
          label: "Adds one more if the text already has one",
          code: `assert_eq!(shout(String::from("wow!")), "wow!!");`,
        },
        {
          label: "Works with an empty text",
          code: `assert_eq!(shout(String::new()), "!");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "count-the-guests",
    title: "Count the guests",
    assignment:
      "`welcome` should greet every guest, and end with how many there are. It doesn't compile.\n\nFind out what happens to `guests`, and fix it. Can you do it without `clone`?",
    starter: `fn main() {
    let guests = vec![String::from("Ada"), String::from("Linus")];
    println!("{}", welcome(guests));
}

fn welcome(guests: Vec<String>) -> String {
    let mut text = String::new();
    for guest in guests {
        text = format!("{text}Welcome, {guest}!\\n");
    }
    format!("{text}Guests: {}", guests.len())
}
`,
    solution: `fn main() {
    let guests = vec![String::from("Ada"), String::from("Linus")];
    println!("{}", welcome(guests));
}

fn welcome(guests: Vec<String>) -> String {
    let count = guests.len();
    let mut text = String::new();
    for guest in guests {
        text = format!("{text}Welcome, {guest}!\\n");
    }
    format!("{text}Guests: {count}")
}
`,
    checks: {
      tests: [
        {
          label: "Welcomes every guest, and counts them",
          code: `let guests = vec![String::from("Ada"), String::from("Linus")];
    assert_eq!(welcome(guests), "Welcome, Ada!\\nWelcome, Linus!\\nGuests: 2");`,
        },
        {
          label: "Works without guests",
          code: `assert_eq!(welcome(vec![]), "Guests: 0");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "branches-and-loops",
    title: "Branches and loops",
    steps: [
      {
        text: "Rust checks every path your code can take. Here, `name` only moves if `vip` is true.",
        code: `fn main() {
    let vip = true;
    let name = String::from("Ada");
    if vip {
        welcome(name);
    }
}

fn welcome(name: String) {
    println!("Welcome, {name}!");
}`,
        focus: [4, 5, 6],
        seconds: 8,
      },
      {
        text: "But after the `if`, you can't use `name` anymore. It might be gone, and for Rust that's enough to say no.",
        code: `fn main() {
    let vip = true;
    let name = String::from("Ada");
    if vip {
        welcome(name);
    }
    println!("Bye, {name}!");
}

fn welcome(name: String) {
    println!("Welcome, {name}!");
}`,
        focus: [7],
        seconds: 9,
        fails: true,
      },
      {
        text: "If the last line is in the `else`, it's fine. Each path uses `name` only once.",
        code: `fn main() {
    let vip = true;
    let name = String::from("Ada");
    if vip {
        welcome(name);
    } else {
        println!("Bye, {name}!");
    }
}

fn welcome(name: String) {
    println!("Welcome, {name}!");
}`,
        focus: [4, 5, 6, 7, 8],
        seconds: 8,
      },
      {
        text: "A loop is stricter. The first round moves `name` away, so there is nothing left for the second round. This doesn't compile.",
        code: `fn main() {
    let name = String::from("Ada");
    for _ in 0..3 {
        welcome(name);
    }
}

fn welcome(name: String) {
    println!("Welcome, {name}!");
}`,
        focus: [3, 4, 5],
        seconds: 10,
        fails: true,
      },
      {
        text: "With `clone`, every round gives away a copy, and `name` itself stays where it is.",
        code: `fn main() {
    let name = String::from("Ada");
    for _ in 0..3 {
        welcome(name.clone());
    }
}

fn welcome(name: String) {
    println!("Welcome, {name}!");
}`,
        focus: [4],
        seconds: 8,
      },
      {
        text: "There's another way: put a new value in the variable before the next round. An empty variable that you fill again is fine to use.",
        code: `fn main() {
    let mut name = String::from("Ada");
    for _ in 0..3 {
        name = welcome(name);
    }
}

fn welcome(name: String) -> String {
    println!("Welcome, {name}!");
    name
}`,
        focus: [2, 4, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "echo",
    title: "Echo",
    assignment:
      "`echo` should shout a text a number of times. Each time, it puts one more exclamation mark behind it, and adds the result to a list. So `hey` three times becomes `hey!`, `hey!!`, `hey!!!`.\n\nIt doesn't compile. Find out which value moves, and when.",
    starter: `fn main() {
    let lines = echo(String::from("hey"), 3);
    println!("{}", lines.join("\\n"));
}

fn echo(mut text: String, times: usize) -> Vec<String> {
    let mut lines = Vec::new();
    for _ in 0..times {
        text = format!("{text}!");
        lines.push(text);
    }
    lines
}
`,
    solution: `fn main() {
    let lines = echo(String::from("hey"), 3);
    println!("{}", lines.join("\\n"));
}

fn echo(mut text: String, times: usize) -> Vec<String> {
    let mut lines = Vec::new();
    for _ in 0..times {
        text = format!("{text}!");
        lines.push(text.clone());
    }
    lines
}
`,
    checks: {
      tests: [
        {
          label: "Adds one mark each time",
          code: `assert_eq!(echo(String::from("hey"), 3), ["hey!", "hey!!", "hey!!!"]);`,
        },
        {
          label: "Works for one time",
          code: `assert_eq!(echo(String::from("yo"), 1), ["yo!"]);`,
        },
        {
          label: "Gives an empty list for zero times",
          code: `assert!(echo(String::from("hey"), 0).is_empty());`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "moving-out-of-a-list",
    title: "Moving out of a list",
    steps: [
      {
        text: "A list owns everything in it. `names` owns the list, and the list owns the three texts.",
        code: `fn main() {
    let names = vec![
        String::from("Ada"),
        String::from("Linus"),
        String::from("Grace"),
    ];
    println!("{}", names.len());
}`,
        focus: [2, 3, 4, 5, 6],
        seconds: 8,
      },
      {
        text: "You can't just move one text out by its index. That would leave a hole in the list, so this doesn't compile.",
        code: `fn main() {
    let names = vec![
        String::from("Ada"),
        String::from("Linus"),
        String::from("Grace"),
    ];
    let first = names[0];
    println!("{first}");
}`,
        focus: [7],
        seconds: 9,
        fails: true,
      },
      {
        text: "`remove` does work. It takes the text out, gives it to you, and closes the gap. The list changes, so it has to be `mut`.",
        code: `fn main() {
    let mut names = vec![
        String::from("Ada"),
        String::from("Linus"),
        String::from("Grace"),
    ];
    let first = names.remove(0);
    println!("{first}, and {} more", names.len());
}`,
        focus: [2, 7, 8],
        seconds: 10,
      },
      {
        text: "`pop` takes the last one. The list could be empty, so you get an `Option`: either `Some` with the value in it, or `None`.",
        code: `fn main() {
    let mut names = vec![
        String::from("Ada"),
        String::from("Linus"),
        String::from("Grace"),
    ];
    if let Some(last) = names.pop() {
        println!("{last}, and {} more", names.len());
    }
}`,
        focus: [7, 8, 9],
        seconds: 11,
      },
      {
        text: "Do you want them all? Then loop over the list itself. Every round, `name` becomes the owner of one text. After the loop, the list is gone.",
        code: `fn main() {
    let names = vec![
        String::from("Ada"),
        String::from("Linus"),
        String::from("Grace"),
    ];
    for name in names {
        println!("{name}");
    }
}`,
        focus: [7, 8, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-longest-name",
    title: "The longest name",
    assignment:
      "Write `longest`. It takes a list of names and returns the longest one.\n\n- If two names are equally long, return the first of them.\n- If the list is empty, return an empty text.\n\nYou own all the names, so you don't need `clone`. `name.len()` gives the length.",
    starter: `fn main() {
    let names = vec![
        String::from("Ada"),
        String::from("Grace"),
        String::from("Linus"),
    ];
    println!("{}", longest(names));
}

fn longest(names: Vec<String>) -> String {
    todo!()
}
`,
    solution: `fn main() {
    let names = vec![
        String::from("Ada"),
        String::from("Grace"),
        String::from("Linus"),
    ];
    println!("{}", longest(names));
}

fn longest(names: Vec<String>) -> String {
    let mut winner = String::new();
    for name in names {
        if name.len() > winner.len() {
            winner = name;
        }
    }
    winner
}
`,
    checks: {
      tests: [
        {
          label: "Finds the longest name",
          code: `let names = ["Ada", "Margaret", "Linus"].map(String::from).to_vec();
    assert_eq!(longest(names), "Margaret");`,
        },
        {
          label: "Picks the first if two are equally long",
          code: `let names = ["Ada", "Grace", "Linus"].map(String::from).to_vec();
    assert_eq!(longest(names), "Grace");`,
        },
        {
          label: "Returns an empty text for an empty list",
          code: `assert_eq!(longest(vec![]), "");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "split-the-tickets",
    title: "Split the tickets",
    assignment:
      "From here on, you work with something you can't copy. A `struct` is a type of your own, a bit like an object type in TypeScript. This one has no `clone`, so every ticket exists only once.\n\nWrite `split`. It returns two lists: first the tickets with an even number, then those with an odd number. Keep them in the same order.\n\nLeave the `struct` as it is. `ticket.number % 2 == 0` tells you if a number is even.",
    starter: `struct Ticket {
    number: u32,
}

fn main() {
    let tickets = vec![
        Ticket { number: 1 },
        Ticket { number: 2 },
        Ticket { number: 3 },
    ];
    let (even, odd) = split(tickets);
    println!("{} even, {} odd", even.len(), odd.len());
}

fn split(tickets: Vec<Ticket>) -> (Vec<Ticket>, Vec<Ticket>) {
    todo!()
}
`,
    solution: `struct Ticket {
    number: u32,
}

fn main() {
    let tickets = vec![
        Ticket { number: 1 },
        Ticket { number: 2 },
        Ticket { number: 3 },
    ];
    let (even, odd) = split(tickets);
    println!("{} even, {} odd", even.len(), odd.len());
}

fn split(tickets: Vec<Ticket>) -> (Vec<Ticket>, Vec<Ticket>) {
    let mut even = Vec::new();
    let mut odd = Vec::new();
    for ticket in tickets {
        if ticket.number % 2 == 0 {
            even.push(ticket);
        } else {
            odd.push(ticket);
        }
    }
    (even, odd)
}
`,
    checks: {
      tests: [
        {
          label: "Splits even and odd, in the same order",
          code: `let tickets = [4, 7, 1, 2, 9].map(|number| Ticket { number });
    let (even, odd) = split(tickets.into());
    let numbers = |list: Vec<Ticket>| list.iter().map(|t| t.number).collect::<Vec<_>>();
    assert_eq!((numbers(even), numbers(odd)), (vec![4, 2], vec![7, 1, 9]));`,
        },
        {
          label: "Works if there are no odd numbers",
          code: `let (even, odd) = split(vec![Ticket { number: 8 }]);
    assert_eq!((even.len(), odd.len()), (1, 0));`,
        },
        {
          label: "Works without tickets",
          code: `let (even, odd) = split(vec![]);
    assert_eq!((even.len(), odd.len()), (0, 0));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "leaving-something-behind",
    title: "Leaving something behind",
    steps: [
      {
        text: "An `Option` is a box that has something in it, or not. This seat has a guest: `Some`, with a text inside.",
        code: `fn main() {
    let seat = Some(String::from("Ada"));
    println!("{}", seat.is_some());
}`,
        focus: [2, 3],
        seconds: 8,
      },
      {
        text: "If you move the guest out like this, the whole `seat` is used up. The last line doesn't compile.",
        code: `fn main() {
    let seat = Some(String::from("Ada"));
    if let Some(guest) = seat {
        println!("{guest} gets up");
    }
    println!("{}", seat.is_some());
}`,
        focus: [3, 6],
        seconds: 9,
        fails: true,
      },
      {
        text: "`take` solves that. It moves the guest out and leaves `None` behind, so `seat` always has a valid value. Now the last line prints false.",
        code: `fn main() {
    let mut seat = Some(String::from("Ada"));
    if let Some(guest) = seat.take() {
        println!("{guest} gets up");
    }
    println!("{}", seat.is_some());
}`,
        focus: [2, 3, 6],
        seconds: 11,
      },
      {
        text: "`replace` puts something new in right away, and gives you what was there before.",
        code: `fn main() {
    let mut seat = Some(String::from("Ada"));
    if let Some(guest) = seat.replace(String::from("Linus")) {
        println!("{guest} gets up");
    }
    println!("{}", seat.is_some());
}`,
        focus: [3],
        seconds: 9,
      },
      {
        text: "This also works inside a list. You can't move a value out by its index, but you can trade it for `None`.",
        code: `fn main() {
    let mut seats = vec![Some(String::from("Ada")), None];
    if let Some(guest) = seats[0].take() {
        println!("{guest} gets up");
    }
    println!("{}", seats[0].is_some());
}`,
        focus: [2, 3],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "change-seats",
    title: "Change seats",
    assignment:
      "Write `change_seat`. It moves the ticket from one seat to another, and returns all the seats.\n\n- If the other seat is taken, nothing changes.\n- If there is no ticket on the first seat, nothing changes either.\n\n`from` and `to` are always real seats, but they can be the same one.",
    starter: `struct Ticket {
    number: u32,
}

fn main() {
    let seats = vec![Some(Ticket { number: 7 }), None];
    let seats = change_seat(seats, 0, 1);
    for seat in seats {
        match seat {
            Some(ticket) => println!("Ticket {}", ticket.number),
            None => println!("Empty"),
        }
    }
}

fn change_seat(
    mut seats: Vec<Option<Ticket>>,
    from: usize,
    to: usize,
) -> Vec<Option<Ticket>> {
    todo!()
}
`,
    solution: `struct Ticket {
    number: u32,
}

fn main() {
    let seats = vec![Some(Ticket { number: 7 }), None];
    let seats = change_seat(seats, 0, 1);
    for seat in seats {
        match seat {
            Some(ticket) => println!("Ticket {}", ticket.number),
            None => println!("Empty"),
        }
    }
}

fn change_seat(
    mut seats: Vec<Option<Ticket>>,
    from: usize,
    to: usize,
) -> Vec<Option<Ticket>> {
    if seats[to].is_none() {
        seats[to] = seats[from].take();
    }
    seats
}
`,
    checks: {
      tests: [
        {
          label: "Moves the ticket to an empty seat",
          code: `let seats = [Some(7), None, Some(3)].map(|seat| seat.map(|number| Ticket { number }));
    let seats = change_seat(seats.into(), 2, 1);
    let numbers: Vec<_> = seats.into_iter().map(|seat| seat.map(|t| t.number)).collect();
    assert_eq!(numbers, [Some(7), Some(3), None]);`,
        },
        {
          label: "Changes nothing if the seat is taken",
          code: `let seats = [Some(7), Some(3)].map(|seat| seat.map(|number| Ticket { number }));
    let seats = change_seat(seats.into(), 0, 1);
    let numbers: Vec<_> = seats.into_iter().map(|seat| seat.map(|t| t.number)).collect();
    assert_eq!(numbers, [Some(7), Some(3)]);`,
        },
        {
          label: "Changes nothing if there is no ticket",
          code: `let seats = change_seat(vec![None, None], 0, 1);
    assert!(seats.len() == 2 && seats.iter().all(|seat| seat.is_none()));`,
        },
        {
          label: "Keeps the ticket if both seats are the same",
          code: `let seats = change_seat(vec![Some(Ticket { number: 7 })], 0, 0);
    assert!(seats[0].is_some());`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "open-more-desks",
    title: "Open more desks",
    assignment:
      "There's a long queue, so more desks open. Write `divide`, which deals the tickets out over the desks one by one, like cards: the first ticket to the first desk, the second to the second, and back to the first desk after the last.\n\nIt returns one list per desk. A desk without tickets gets an empty list. There is always at least one desk.\n\nWatch out: `vec![Vec::new(); desks]` looks handy, but try it and read what the compiler says.",
    starter: `struct Ticket {
    number: u32,
}

fn main() {
    let mut queue = Vec::new();
    for number in 1..=5 {
        queue.push(Ticket { number });
    }
    for desk in divide(queue, 2) {
        println!("Desk:");
        for ticket in desk {
            println!("  ticket {}", ticket.number);
        }
    }
}

fn divide(queue: Vec<Ticket>, desks: usize) -> Vec<Vec<Ticket>> {
    todo!()
}
`,
    solution: `struct Ticket {
    number: u32,
}

fn main() {
    let mut queue = Vec::new();
    for number in 1..=5 {
        queue.push(Ticket { number });
    }
    for desk in divide(queue, 2) {
        println!("Desk:");
        for ticket in desk {
            println!("  ticket {}", ticket.number);
        }
    }
}

fn divide(queue: Vec<Ticket>, desks: usize) -> Vec<Vec<Ticket>> {
    let mut result = Vec::new();
    for _ in 0..desks {
        result.push(Vec::new());
    }
    let mut desk = 0;
    for ticket in queue {
        result[desk].push(ticket);
        desk = (desk + 1) % desks;
    }
    result
}
`,
    checks: {
      tests: [
        {
          label: "Deals the tickets out one by one",
          code: `let queue = [1, 2, 3, 4, 5].map(|number| Ticket { number });
    let numbers: Vec<Vec<u32>> = divide(queue.into(), 2)
        .into_iter()
        .map(|desk| desk.into_iter().map(|t| t.number).collect())
        .collect();
    assert_eq!(numbers, [vec![1, 3, 5], vec![2, 4]]);`,
        },
        {
          label: "Gives desks without tickets an empty list",
          code: `let sizes: Vec<_> = divide(vec![Ticket { number: 1 }], 3).iter().map(Vec::len).collect();
    assert_eq!(sizes, [1, 0, 0]);`,
        },
        {
          label: "Works with one desk",
          code: `let queue = [6, 5, 4].map(|number| Ticket { number });
    let sizes: Vec<_> = divide(queue.into(), 1).iter().map(Vec::len).collect();
    assert_eq!(sizes, [3]);`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "merge-the-queues",
    title: "Merge the queues",
    assignment:
      "The last one, and the hardest. Two desks close, and their queues become one. Both queues are already sorted from low to high. Write `merge`, so the new queue is sorted too.\n\n- If two tickets have the same number, the one from `left` goes first.\n- Don't put everything together and sort it. Compare the front of both queues, and move the lowest one each time.\n\nThe hard part is looking at a ticket before you decide to take it. Think about who owns it in the meantime. There are several good ways, and the tutor can help you find one.",
    starter: `struct Ticket {
    number: u32,
    desk: char,
}

fn main() {
    let left = vec![
        Ticket { number: 1, desk: 'A' },
        Ticket { number: 4, desk: 'A' },
    ];
    let right = vec![
        Ticket { number: 2, desk: 'B' },
        Ticket { number: 4, desk: 'B' },
        Ticket { number: 9, desk: 'B' },
    ];
    for ticket in merge(left, right) {
        println!("{} from desk {}", ticket.number, ticket.desk);
    }
}

fn merge(left: Vec<Ticket>, right: Vec<Ticket>) -> Vec<Ticket> {
    todo!()
}
`,
    solution: `struct Ticket {
    number: u32,
    desk: char,
}

fn main() {
    let left = vec![
        Ticket { number: 1, desk: 'A' },
        Ticket { number: 4, desk: 'A' },
    ];
    let right = vec![
        Ticket { number: 2, desk: 'B' },
        Ticket { number: 4, desk: 'B' },
        Ticket { number: 9, desk: 'B' },
    ];
    for ticket in merge(left, right) {
        println!("{} from desk {}", ticket.number, ticket.desk);
    }
}

fn merge(mut left: Vec<Ticket>, mut right: Vec<Ticket>) -> Vec<Ticket> {
    let mut merged = Vec::new();
    while !left.is_empty() && !right.is_empty() {
        if left[0].number <= right[0].number {
            merged.push(left.remove(0));
        } else {
            merged.push(right.remove(0));
        }
    }
    // At most one of these still has tickets.
    merged.extend(left);
    merged.extend(right);
    merged
}
`,
    checks: {
      tests: [
        {
          label: "Merges two sorted queues",
          code: `let left = [1, 5, 6].map(|number| Ticket { number, desk: 'A' });
    let right = [2, 3, 9].map(|number| Ticket { number, desk: 'B' });
    let numbers: Vec<_> = merge(left.into(), right.into()).iter().map(|t| t.number).collect();
    assert_eq!(numbers, [1, 2, 3, 5, 6, 9]);`,
        },
        {
          label: "Puts the left one first if numbers are equal",
          code: `let left = [2, 2].map(|number| Ticket { number, desk: 'A' });
    let right = [2, 3].map(|number| Ticket { number, desk: 'B' });
    let desks: String = merge(left.into(), right.into()).iter().map(|t| t.desk).collect();
    assert_eq!(desks, "AABB");`,
        },
        {
          label: "Keeps what is left of the longest queue",
          code: `let left = [8].map(|number| Ticket { number, desk: 'A' });
    let right = [1, 9, 10, 11].map(|number| Ticket { number, desk: 'B' });
    let numbers: Vec<_> = merge(left.into(), right.into()).iter().map(|t| t.number).collect();
    assert_eq!(numbers, [1, 8, 9, 10, 11]);`,
        },
        {
          label: "Works if a queue is empty",
          code: `let right = || vec![Ticket { number: 3, desk: 'B' }];
    assert_eq!(merge(vec![], right()).len(), 1);
    assert_eq!(merge(right(), vec![]).len(), 1);
    assert_eq!(merge(vec![], vec![]).len(), 0);`,
        },
      ],
    },
  },
]
