import type { Item } from "@/lib/roadmaps/types"

export const iteratorsAndClosures: Item[] = [
  {
    kind: "lesson",
    slug: "closures",
    title: "Closures",
    steps: [
      {
        text: "This is a closure: a function without a name, kept in a variable. Its parameters go between two bars. In JavaScript you'd write `price => price + 2`.",
        code: `fn main() {
    let with_fee = |price| price + 2;
    println!("{}", with_fee(10));
}`,
        focus: [2, 3],
        seconds: 10,
      },
      {
        text: "A closure can use the variables around it. It captures `fee`. Because it only reads it, it borrows it, and `fee` stays yours.",
        code: `fn main() {
    let fee = 2;
    let with_fee = |price| price + fee;
    println!("{}", with_fee(10));
    println!("The fee is {fee}");
}`,
        focus: [2, 3, 5],
        seconds: 10,
      },
      {
        text: "A function with `fn` can't do that, even inside `main`. It only knows its own parameters, so this doesn't compile.",
        code: `fn main() {
    let fee = 2;
    fn with_fee(price: i32) -> i32 { price + fee }
    println!("{}", with_fee(10));
    println!("The fee is {fee}");
}`,
        focus: [3],
        seconds: 9,
        fails: true,
      },
      {
        text: "A closure can also change what it captures. Then calling it changes something, so the closure itself has to be `mut` too.",
        code: `fn main() {
    let mut total = 0;
    let mut pay = |price| total += price;
    pay(10);
    pay(5);
    println!("Paid {total}");
}`,
        focus: [2, 3, 4, 5],
        seconds: 10,
      },
      {
        text: "This closure has a mutable borrow of `total`, for as long as you still use the closure. So you can't look at `total` in between. This doesn't compile.",
        code: `fn main() {
    let mut total = 0;
    let mut pay = |price| total += price;
    pay(10);
    println!("Paid {total}");
    pay(5);
}`,
        focus: [3, 5, 6],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "stamp-card",
    title: "Stamp card",
    assignment:
      "Every coffee gives you a stamp. This program adds 2 stamps, then 3 more, and should print:\n\n```\nYou have 5 stamps\n```\n\nIt doesn't compile, and there are two reasons. Fix them, and keep the closure and both calls.",
    starter: `fn main() {
    let mut stamps = 0;
    let add = |coffees| stamps += coffees;
    add(2);
    println!("You have {stamps} stamps");
    add(3);
}
`,
    solution: `fn main() {
    let mut stamps = 0;
    let mut add = |coffees| stamps += coffees;
    add(2);
    add(3);
    println!("You have {stamps} stamps");
}
`,
    checks: { output: "You have 5 stamps" },
  },
  {
    kind: "lesson",
    slug: "passing-a-closure",
    title: "Passing a closure",
    steps: [
      {
        text: "`change` takes a closure as its second parameter. The type is a trait, `Fn`, with the parameters and the result behind it. Here: a number in, a number out.",
        code: `fn main() {
    let price = change(20, |p| p - 5);
    println!("{price}");
}

fn change(price: i32, rule: impl Fn(i32) -> i32) -> i32 {
    rule(price)
}`,
        focus: [2, 6, 7],
        seconds: 11,
      },
      {
        text: "This closure counts how often it's used. `Fn` is for closures that change nothing, so this doesn't compile.",
        code: `fn main() {
    let mut uses = 0;
    let price = change(20, |p| {
        uses += 1;
        p - 5
    });
    println!("{price}, used {uses} time");
}

fn change(price: i32, rule: impl Fn(i32) -> i32) -> i32 {
    rule(price)
}`,
        focus: [4, 10],
        seconds: 9,
        fails: true,
      },
      {
        text: "`FnMut` also allows closures that change what they captured. Calling one changes something, so the parameter has to be `mut`.",
        code: `fn main() {
    let mut uses = 0;
    let price = change(20, |p| {
        uses += 1;
        p - 5
    });
    println!("{price}, used {uses} time");
}

fn change(price: i32, mut rule: impl FnMut(i32) -> i32) -> i32 {
    rule(price)
}`,
        focus: [4, 10],
        seconds: 10,
      },
      {
        text: "This closure moves `tag` into a list. A second call would have no `tag` left, so it can run only once. `FnMut` promises more than that, and this doesn't compile.",
        code: `fn main() {
    let tag = String::from("sale");
    let mut used = Vec::new();
    let price = change(20, |p| {
        used.push(tag);
        p - 5
    });
    println!("{price} {used:?}");
}

fn change(price: i32, mut rule: impl FnMut(i32) -> i32) -> i32 {
    rule(price)
}`,
        focus: [5, 11],
        seconds: 12,
        fails: true,
      },
      {
        text: "`FnOnce` is for closures you call at most once. Every closure can do that, so it accepts them all.",
        code: `fn main() {
    let tag = String::from("sale");
    let mut used = Vec::new();
    let price = change(20, |p| {
        used.push(tag);
        p - 5
    });
    println!("{price} {used:?}");
}

fn change(price: i32, rule: impl FnOnce(i32) -> i32) -> i32 {
    rule(price)
}`,
        focus: [5, 11],
        seconds: 9,
      },
      {
        text: "So ask for as little as you need. You call it once: `FnOnce`. More often: `FnMut`. Only if it may not change anything: `Fn`.",
        code: `fn main() {
    let tag = String::from("sale");
    let mut used = Vec::new();
    let price = change(20, |p| {
        used.push(tag);
        p - 5
    });
    println!("{price} {used:?}");
}

fn change(price: i32, rule: impl FnOnce(i32) -> i32) -> i32 {
    rule(price)
}`,
        focus: [11, 12],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "try-again",
    title: "Try again",
    assignment:
      "The printer often needs a few tries. Write `retry`, which calls the closure `attempt` until it returns `true`.\n\n- The closure gets the number of the attempt: 1 the first time, then 2, and so on.\n- Return the number of the attempt that worked. `retry(5, |n| n == 3)` gives `Some(3)`.\n- Stop right after an attempt that worked.\n- After `times` attempts, give up and return `None`.\n\nThe closure in `main` changes a variable, so the signature of `retry` isn't right yet either.",
    starter: `fn main() {
    let mut pages = 0;
    let result = retry(5, |number| {
        pages += 1;
        number == 3
    });
    println!("{result:?}, and {pages} pages wasted");
}

fn retry(times: u32, attempt: impl Fn(u32) -> bool) -> Option<u32> {
    todo!()
}
`,
    solution: `fn main() {
    let mut pages = 0;
    let result = retry(5, |number| {
        pages += 1;
        number == 3
    });
    println!("{result:?}, and {pages} pages wasted");
}

fn retry(times: u32, mut attempt: impl FnMut(u32) -> bool) -> Option<u32> {
    for number in 1..=times {
        if attempt(number) {
            return Some(number);
        }
    }
    None
}
`,
    checks: {
      tests: [
        {
          label: "Returns the attempt that worked",
          code: `assert_eq!(retry(5, |number| number == 3), Some(3));
    assert_eq!(retry(5, |number| number == 5), Some(5));`,
        },
        {
          label: "Stops after an attempt that worked",
          code: `let mut seen = Vec::new();
    retry(5, |number| {
        seen.push(number);
        number == 2
    });
    assert_eq!(seen, [1, 2]);`,
        },
        {
          label: "Gives up after the last attempt",
          code: `let mut calls = 0;
    let result = retry(4, |_| {
        calls += 1;
        false
    });
    assert_eq!((result, calls), (None, 4));`,
        },
        {
          label: "Doesn't try at all with zero times",
          code: `assert_eq!(retry(0, |_| true), None);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "returning-a-closure",
    title: "Returning a closure",
    steps: [
      {
        text: "`taxer` makes a closure and returns it. But the closure only borrows `percent`, which is gone when `taxer` ends. So this doesn't compile.",
        code: `fn main() {
    let tax = taxer(20);
    println!("{}", tax(100));
}

fn taxer(percent: u32) -> impl Fn(u32) -> u32 {
    |price| price * percent / 100
}`,
        focus: [6, 7],
        seconds: 10,
        fails: true,
      },
      {
        text: "With `move`, the closure doesn't borrow what it captures, but becomes the owner. Now `percent` lives as long as the closure.",
        code: `fn main() {
    let tax = taxer(20);
    println!("{}", tax(100));
}

fn taxer(percent: u32) -> impl Fn(u32) -> u32 {
    move |price| price * percent / 100
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "Every call makes a new closure, with its own `percent` inside.",
        code: `fn main() {
    let tax = taxer(20);
    let low_tax = taxer(5);
    println!("{} {}", tax(100), low_tax(100));
}

fn taxer(percent: u32) -> impl Fn(u32) -> u32 {
    move |price| price * percent / 100
}`,
        focus: [2, 3, 4],
        seconds: 7,
      },
      {
        text: "A closure can also remember something between calls. This one owns `total`, and adds the tax to it each time. That changes something, so it returns an `FnMut`.",
        code: `fn main() {
    let mut tax = taxer(20);
    println!("{}", tax(100));
    println!("{}", tax(50));
}

fn taxer(percent: u32) -> impl FnMut(u32) -> u32 {
    let mut total = 0;
    move |price| {
        total += price * percent / 100;
        total
    }
}`,
        focus: [7, 8, 9, 10, 11, 12],
        seconds: 12,
      },
      {
        text: "This prints 20, and then 30. Nobody else can reach `total`: it's a bit like an object with one private field and one method.",
        code: `fn main() {
    let mut tax = taxer(20);
    println!("{}", tax(100));
    println!("{}", tax(50));
}

fn taxer(percent: u32) -> impl FnMut(u32) -> u32 {
    let mut total = 0;
    move |price| {
        total += price * percent / 100;
        total
    }
}`,
        focus: [2, 3, 4],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "name-the-photos",
    title: "Name the photos",
    assignment:
      "A camera gives every photo a name. Write `photo_namer`. It gets the letter of the camera, and returns a closure that gives the next name each time you call it.\n\n- For camera `A`, that's `A01`, then `A02`, and so on.\n- There are always two digits, so after `A99` it starts again at `A01`.\n- Two cameras don't influence each other.",
    starter: `fn main() {
    let mut next = photo_namer('A');
    println!("{}", next());
    println!("{}", next());
}

fn photo_namer(camera: char) -> impl FnMut() -> String {
    || todo!()
}
`,
    solution: `fn main() {
    let mut next = photo_namer('A');
    println!("{}", next());
    println!("{}", next());
}

fn photo_namer(camera: char) -> impl FnMut() -> String {
    let mut number = 0;
    move || {
        number = number % 99 + 1;
        format!("{camera}{number:02}")
    }
}
`,
    checks: {
      tests: [
        {
          label: "Counts up from 01",
          code: `let mut next = photo_namer('A');
    assert_eq!([next(), next(), next()], ["A01", "A02", "A03"]);`,
        },
        {
          label: "Starts again after 99",
          code: `let mut next = photo_namer('C');
    for _ in 0..98 {
        next();
    }
    assert_eq!([next(), next(), next()], ["C99", "C01", "C02"]);`,
        },
        {
          label: "Keeps two cameras apart",
          code: `let mut beach = photo_namer('B');
    let mut kitchen = photo_namer('K');
    beach();
    beach();
    assert_eq!([kitchen(), beach()], ["K01", "B03"]);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "three-kinds-of-iterators",
    title: "Three kinds of iterators",
    steps: [
      {
        text: "An iterator gives you values one by one. You ask for them with `next`: you get `Some` with a value, and `None` when there are no more.",
        code: `fn main() {
    let prices = vec![3, 5];
    let mut walk = prices.iter();
    println!("{:?}", walk.next());
    println!("{:?}", walk.next());
    println!("{:?}", walk.next());
}`,
        focus: [3, 4, 5, 6],
        seconds: 10,
      },
      {
        text: "You've used them all along. A `for` loop calls `next` for you, until it gets `None`.",
        code: `fn main() {
    let prices = vec![3, 5];
    for price in prices.iter() {
        println!("{price}");
    }
}`,
        focus: [3, 4, 5],
        seconds: 7,
      },
      {
        text: "`iter` only borrows the values: each `price` is a `&i32`. So you can still use the list afterwards. `for price in &prices` does the same.",
        code: `fn main() {
    let prices = vec![3, 5];
    for price in prices.iter() {
        println!("{price}");
    }
    println!("{prices:?}");
}`,
        focus: [3, 6],
        seconds: 10,
      },
      {
        text: "With `iter_mut` you get a mutable borrow of each value, so you can change them in place. The star follows the borrow to the number itself.",
        code: `fn main() {
    let mut prices = vec![3, 5];
    for price in prices.iter_mut() {
        *price += 1;
    }
    println!("{prices:?}");
}`,
        focus: [2, 3, 4, 6],
        seconds: 10,
      },
      {
        text: "`into_iter` moves the values out of the list, one by one. After that the list is gone, so the last line doesn't compile. `for price in prices` does the same.",
        code: `fn main() {
    let prices = vec![3, 5];
    for price in prices.into_iter() {
        println!("{price}");
    }
    println!("{prices:?}");
}`,
        focus: [3, 6],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "happy-hour",
    title: "Happy hour",
    assignment:
      "The bar changes its prices for happy hour. Write `change_prices`. It calls `rule` for every drink on the menu, and gives the drink the price that comes back.\n\nIf the rule returns 0, that must be a mistake. Then the drink keeps its old price.\n\nThe menu is a mutable borrow, so change the drinks in place.",
    starter: `struct Drink {
    name: String,
    cents: u32,
}

fn main() {
    let mut menu = vec![
        Drink { name: String::from("Cola"), cents: 300 },
        Drink { name: String::from("Beer"), cents: 450 },
    ];
    change_prices(&mut menu, |drink| drink.cents / 2);
    for drink in &menu {
        println!("{}: {}", drink.name, drink.cents);
    }
}

fn change_prices(menu: &mut [Drink], rule: impl Fn(&Drink) -> u32) {
    todo!()
}
`,
    solution: `struct Drink {
    name: String,
    cents: u32,
}

fn main() {
    let mut menu = vec![
        Drink { name: String::from("Cola"), cents: 300 },
        Drink { name: String::from("Beer"), cents: 450 },
    ];
    change_prices(&mut menu, |drink| drink.cents / 2);
    for drink in &menu {
        println!("{}: {}", drink.name, drink.cents);
    }
}

fn change_prices(menu: &mut [Drink], rule: impl Fn(&Drink) -> u32) {
    for drink in menu.iter_mut() {
        let cents = rule(drink);
        if cents > 0 {
            drink.cents = cents;
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Changes every price",
          code: `let mut menu = [300, 450, 200].map(|cents| Drink { name: String::from("Tea"), cents });
    change_prices(&mut menu, |drink| drink.cents - 50);
    assert_eq!(menu.map(|drink| drink.cents), [250, 400, 150]);`,
        },
        {
          label: "Lets the rule look at the whole drink",
          code: `let mut menu = ["Tea", "Beer"].map(|name| Drink { name: String::from(name), cents: 400 });
    change_prices(&mut menu, |drink| if drink.name == "Beer" { 250 } else { drink.cents });
    assert_eq!(menu.map(|drink| drink.cents), [400, 250]);`,
        },
        {
          label: "Keeps the old price if the rule returns 0",
          code: `let mut menu = [1, 300].map(|cents| Drink { name: String::from("Water"), cents });
    change_prices(&mut menu, |drink| drink.cents / 2);
    assert_eq!(menu.map(|drink| drink.cents), [1, 150]);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "lazy-steps",
    title: "Lazy steps",
    steps: [
      {
        text: "You know `map` from JavaScript. But this prints only “Ready”. Iterators are lazy: `map` just remembers what to do, until someone asks for the values.",
        code: `fn main() {
    let cents = vec![250, 1000, 475];
    let euros = cents.iter().map(|c| {
        println!("Look at {c}");
        c / 100
    });
    println!("Ready");
}`,
        focus: [3, 4, 5, 6],
        seconds: 11,
      },
      {
        text: "`collect` does ask for them, and puts them in a new list. It can make many things, so you have to say which type you want.",
        code: `fn main() {
    let cents = vec![250, 1000, 475];
    let euros: Vec<u32> = cents
        .iter()
        .map(|c| {
            println!("Look at {c}");
            c / 100
        })
        .collect();
    println!("{euros:?}");
}`,
        focus: [3, 9, 10],
        seconds: 10,
      },
      {
        text: "`filter` only lets some values through. It borrows each value to look at it, and `iter` already gave a borrow. That's why you need two stars here.",
        code: `fn main() {
    let cents = vec![250, 1000, 475];
    let euros: Vec<u32> = cents
        .iter()
        .filter(|c| **c >= 300)
        .map(|c| {
            println!("Look at {c}");
            c / 100
        })
        .collect();
    println!("{euros:?}");
}`,
        focus: [4, 5],
        seconds: 12,
      },
      {
        text: "`take(1)` stops after one value. So 475 never even gets to `map`. In JavaScript, every step would first go through the whole array.",
        code: `fn main() {
    let cents = vec![250, 1000, 475];
    let euros: Vec<u32> = cents
        .iter()
        .filter(|c| **c >= 300)
        .map(|c| {
            println!("Look at {c}");
            c / 100
        })
        .take(1)
        .collect();
    println!("{euros:?}");
}`,
        focus: [7, 10],
        seconds: 11,
      },
      {
        text: "That's also why it's fast. There are no lists in between: each value goes through all the steps, and then the next one starts.",
        code: `fn main() {
    let cents = vec![250, 1000, 475];
    let euros: Vec<u32> = cents
        .iter()
        .filter(|c| **c >= 300)
        .map(|c| {
            println!("Look at {c}");
            c / 100
        })
        .take(1)
        .collect();
    println!("{euros:?}");
}`,
        focus: [4, 5, 6, 7, 8, 9, 10, 11],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "stock-up",
    title: "Stock up",
    assignment:
      "The shop wants at least `minimum` of every product. Write `to_order`, which makes the list for the supplier.\n\n- Skip products that have enough.\n- For the others, say how many are missing: with a minimum of 10 and 3 left, milk becomes `Milk: 7`.\n- Keep the order of the products.\n\nTry it with `filter`, `map` and `collect`, without a loop.",
    starter: `struct Product {
    name: String,
    stock: u32,
}

fn main() {
    let products = vec![
        Product { name: String::from("Milk"), stock: 3 },
        Product { name: String::from("Rice"), stock: 24 },
    ];
    println!("{:?}", to_order(&products, 10));
}

fn to_order(products: &[Product], minimum: u32) -> Vec<String> {
    todo!()
}
`,
    solution: `struct Product {
    name: String,
    stock: u32,
}

fn main() {
    let products = vec![
        Product { name: String::from("Milk"), stock: 3 },
        Product { name: String::from("Rice"), stock: 24 },
    ];
    println!("{:?}", to_order(&products, 10));
}

fn to_order(products: &[Product], minimum: u32) -> Vec<String> {
    products
        .iter()
        .filter(|product| product.stock < minimum)
        .map(|product| format!("{}: {}", product.name, minimum - product.stock))
        .collect()
}
`,
    checks: {
      tests: [
        {
          label: "Says how many are missing, in the same order",
          code: `let products = [("Tea", 0), ("Rice", 24), ("Milk", 3)]
        .map(|(name, stock)| Product { name: String::from(name), stock });
    assert_eq!(to_order(&products, 10), ["Tea: 10", "Milk: 7"]);`,
        },
        {
          label: "Skips a product with exactly enough",
          code: `let products = [("Tea", 5), ("Rice", 4)]
        .map(|(name, stock)| Product { name: String::from(name), stock });
    assert_eq!(to_order(&products, 5), ["Rice: 1"]);`,
        },
        {
          label: "Gives an empty list if nothing is missing",
          code: `let products = [Product { name: String::from("Tea"), stock: 9 }];
    assert!(to_order(&products, 2).is_empty());
    assert!(to_order(&[], 2).is_empty());`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "neighbors-and-totals",
    title: "Neighbors and totals",
    steps: [
      {
        text: "Some methods use up the whole iterator and give you one value. `sum` adds everything up. Like `collect`, it needs to know the type.",
        code: `fn main() {
    let costs = vec![4, 7, 2];
    let total: i32 = costs.iter().sum();
    println!("{total}");
}`,
        focus: [3],
        seconds: 8,
      },
      {
        text: "`fold` is like `reduce` in JavaScript, but the starting value comes first. Here you start with 20, and every cost goes off. That leaves 7.",
        code: `fn main() {
    let costs = vec![4, 7, 2];
    let left = costs.iter().fold(20, |left, c| left - c);
    println!("{left}");
}`,
        focus: [3],
        seconds: 10,
      },
      {
        text: "`enumerate` puts a number in front of every value, counting from 0. You get a tuple with both.",
        code: `fn main() {
    let costs = vec![4, 7, 2];
    for (index, cost) in costs.iter().enumerate() {
        println!("{index}: {cost}");
    }
}`,
        focus: [3, 4],
        seconds: 8,
      },
      {
        text: "`zip` walks through two lists at the same time, and pairs them up. It stops when the shortest one ends.",
        code: `fn main() {
    let costs = vec![4, 7, 2];
    let days = vec!["Mon", "Tue", "Wed"];
    for (day, cost) in days.iter().zip(costs.iter()) {
        println!("{day}: {cost}");
    }
}`,
        focus: [3, 4, 5],
        seconds: 9,
      },
      {
        text: "`windows(2)` gives every value together with the next one: first 4 and 7, then 7 and 2. Each window is a slice, so you use an index.",
        code: `fn main() {
    let costs = vec![4, 7, 2];
    for pair in costs.windows(2) {
        println!("Change: {}", pair[1] - pair[0]);
    }
}`,
        focus: [3, 4],
        seconds: 10,
      },
      {
        text: "`any` and `all` answer a question about the values. They stop as soon as the answer is certain.",
        code: `fn main() {
    let costs = vec![4, 7, 2];
    let expensive = costs.iter().any(|cost| *cost > 5);
    let up = costs.windows(2).all(|pair| pair[0] < pair[1]);
    println!("{expensive} {up}");
}`,
        focus: [3, 4],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "up-and-down",
    title: "Up and down",
    assignment:
      "During a hike, your watch writes down your height every few minutes. Write `climb`, which returns how many meters you went up in total, and how many you went down.\n\nFor `[100, 150, 130, 180]` you went up 50 and 50, and down 20. So that's `(100, 20)`.\n\nBoth numbers are 0 or more. With one height or none, the answer is `(0, 0)`.",
    starter: `fn main() {
    let (up, down) = climb(&[100, 150, 130, 180]);
    println!("{up} up, {down} down");
}

fn climb(heights: &[i32]) -> (i32, i32) {
    todo!()
}
`,
    solution: `fn main() {
    let (up, down) = climb(&[100, 150, 130, 180]);
    println!("{up} up, {down} down");
}

fn climb(heights: &[i32]) -> (i32, i32) {
    heights.windows(2).fold((0, 0), |(up, down), pair| {
        let step = pair[1] - pair[0];
        if step > 0 {
            (up + step, down)
        } else {
            (up, down - step)
        }
    })
}
`,
    checks: {
      tests: [
        {
          label: "Adds up both directions",
          code: `assert_eq!(climb(&[100, 150, 130, 180]), (100, 20));`,
        },
        {
          label: "Works if you only go down",
          code: `assert_eq!(climb(&[90, 60, 60, 10]), (0, 80));`,
        },
        {
          label: "Works below sea level",
          code: `assert_eq!(climb(&[-5, 10, -20]), (15, 30));`,
        },
        {
          label: "Works with one height, or none",
          code: `assert_eq!(climb(&[250]), (0, 0));
    assert_eq!(climb(&[]), (0, 0));`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "scan-the-barcode",
    title: "Scan the barcode",
    assignment:
      "The barcode on a product has 13 digits. The last one is there to catch scanning mistakes. Write `is_valid`, which checks a code like this:\n\n- Take the first digit once, the second three times, the third once, the fourth three times, and so on.\n- Add it all up. If you can divide the sum by 10, the code is right.\n\nA code that doesn't have exactly 13 characters, or has something other than digits in it, is never valid.\n\n`letter.to_digit(10)` turns a `char` into an `Option<u32>`. It gives `None` if it isn't a digit.",
    starter: `fn main() {
    println!("{}", is_valid("4006381333931"));
    println!("{}", is_valid("4006381333932"));
}

fn is_valid(code: &str) -> bool {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", is_valid("4006381333931"));
    println!("{}", is_valid("4006381333932"));
}

fn is_valid(code: &str) -> bool {
    if code.len() != 13 || !code.chars().all(|c| c.is_ascii_digit()) {
        return false;
    }
    let sum: u32 = code
        .chars()
        .filter_map(|c| c.to_digit(10))
        .enumerate()
        .map(|(index, digit)| if index % 2 == 0 { digit } else { digit * 3 })
        .sum();
    sum % 10 == 0
}
`,
    checks: {
      tests: [
        {
          label: "Accepts codes that are right",
          code: `assert!(is_valid("4006381333931"));
    assert!(is_valid("9780306406157"));`,
        },
        {
          label: "Finds a wrong digit",
          code: `assert!(!is_valid("4006381333932"));
    assert!(!is_valid("4016381333931"));`,
        },
        {
          label: "Finds two digits that traded places",
          code: `assert!(!is_valid("4006383133931"));`,
        },
        {
          label: "Refuses codes that are too short or too long",
          code: `assert!(!is_valid(""));
    assert!(!is_valid("400638133393"));
    assert!(!is_valid("000000000000"));
    assert!(!is_valid("40063813339310"));`,
        },
        {
          label: "Refuses anything but digits",
          code: `assert!(!is_valid("400638133393x"));
    assert!(!is_valid("400638 333931"));
    assert!(!is_valid("x000000000000"));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "collecting-anything",
    title: "Collecting anything",
    steps: [
      {
        text: "Every line has several parts. `map` would give you an iterator per line. `flat_map` puts them all behind each other, so you get one list of parts.",
        code: `fn main() {
    let text = "2 12\\n5 end 8";
    let parts: Vec<&str> = text
        .lines()
        .flat_map(|line| line.split(' '))
        .collect();
    println!("{parts:?}");
}`,
        focus: [2, 5],
        seconds: 11,
      },
      {
        text: "`take_while` lets values through until the closure says no. Then it stops for good, so the 8 doesn't come back.",
        code: `fn main() {
    let text = "2 12\\n5 end 8";
    let parts: Vec<&str> = text
        .lines()
        .flat_map(|line| line.split(' '))
        .take_while(|part| *part != "end")
        .collect();
    println!("{parts:?}");
}`,
        focus: [6],
        seconds: 9,
      },
      {
        text: "`collect` looks at the type you ask for. From tuples with two values, it can make a `HashMap`: the first is the key, the second the value.",
        code: `use std::collections::HashMap;

fn main() {
    let text = "2 12\\n5 end 8";
    let parts: HashMap<&str, usize> = text
        .lines()
        .flat_map(|line| line.split(' '))
        .take_while(|part| *part != "end")
        .map(|part| (part, part.len()))
        .collect();
    println!("{:?}", parts.get("12"));
}`,
        focus: [1, 5, 9, 11],
        seconds: 11,
      },
      {
        text: "Now we want numbers. `parse` can fail, so you get a list of results, and you'd have to check each one yourself.",
        code: `fn main() {
    let text = "2 12\\n5 end 8";
    let parts: Vec<Result<u32, _>> = text
        .lines()
        .flat_map(|line| line.split(' '))
        .take_while(|part| *part != "end")
        .map(|part| part.parse::<u32>())
        .collect();
    println!("{parts:?}");
}`,
        focus: [3, 7],
        seconds: 9,
      },
      {
        text: "Turn the type inside out, and `collect` does that for you: one `Result`, with the whole list in it.",
        code: `fn main() {
    let text = "2 12\\n5 end 8";
    let parts: Result<Vec<u32>, _> = text
        .lines()
        .flat_map(|line| line.split(' '))
        .take_while(|part| *part != "end")
        .map(|part| part.parse::<u32>())
        .collect();
    println!("{parts:?}");
}`,
        focus: [3],
        seconds: 9,
      },
      {
        text: "If one part is wrong, it stops there, and you get that error instead of a list. So you can put a question mark behind `collect`, as with any `Result`.",
        code: `fn main() {
    let text = "2 twelve\\n5 end 8";
    let parts: Result<Vec<u32>, _> = text
        .lines()
        .flat_map(|line| line.split(' '))
        .take_while(|part| *part != "end")
        .map(|part| part.parse::<u32>())
        .collect();
    println!("{parts:?}");
}`,
        focus: [2, 3, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "read-the-scores",
    title: "Read the scores",
    assignment:
      "Write `parse_scores`. It turns a text like `Ada:3,Linus:5` into a `HashMap` with a score for every name.\n\n- Every part is a name, a colon, and a whole number that isn't negative.\n- If a part is wrong, return an `Err` with that part. `Ada:3,Linus:five,Grace` gives `Err(\"Linus:five\")`: only the first mistake counts.\n- If a name comes back later, its last score counts.\n- An empty text is one empty part. That's wrong too, so you get `Err(\"\")`.\n\n`part.split_once(':')` gives the two halves as a tuple, in an `Option`.",
    starter: `use std::collections::HashMap;

fn main() {
    println!("{:?}", parse_scores("Ada:3"));
    println!("{:?}", parse_scores("Ada:3,Linus:five,Grace"));
}

fn parse_scores(text: &str) -> Result<HashMap<String, u32>, String> {
    todo!()
}
`,
    solution: `use std::collections::HashMap;

fn main() {
    println!("{:?}", parse_scores("Ada:3"));
    println!("{:?}", parse_scores("Ada:3,Linus:five,Grace"));
}

fn parse_scores(text: &str) -> Result<HashMap<String, u32>, String> {
    text.split(',').map(parse_score).collect()
}

fn parse_score(part: &str) -> Result<(String, u32), String> {
    let (name, score) = part.split_once(':').ok_or(part.to_string())?;
    let score = score.parse().map_err(|_| part.to_string())?;
    Ok((name.to_string(), score))
}
`,
    checks: {
      tests: [
        {
          label: "Reads all the scores",
          code: `let expected = HashMap::from([(String::from("Ada"), 3), (String::from("Linus"), 5)]);
    assert_eq!(parse_scores("Ada:3,Linus:5"), Ok(expected));`,
        },
        {
          label: "Returns the part that is wrong",
          code: `assert_eq!(parse_scores("Ada:3,Linus"), Err(String::from("Linus")));
    assert_eq!(parse_scores("Ada:-3,Linus:5"), Err(String::from("Ada:-3")));
    assert_eq!(parse_scores(""), Err(String::new()));`,
        },
        {
          label: "Only looks at the first mistake",
          code: `assert_eq!(parse_scores("Ada:3,Linus:five,Grace"), Err(String::from("Linus:five")));`,
        },
        {
          label: "Uses the last score of a name",
          code: `let expected = HashMap::from([(String::from("Ada"), 8)]);
    assert_eq!(parse_scores("Ada:3,Ada:8"), Ok(expected));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "your-own-iterator",
    title: "Your own iterator",
    steps: [
      {
        text: "`Iterator` is a trait, so your own types can be iterators too. This one will give 1, 2, 4, 8 and so on. It only has to remember which number comes next.",
        code: `struct Doubles {
    upcoming: u32,
}

fn main() {
    let doubles = Doubles { upcoming: 1 };
    println!("{}", doubles.upcoming);
}`,
        focus: [1, 2, 3],
        seconds: 10,
      },
      {
        text: "You write one function: `next`. `Item` is the type of the values it gives. This iterator never returns `None`, so it doesn't end by itself.",
        code: `struct Doubles {
    upcoming: u32,
}

impl Iterator for Doubles {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        let current = self.upcoming;
        self.upcoming *= 2;
        Some(current)
    }
}

fn main() {
    let mut doubles = Doubles { upcoming: 1 };
    println!("{:?}", doubles.next());
    println!("{:?}", doubles.next());
}`,
        focus: [5, 6, 8, 9, 10, 11],
        seconds: 13,
      },
      {
        text: "All the other methods come for free. `take(4)` stops after four values, so you can use it in a loop.",
        code: `struct Doubles {
    upcoming: u32,
}

impl Iterator for Doubles {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        let current = self.upcoming;
        self.upcoming *= 2;
        Some(current)
    }
}

fn main() {
    let doubles = Doubles { upcoming: 1 };
    for number in doubles.take(4) {
        println!("{number}");
    }
}`,
        focus: [16, 17, 18, 19],
        seconds: 9,
      },
      {
        text: "Because it's lazy, an endless iterator is no problem. Only the values someone asks for are made. This adds up everything below 100, and prints 127.",
        code: `struct Doubles {
    upcoming: u32,
}

impl Iterator for Doubles {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        let current = self.upcoming;
        self.upcoming *= 2;
        Some(current)
    }
}

fn main() {
    let doubles = Doubles { upcoming: 1 };
    let sum: u32 = doubles.take_while(|n| *n < 100).sum();
    println!("{sum}");
}`,
        focus: [16, 17, 18],
        seconds: 11,
      },
      {
        text: "Should it end by itself? Then return `None` at some point. Now `sum` can use it as it is.",
        code: `struct Doubles {
    upcoming: u32,
}

impl Iterator for Doubles {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.upcoming >= 100 {
            return None;
        }
        self.upcoming *= 2;
        Some(self.upcoming / 2)
    }
}

fn main() {
    let sum: u32 = Doubles { upcoming: 1 }.sum();
    println!("{sum}");
}`,
        focus: [9, 10, 11, 18],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "pay-it-off",
    title: "Pay it off",
    assignment:
      "You borrowed money, and pay it back every month. Make `Loan` an iterator that gives all the payments, one per month. Each month goes like this:\n\n1. If `debt` is 0, you're done, and there are no more payments.\n2. The bank adds interest: `percent` percent of the debt, rounded down.\n3. You pay `monthly`, but never more than the debt.\n\nWith a debt of 1000, 10 percent, and 400 a month, you pay 400, 400, 400 and 7.\n\nIf you pay less than the interest, it never ends. That's fine: an iterator doesn't have to.",
    starter: `struct Loan {
    debt: u32,
    percent: u32,
    monthly: u32,
}

impl Iterator for Loan {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        todo!()
    }
}

fn main() {
    let loan = Loan { debt: 1000, percent: 10, monthly: 400 };
    for (month, payment) in loan.enumerate() {
        println!("Month {}: {payment}", month + 1);
    }
}
`,
    solution: `struct Loan {
    debt: u32,
    percent: u32,
    monthly: u32,
}

impl Iterator for Loan {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.debt == 0 {
            return None;
        }
        self.debt += self.debt * self.percent / 100;
        let payment = self.monthly.min(self.debt);
        self.debt -= payment;
        Some(payment)
    }
}

fn main() {
    let loan = Loan { debt: 1000, percent: 10, monthly: 400 };
    for (month, payment) in loan.enumerate() {
        println!("Month {}: {payment}", month + 1);
    }
}
`,
    checks: {
      tests: [
        {
          label: "Pays until the debt is gone",
          code: `let loan = Loan { debt: 1000, percent: 10, monthly: 400 };
    assert_eq!(loan.collect::<Vec<_>>(), [400, 400, 400, 7]);`,
        },
        {
          label: "Has no empty payment at the end",
          code: `let loan = Loan { debt: 100, percent: 0, monthly: 50 };
    assert_eq!(loan.collect::<Vec<_>>(), [50, 50]);`,
        },
        {
          label: "Has no payments without a debt",
          code: `let mut loan = Loan { debt: 0, percent: 10, monthly: 400 };
    assert_eq!(loan.next(), None);`,
        },
        {
          label: "Goes on if the interest is higher than the payment",
          code: `let mut loan = Loan { debt: 1000, percent: 10, monthly: 50 };
    assert_eq!(loan.by_ref().take(3).collect::<Vec<_>>(), [50, 50, 50]);
    assert_eq!(loan.debt, 1165);`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "group-the-visits",
    title: "Group the visits",
    assignment:
      "The last one, and the hardest. A website knows at which minute someone clicked. Clicks shortly after each other belong to the same visit. You'll build an iterator that makes such groups, out of any other iterator.\n\nWrite `next` for `Groups`. Each time, it returns one group, as a `Vec`.\n\n- `same(a, b)` says if `b` belongs in the same group as `a`, the item right before it. So `[1, 20, 40]` is one group if the difference can be 30.\n- Keep the order, and don't lose any item. The last group counts too.\n- Without items there are no groups.\n- Be lazy: read no further than you need, so it also works if `items` never ends.\n\nYou only know that a group is over when you've already taken the first item of the next one. `waiting` is the place to keep it. To call a closure in a field, you need extra parentheses: `(self.same)(a, b)`.",
    starter: `struct Groups<I: Iterator, F> {
    items: I,
    same: F,
    waiting: Option<I::Item>,
}

fn groups<I, F>(items: I, same: F) -> Groups<I, F>
where
    I: Iterator,
    F: FnMut(&I::Item, &I::Item) -> bool,
{
    Groups { items, same, waiting: None }
}

impl<I, F> Iterator for Groups<I, F>
where
    I: Iterator,
    F: FnMut(&I::Item, &I::Item) -> bool,
{
    type Item = Vec<I::Item>;

    fn next(&mut self) -> Option<Vec<I::Item>> {
        todo!()
    }
}

fn main() {
    let clicks = vec![1, 20, 40, 90, 95, 300];
    for visit in groups(clicks.into_iter(), |a, b| b - a <= 30) {
        println!("{visit:?}");
    }
}
`,
    solution: `struct Groups<I: Iterator, F> {
    items: I,
    same: F,
    waiting: Option<I::Item>,
}

fn groups<I, F>(items: I, same: F) -> Groups<I, F>
where
    I: Iterator,
    F: FnMut(&I::Item, &I::Item) -> bool,
{
    Groups { items, same, waiting: None }
}

impl<I, F> Iterator for Groups<I, F>
where
    I: Iterator,
    F: FnMut(&I::Item, &I::Item) -> bool,
{
    type Item = Vec<I::Item>;

    fn next(&mut self) -> Option<Vec<I::Item>> {
        let mut last = match self.waiting.take() {
            Some(item) => item,
            None => self.items.next()?,
        };
        let mut group = Vec::new();
        while let Some(item) = self.items.next() {
            if !(self.same)(&last, &item) {
                self.waiting = Some(item);
                break;
            }
            group.push(last);
            last = item;
        }
        group.push(last);
        Some(group)
    }
}

fn main() {
    let clicks = vec![1, 20, 40, 90, 95, 300];
    for visit in groups(clicks.into_iter(), |a, b| b - a <= 30) {
        println!("{visit:?}");
    }
}
`,
    checks: {
      tests: [
        {
          label: "Groups the clicks, including the last one",
          code: `let clicks = vec![1, 20, 40, 90, 95, 300];
    let visits: Vec<_> = groups(clicks.into_iter(), |a, b| b - a <= 30).collect();
    assert_eq!(visits, [vec![1, 20, 40], vec![90, 95], vec![300]]);`,
        },
        {
          label: "Works if everything belongs together, or nothing",
          code: `assert_eq!(groups(1..4, |_, _| true).collect::<Vec<_>>(), [[1, 2, 3]]);
    assert_eq!(groups(1..4, |_, _| false).collect::<Vec<_>>(), [[1], [2], [3]]);`,
        },
        {
          label: "Gives no groups without items",
          code: `assert_eq!(groups(0..0, |_, _| true).count(), 0);`,
        },
        {
          label: "Works with texts",
          code: `let names = ["Ada", "Alan", "Grace"].map(String::from);
    let found: Vec<_> = groups(names.into_iter(), |a, b| a[..1] == b[..1]).collect();
    assert_eq!(found, [vec!["Ada", "Alan"], vec!["Grace"]]);`,
        },
        {
          label: "Is lazy, so the items don't have to end",
          code: `let mut taken = 0;
    let numbers = (1..).inspect(|_| taken += 1);
    let first: Vec<_> = groups(numbers, |_, b| b % 3 != 0).take(2).collect();
    assert_eq!(first, [vec![1, 2], vec![3, 4, 5]]);
    assert_eq!(taken, 6, "It took {taken} items, but 6 are enough");`,
        },
      ],
    },
  },
]
