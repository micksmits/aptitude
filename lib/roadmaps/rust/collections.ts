import type { Item } from "@/lib/roadmaps/types"

export const collections: Item[] = [
  {
    kind: "lesson",
    slug: "more-about-lists",
    title: "More about lists",
    steps: [
      {
        text: "You know `push` and `pop`, which work at the end of a `Vec`. `insert` puts something in at any place. Alan is on place 1 now, and everyone behind him moves up.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    queue.insert(1, "Alan");
    println!("{queue:?}");
}`,
        focus: [3],
        seconds: 10,
      },
      {
        text: "`remove` takes one out by its place, and closes the gap. In a long list, both are slow at the front: all the other values have to move.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    queue.insert(1, "Alan");
    queue.remove(0);
    println!("{queue:?}");
}`,
        focus: [4],
        seconds: 10,
      },
      {
        text: "If you don't care about the order, `swap_remove` is fast. It fills the gap with the last value. Now Grace is in front.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    queue.insert(1, "Alan");
    queue.swap_remove(0);
    println!("{queue:?}");
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "`extend` adds all values of another list. `sort` sorts the list itself. In JavaScript, `sort` treats numbers as texts. In Rust, 9 comes before 10, as you'd expect.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    queue.insert(1, "Alan");
    queue.swap_remove(0);
    queue.extend(["Linus", "Ada"]);
    queue.sort();
    println!("{queue:?}");
}`,
        focus: [5, 6],
        seconds: 11,
      },
      {
        text: "`dedup` removes doubles, but only if they're right next to each other. After sorting, they always are. So now there's one Linus left.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    queue.insert(1, "Alan");
    queue.swap_remove(0);
    queue.extend(["Linus", "Ada"]);
    queue.sort();
    queue.dedup();
    println!("{queue:?}");
}`,
        focus: [6, 7],
        seconds: 10,
      },
      {
        text: "The values are on the heap, in one block of memory. The capacity is how many fit in there. If it's full, `push` moves everything to a larger block. That's rare, so `push` is fast.",
        code: `fn main() {
    let mut queue = vec!["Ada", "Linus", "Grace"];
    queue.insert(1, "Alan");
    queue.swap_remove(0);
    queue.extend(["Linus", "Ada"]);
    queue.sort();
    queue.dedup();
    println!("{queue:?}");
    println!("{} of {}", queue.len(), queue.capacity());
}`,
        focus: [9],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-podium",
    title: "The podium",
    assignment:
      "`podium` should give the three highest scores, from high to low. Everyone with the same score shares a place, so each score is in there once.\n\nFor `[30, 50, 40, 50, 20]` the answer is `[50, 40, 30]`. If there are fewer than three different scores, the list is shorter.\n\nThe code that is there now gives `[30, 50, 40]`. Something is missing, and you need more than one line. `reverse` turns a list around, and `truncate(3)` keeps only the first three.",
    starter: `fn main() {
    println!("{:?}", podium(vec![30, 50, 40, 50, 20]));
}

fn podium(mut scores: Vec<u32>) -> Vec<u32> {
    scores.dedup();
    scores.truncate(3);
    scores
}
`,
    solution: `fn main() {
    println!("{:?}", podium(vec![30, 50, 40, 50, 20]));
}

fn podium(mut scores: Vec<u32>) -> Vec<u32> {
    scores.sort();
    scores.dedup();
    scores.reverse();
    scores.truncate(3);
    scores
}
`,
    checks: {
      tests: [
        {
          label: "Finds the three highest scores",
          code: `assert_eq!(podium(vec![30, 60, 40, 50, 20]), [60, 50, 40]);`,
        },
        {
          label: "Uses every score once",
          code: `assert_eq!(podium(vec![30, 50, 40, 50, 20]), [50, 40, 30]);
    assert_eq!(podium(vec![9, 1, 9, 2, 9, 2]), [9, 2, 1]);`,
        },
        {
          label: "Sorts numbers, not texts",
          code: `assert_eq!(podium(vec![9, 100, 20]), [100, 20, 9]);`,
        },
        {
          label: "Works with fewer than three scores",
          code: `assert_eq!(podium(vec![7, 7, 8]), [8, 7]);
    assert!(podium(vec![]).is_empty());`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "looking-things-up",
    title: "Looking things up",
    steps: [
      {
        text: "A `HashMap` connects keys to values, like a `Map` in JavaScript. It isn't loaded by default, so you need the `use` line. All keys have the same type, and so do all values.",
        code: `use std::collections::HashMap;

fn main() {
    let mut stock = HashMap::new();
    stock.insert("apples", 12);
    stock.insert("pears", 5);
    println!("{} kinds", stock.len());
}`,
        focus: [1, 4, 5, 6],
        seconds: 11,
      },
      {
        text: "`get` looks a value up. The key may not be there, so it gives an `Option`. This prints `Some(12)` and `None`.",
        code: `use std::collections::HashMap;

fn main() {
    let mut stock = HashMap::new();
    stock.insert("apples", 12);
    stock.insert("pears", 5);
    println!("{:?}", stock.get("apples"));
    println!("{:?}", stock.get("plums"));
}`,
        focus: [7, 8],
        seconds: 9,
      },
      {
        text: "Inside the `Some` is a reference, because the map keeps the value. `copied` makes a normal number of it. After that, you can choose 0 if it's not there.",
        code: `use std::collections::HashMap;

fn main() {
    let mut stock = HashMap::new();
    stock.insert("apples", 12);
    stock.insert("pears", 5);
    println!("{:?}", stock.get("apples"));
    println!("{}", stock.get("plums").copied().unwrap_or(0));
}`,
        focus: [8],
        seconds: 11,
      },
      {
        text: "Every key is in there once. `insert` with the same key replaces the value, and gives you the old one: `Some(12)`.",
        code: `use std::collections::HashMap;

fn main() {
    let mut stock = HashMap::new();
    stock.insert("apples", 12);
    stock.insert("pears", 5);
    println!("{:?}", stock.insert("apples", 20));
    println!("{:?}", stock.get("apples"));
}`,
        focus: [7, 8],
        seconds: 9,
      },
      {
        text: "To change a value where it is, use `get_mut`. You get a mutable reference, so you need a star to reach the number.",
        code: `use std::collections::HashMap;

fn main() {
    let mut stock = HashMap::new();
    stock.insert("apples", 12);
    stock.insert("pears", 5);
    if let Some(amount) = stock.get_mut("pears") {
        *amount -= 1;
    }
    println!("{:?}", stock.get("pears"));
}`,
        focus: [7, 8, 9],
        seconds: 9,
      },
      {
        text: "A loop gives you each key with its value. Watch out: a `HashMap` has no order. This can even print the lines in another order each time you run it.",
        code: `use std::collections::HashMap;

fn main() {
    let mut stock = HashMap::new();
    stock.insert("apples", 12);
    stock.insert("pears", 5);
    for (fruit, amount) in &stock {
        println!("{fruit}: {amount}");
    }
}`,
        focus: [7, 8, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "at-the-register",
    title: "At the register",
    assignment:
      "Fill in `total`. It gets the prices of a shop, and the products in someone's basket. It gives back what they cost together, as an `Ok`.\n\n- A product can be in the basket more than once. Then it counts each time.\n- If a product has no price, return an `Err` with its name. If there are more, take the first one in the basket.\n- An empty basket costs 0.\n\nThe keys are of the type `String`, but you can look them up with a `&str`. If you loop over a `&[&str]`, each value is a `&&str`: a reference to a reference. `*product` makes it a normal `&str`.",
    starter: `use std::collections::HashMap;

fn main() {
    let mut prices = HashMap::new();
    prices.insert(String::from("milk"), 120);
    prices.insert(String::from("bread"), 250);
    println!("{:?}", total(&prices, &["milk", "bread", "milk"]));
    println!("{:?}", total(&prices, &["milk", "caviar"]));
}

fn total(prices: &HashMap<String, u32>, basket: &[&str]) -> Result<u32, String> {
    todo!()
}
`,
    solution: `use std::collections::HashMap;

fn main() {
    let mut prices = HashMap::new();
    prices.insert(String::from("milk"), 120);
    prices.insert(String::from("bread"), 250);
    println!("{:?}", total(&prices, &["milk", "bread", "milk"]));
    println!("{:?}", total(&prices, &["milk", "caviar"]));
}

fn total(prices: &HashMap<String, u32>, basket: &[&str]) -> Result<u32, String> {
    let mut sum = 0;
    for product in basket {
        match prices.get(*product) {
            Some(price) => sum += price,
            None => return Err(String::from(*product)),
        }
    }
    Ok(sum)
}
`,
    checks: {
      tests: [
        {
          label: "Adds up the prices",
          code: `let prices = HashMap::from([("milk".to_string(), 120), ("bread".to_string(), 250)]);
    assert_eq!(total(&prices, &["bread", "milk"]), Ok(370));`,
        },
        {
          label: "Counts a product each time it's in there",
          code: `let prices = HashMap::from([("milk".to_string(), 120), ("bread".to_string(), 250)]);
    assert_eq!(total(&prices, &["milk", "bread", "milk", "milk"]), Ok(610));`,
        },
        {
          label: "Names the first product without a price",
          code: `let prices = HashMap::from([("milk".to_string(), 120)]);
    let result = total(&prices, &["milk", "caviar", "truffle"]);
    assert_eq!(result, Err("caviar".to_string()));`,
        },
        {
          label: "Accepts something that is free",
          code: `let prices = HashMap::from([("bag".to_string(), 0), ("milk".to_string(), 120)]);
    assert_eq!(total(&prices, &["bag", "milk"]), Ok(120));`,
        },
        {
          label: "Works with an empty basket",
          code: `assert_eq!(total(&HashMap::new(), &[]), Ok(0));`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "there-already-or-not",
    title: "There already or not",
    steps: [
      {
        text: "To count words, you need two cases. Is the word in the map? Then add 1. Otherwise, put it in with a 1. That's a lot of code for something so common.",
        code: `use std::collections::HashMap;

fn main() {
    let mut found = HashMap::new();
    for word in ["tea", "cake", "tea"] {
        if let Some(count) = found.get_mut(word) {
            *count += 1;
        } else {
            found.insert(word, 1);
        }
    }
    println!("{:?}", found.get("tea"));
}`,
        focus: [6, 7, 8, 9, 10],
        seconds: 11,
      },
      {
        text: "`entry` is the place of a key in the map, full or empty. `or_insert(0)` puts a 0 in if it's empty. Either way, you get a mutable reference to the value.",
        code: `use std::collections::HashMap;

fn main() {
    let mut found = HashMap::new();
    for word in ["tea", "cake", "tea"] {
        let count = found.entry(word).or_insert(0);
        *count += 1;
    }
    println!("{:?}", found.get("tea"));
}`,
        focus: [6, 7],
        seconds: 12,
      },
      {
        text: "Most people write it on one line. The star is for everything behind it, up to the `+=`.",
        code: `use std::collections::HashMap;

fn main() {
    let mut found = HashMap::new();
    for word in ["tea", "cake", "tea"] {
        *found.entry(word).or_insert(0) += 1;
    }
    println!("{:?}", found.get("tea"));
}`,
        focus: [6],
        seconds: 8,
      },
      {
        text: "The value can also be a list. Here, the key is the length of a word. A new key starts with an empty list, and then we `push` to it. `get` wants a reference to a key, so it's `&3`.",
        code: `use std::collections::HashMap;

fn main() {
    let mut found = HashMap::new();
    for word in ["tea", "cake", "tea"] {
        found.entry(word.len()).or_insert(vec![]).push(word);
    }
    println!("{:?}", found.get(&3));
}`,
        focus: [6, 8],
        seconds: 13,
      },
      {
        text: "`or_default` starts with the standard value of the type: an empty list, an empty text, 0 or `false`. With the type written out, everyone can see what's in the map.",
        code: `use std::collections::HashMap;

fn main() {
    let mut found: HashMap<usize, Vec<&str>> = HashMap::new();
    for word in ["tea", "cake", "tea"] {
        found.entry(word.len()).or_default().push(word);
    }
    println!("{:?}", found.get(&3));
}`,
        focus: [4, 6],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "count-the-votes",
    title: "Count the votes",
    assignment:
      'A group votes on where to eat. Fill in `winner`, which gives back the place with the most votes.\n\n- An empty text is someone who didn\'t choose. It doesn\'t count as a vote.\n- If two or more places share the first place, there is no winner: `None`.\n- Without any votes, it\'s `None` too.\n\nSo `["pizza", "sushi", "pizza"]` gives `Some("pizza")`, and `["pizza", "sushi"]` gives `None`.',
    starter: `fn main() {
    println!("{:?}", winner(&["pizza", "sushi", "pizza"]));
    println!("{:?}", winner(&["pizza", "sushi", ""]));
}

fn winner(votes: &[&str]) -> Option<String> {
    todo!()
}
`,
    solution: `use std::collections::HashMap;

fn main() {
    println!("{:?}", winner(&["pizza", "sushi", "pizza"]));
    println!("{:?}", winner(&["pizza", "sushi", ""]));
}

fn winner(votes: &[&str]) -> Option<String> {
    let mut counts: HashMap<&str, u32> = HashMap::new();
    for vote in votes {
        if !vote.is_empty() {
            *counts.entry(vote).or_insert(0) += 1;
        }
    }

    let mut most = 0;
    let mut winner = None;
    for (place, count) in counts {
        if count > most {
            most = count;
            winner = Some(String::from(place));
        } else if count == most {
            winner = None;
        }
    }
    winner
}
`,
    checks: {
      tests: [
        {
          label: "Finds the place with the most votes",
          code: `let votes = ["sushi", "pizza", "tacos", "pizza", "sushi", "pizza"];
    assert_eq!(winner(&votes), Some("pizza".to_string()));
    assert_eq!(winner(&["tacos"]), Some("tacos".to_string()));`,
        },
        {
          label: "Has no winner if the first place is shared",
          code: `assert_eq!(winner(&["pizza", "sushi"]), None);
    assert_eq!(winner(&["a", "b", "c", "a", "b"]), None);
    assert_eq!(winner(&["a", "b", "c", "a", "b", "c"]), None);`,
        },
        {
          label: "Allows the others to be equal",
          code: `// A map has no fixed order, so try it a few times.
    for _ in 0..50 {
        let votes = ["a", "b", "b", "c", "d", "b", "a", "c", "d"];
        assert_eq!(winner(&votes), Some("b".to_string()));
    }`,
        },
        {
          label: "Ignores people who didn't choose",
          code: `assert_eq!(winner(&["", "sushi", ""]), Some("sushi".to_string()));`,
        },
        {
          label: "Works without votes",
          code: `assert_eq!(winner(&[]), None);
    assert_eq!(winner(&["", ""]), None);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "every-value-once",
    title: "Every value once",
    steps: [
      {
        text: "A `HashSet` holds every value only once, like a `Set` in JavaScript. We put Ada in twice, but this prints 2.",
        code: `use std::collections::HashSet;

fn main() {
    let mut inside = HashSet::new();
    for guest in ["Ada", "Linus", "Ada"] {
        inside.insert(guest);
    }
    println!("{}", inside.len());
}`,
        focus: [4, 6, 8],
        seconds: 9,
      },
      {
        text: "`insert` returns a `bool`: `true` if the value is new. So in one line, you add it and find out if it was there already.",
        code: `use std::collections::HashSet;

fn main() {
    let mut inside = HashSet::new();
    for guest in ["Ada", "Linus", "Ada"] {
        if !inside.insert(guest) {
            println!("{guest} is here already");
        }
    }
    println!("{}", inside.len());
}`,
        focus: [6, 7, 8],
        seconds: 10,
      },
      {
        text: "`contains` only looks. A `Vec` has it too, but that has to walk through the whole list. A set finds the value in about one step, no matter how large it is.",
        code: `use std::collections::HashSet;

fn main() {
    let mut inside = HashSet::new();
    for guest in ["Ada", "Linus", "Ada"] {
        if !inside.insert(guest) {
            println!("{guest} is here already");
        }
    }
    println!("{}", inside.contains("Grace"));
}`,
        focus: [10],
        seconds: 11,
      },
      {
        text: "You can compare two sets. `intersection` gives what is in both. That's a reference to each value, and again in no fixed order.",
        code: `use std::collections::HashSet;

fn main() {
    let mut inside = HashSet::new();
    for guest in ["Ada", "Linus", "Ada"] {
        inside.insert(guest);
    }
    let invited = HashSet::from(["Ada", "Grace"]);
    for guest in inside.intersection(&invited) {
        println!("{guest} is welcome");
    }
}`,
        focus: [8, 9, 10, 11],
        seconds: 10,
      },
      {
        text: "`difference` gives what is only in the first set. Now you see who came without an invitation. `union` would give everyone, each once.",
        code: `use std::collections::HashSet;

fn main() {
    let mut inside = HashSet::new();
    for guest in ["Ada", "Linus", "Ada"] {
        inside.insert(guest);
    }
    let invited = HashSet::from(["Ada", "Grace"]);
    for guest in inside.difference(&invited) {
        println!("{guest} has to leave");
    }
}`,
        focus: [9, 10],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "trade-stickers",
    title: "Trade stickers",
    assignment:
      "You and a friend collect football stickers. Every sticker has a number. Fill in `to_give`, which returns the stickers that you can give to your friend.\n\n- You only give a sticker away if you have at least two of it.\n- Your friend shouldn't have it yet.\n- Each number is in the answer once, also if you have five of them. Sort them from low to high.\n- Some people have many thousands of stickers. One check uses a very large collection, so searching through a whole list for each sticker takes too long.\n\nYou have `[4, 7, 4, 9, 7, 9, 4, 1]` and your friend has `[7, 2]`? Then the answer is `[4, 9]`.",
    starter: `fn main() {
    let mine = [4, 7, 4, 9, 7, 9, 4, 1];
    let theirs = [7, 2];
    println!("{:?}", to_give(&mine, &theirs));
}

fn to_give(mine: &[u32], theirs: &[u32]) -> Vec<u32> {
    todo!()
}
`,
    solution: `use std::collections::HashSet;

fn main() {
    let mine = [4, 7, 4, 9, 7, 9, 4, 1];
    let theirs = [7, 2];
    println!("{:?}", to_give(&mine, &theirs));
}

fn to_give(mine: &[u32], theirs: &[u32]) -> Vec<u32> {
    let mut seen = HashSet::new();
    // Your friend has these, or gets them.
    let mut has = HashSet::new();
    for sticker in theirs {
        has.insert(sticker);
    }

    let mut result = Vec::new();
    for sticker in mine {
        let double = !seen.insert(sticker);
        if double && has.insert(sticker) {
            result.push(*sticker);
        }
    }
    result.sort();
    result
}
`,
    checks: {
      tests: [
        {
          label: "Finds what you have twice",
          code: `assert_eq!(to_give(&[4, 7, 4, 9, 7, 9, 4, 1], &[7, 2]), [4, 9]);`,
        },
        {
          label: "Keeps your last one",
          code: `assert!(to_give(&[1, 2, 3], &[]).is_empty());`,
        },
        {
          label: "Gives each number once, in order",
          code: `assert_eq!(to_give(&[30, 8, 30, 8, 30, 8, 8, 2, 2], &[]), [2, 8, 30]);`,
        },
        {
          label: "Gives nothing your friend has",
          code: `assert!(to_give(&[5, 5, 6, 6], &[6, 5, 5]).is_empty());`,
        },
        {
          label: "Is fast with large collections",
          code: `let mut mine = Vec::new();
    for number in 0..60_000 {
        mine.push(number);
        mine.push(number);
    }
    let theirs: Vec<u32> = (30_000..90_000).collect();
    let start = std::time::Instant::now();
    assert_eq!(to_give(&mine, &theirs).len(), 30_000);
    assert!(start.elapsed().as_secs() < 3, "This takes too long. Use a HashSet.");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "always-in-order",
    title: "Always in order",
    steps: [
      {
        text: "A `BTreeMap` works like a `HashMap`, but it keeps its keys sorted. We put the bus of 7:30 in later, and it's still the first in the loop.",
        code: `use std::collections::BTreeMap;

fn main() {
    let mut buses = BTreeMap::new();
    buses.insert(915, "Harbor");
    buses.insert(730, "Airport");
    buses.insert(1140, "Zoo");
    for (time, place) in &buses {
        println!("{time}: {place}");
    }
}`,
        focus: [4, 6, 8],
        seconds: 10,
      },
      {
        text: "So it knows the first and the last one. The map could be empty, so you get an `Option`, with the key and the value in a tuple.",
        code: `use std::collections::BTreeMap;

fn main() {
    let mut buses = BTreeMap::new();
    buses.insert(915, "Harbor");
    buses.insert(730, "Airport");
    buses.insert(1140, "Zoo");
    println!("{:?}", buses.first_key_value());
    println!("{:?}", buses.last_key_value());
}`,
        focus: [8, 9],
        seconds: 10,
      },
      {
        text: "`range` gives only a part of the keys: here, from 900 on. It finds the start right away, without looking at all the others.",
        code: `use std::collections::BTreeMap;

fn main() {
    let mut buses = BTreeMap::new();
    buses.insert(915, "Harbor");
    buses.insert(730, "Airport");
    buses.insert(1140, "Zoo");
    for (time, place) in buses.range(900..) {
        println!("{time}: {place}");
    }
}`,
        focus: [8],
        seconds: 9,
      },
      {
        text: "Without a loop, `next` takes the first of the range, and `next_back` the last. So this is the first bus from 900 on, and the last one before it.",
        code: `use std::collections::BTreeMap;

fn main() {
    let mut buses = BTreeMap::new();
    buses.insert(915, "Harbor");
    buses.insert(730, "Airport");
    buses.insert(1140, "Zoo");
    println!("{:?}", buses.range(900..).next());
    println!("{:?}", buses.range(..900).next_back());
}`,
        focus: [8, 9],
        seconds: 11,
      },
      {
        text: "There's a `BTreeSet` too, for sorted values without doubles. Finding one key is a bit slower than in a `HashMap`. So use these if the order matters to you.",
        code: `use std::collections::BTreeSet;

fn main() {
    let mut buses = BTreeSet::new();
    buses.insert(915);
    buses.insert(730);
    buses.insert(1140);
    println!("{buses:?}");
}`,
        focus: [1, 4, 8],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-next-ferry",
    title: "The next ferry",
    assignment:
      "Ferries leave at the same times every day. The map has the time, in minutes after midnight, and where that ferry goes. Fill in `next_ferry`. It gives back where the next ferry goes, and how many minutes you have to wait.\n\n- A ferry that leaves right now is the next one, and you wait 0 minutes.\n- If the last ferry of today is gone, take the first one of tomorrow. A day has 1440 minutes.\n- If there are no ferries at all, return `None`.\n\nWith ferries at 480 and 1200, and at time 1300, you wait 620 minutes for the one at 480.",
    starter: `use std::collections::BTreeMap;

fn main() {
    let mut ferries = BTreeMap::new();
    ferries.insert(1200, String::from("Texel"));
    ferries.insert(480, String::from("Vlieland"));
    println!("{:?}", next_ferry(&ferries, 1000));
    println!("{:?}", next_ferry(&ferries, 1300));
}

fn next_ferry(ferries: &BTreeMap<u32, String>, now: u32) -> Option<(String, u32)> {
    todo!()
}
`,
    solution: `use std::collections::BTreeMap;

fn main() {
    let mut ferries = BTreeMap::new();
    ferries.insert(1200, String::from("Texel"));
    ferries.insert(480, String::from("Vlieland"));
    println!("{:?}", next_ferry(&ferries, 1000));
    println!("{:?}", next_ferry(&ferries, 1300));
}

fn next_ferry(ferries: &BTreeMap<u32, String>, now: u32) -> Option<(String, u32)> {
    if let Some((time, place)) = ferries.range(now..).next() {
        return Some((place.clone(), time - now));
    }
    let (time, place) = ferries.first_key_value()?;
    Some((place.clone(), 1440 - now + time))
}
`,
    checks: {
      tests: [
        {
          label: "Finds the next ferry of today",
          code: `let ferries = BTreeMap::from([(480, "A"), (900, "B"), (1200, "C")]
        .map(|(time, place)| (time, place.to_string())));
    assert_eq!(next_ferry(&ferries, 500), Some(("B".to_string(), 400)));
    assert_eq!(next_ferry(&ferries, 0), Some(("A".to_string(), 480)));`,
        },
        {
          label: "Still catches the one that leaves now",
          code: `let ferries = BTreeMap::from([(480, "A".to_string()), (900, "B".to_string())]);
    assert_eq!(next_ferry(&ferries, 480), Some(("A".to_string(), 0)));
    assert_eq!(next_ferry(&ferries, 900), Some(("B".to_string(), 0)));`,
        },
        {
          label: "Waits until tomorrow if it has to",
          code: `let ferries = BTreeMap::from([(480, "A".to_string()), (1200, "B".to_string())]);
    assert_eq!(next_ferry(&ferries, 1300), Some(("A".to_string(), 620)));
    let ferries = BTreeMap::from([(0, "A".to_string())]);
    assert_eq!(next_ferry(&ferries, 1), Some(("A".to_string(), 1439)));`,
        },
        {
          label: "Works without ferries",
          code: `assert_eq!(next_ferry(&BTreeMap::new(), 600), None);`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "back-of-the-book",
    title: "Back of the book",
    assignment:
      "Many books have an index at the back: a list of words, and the pages they are on. Fill in `index`, which makes one. It gets the text of each page. The first is page 1.\n\nFor the pages `Bees make honey`, `honey Honey tea` and `no bees` it's this text:\n\n```\nbees: 1, 3\nhoney: 1, 2\nmake: 1\n```\n\n- The words are in alphabetical order. The pages go from low to high, each once.\n- Capitals don't matter. The index only has small letters.\n- Skip words of fewer than 4 letters. Count letters, not bytes: `één` has only 3.\n- There is no new line at the end, and without words the text is empty.\n\n`page.split_whitespace()` gives the words of a page. `word.to_lowercase()` gives a new `String`. And `word.chars().count()` counts the letters.",
    starter: `fn main() {
    let pages = ["Bees make honey", "honey Honey tea", "no bees"];
    println!("{}", index(&pages));
}

fn index(pages: &[&str]) -> String {
    todo!()
}
`,
    solution: `use std::collections::{BTreeMap, BTreeSet};

fn main() {
    let pages = ["Bees make honey", "honey Honey tea", "no bees"];
    println!("{}", index(&pages));
}

fn index(pages: &[&str]) -> String {
    let mut found: BTreeMap<String, BTreeSet<usize>> = BTreeMap::new();
    let mut number = 0;
    for page in pages {
        number += 1;
        for word in page.split_whitespace() {
            if word.chars().count() >= 4 {
                found.entry(word.to_lowercase()).or_default().insert(number);
            }
        }
    }

    let mut lines = Vec::new();
    for (word, pages) in &found {
        let mut numbers = Vec::new();
        for page in pages {
            numbers.push(format!("{page}"));
        }
        lines.push(format!("{word}: {}", numbers.join(", ")));
    }
    lines.join("\\n")
}
`,
    checks: {
      tests: [
        {
          label: "Makes the index from the example",
          code: `assert_eq!(
        index(&["Bees make honey", "honey Honey tea", "no bees"]),
        "bees: 1, 3\\nhoney: 1, 2\\nmake: 1"
    );`,
        },
        {
          label: "Puts the words in alphabetical order",
          code: `assert_eq!(index(&["Zebra apple Mango", "banana"]),
        "apple: 1\\nbanana: 2\\nmango: 1\\nzebra: 1");`,
        },
        {
          label: "Sorts the pages as numbers, each once",
          code: `let mut pages = vec!["none"; 12];
    pages[1] = "bees and Bees";
    pages[9] = "bees";
    pages[11] = "more BEES";
    assert_eq!(index(&pages).lines().next(), Some("bees: 2, 10, 12"));`,
        },
        {
          label: "Skips short words, and counts letters",
          code: `assert_eq!(index(&["één tea café"]), "café: 1");`,
        },
        {
          label: "Works without words",
          code: `assert_eq!(index(&[]), "");
    assert_eq!(index(&["", "a b c"]), "");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-list-with-two-ends",
    title: "A list with two ends",
    steps: [
      {
        text: "In a queue, you join at the back and leave at the front. With a `Vec`, `remove(0)` moves everyone up each time. A `VecDeque` is made for this.",
        code: `use std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::new();
    queue.push_back("Ada");
    queue.push_back("Linus");
    println!("{queue:?}");
}`,
        focus: [1, 4, 5, 6],
        seconds: 11,
      },
      {
        text: "`pop_front` takes the first one out. That's fast, however long the queue is. If it's empty, you get `None`.",
        code: `use std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::new();
    queue.push_back("Ada");
    queue.push_back("Linus");
    println!("{:?}", queue.pop_front());
    println!("{queue:?}");
}`,
        focus: [7],
        seconds: 8,
      },
      {
        text: "How? Inside it's a ring. It remembers where the front is, and only moves that mark. So `push_front` is fast too: Grace may go first.",
        code: `use std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::new();
    queue.push_back("Ada");
    queue.push_back("Linus");
    println!("{:?}", queue.pop_front());
    queue.push_front("Grace");
    println!("{queue:?}");
}`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "`front` only looks at the first one, and `back` at the last. `queue[1]`, `len` and `for` work like they do for a `Vec`.",
        code: `use std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::new();
    queue.push_back("Ada");
    queue.push_back("Linus");
    println!("{:?}", queue.pop_front());
    queue.push_front("Grace");
    println!("{:?}, then {}", queue.front(), queue[1]);
}`,
        focus: [9],
        seconds: 9,
      },
      {
        text: "With `while let`, you serve people until nobody is left. Inside the loop, you can still add someone.",
        code: `use std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::new();
    queue.push_back("Ada");
    queue.push_back("Linus");
    while let Some(name) = queue.pop_front() {
        println!("Next: {name}");
    }
}`,
        focus: [7, 8, 9],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "fair-printer",
    title: "Fair printer",
    assignment:
      'An office shares one printer. To keep it fair, it prints at most `per_turn` pages of a job. If the job isn\'t ready, it goes to the back of the queue with the pages that are left.\n\nFill in `finished`. It returns the names of the jobs in the order in which they are done.\n\nTake jobs of 5, 2 and 4 pages with the names `book`, `card` and `menu`, and 2 pages per turn:\n\n1. `book` has 3 left, and goes to the back.\n2. `card` is done.\n3. `menu` has 2 left, `book` has 1 left.\n4. `menu` is done, and then `book`.\n\nSo it\'s `["card", "menu", "book"]`. A job of 0 pages is done as soon as it\'s its turn. `per_turn` is at least 1.',
    starter: `fn main() {
    let jobs = [("book", 5), ("card", 2), ("menu", 4)];
    println!("{:?}", finished(&jobs, 2));
}

fn finished(jobs: &[(&str, u32)], per_turn: u32) -> Vec<String> {
    todo!()
}
`,
    solution: `use std::collections::VecDeque;

fn main() {
    let jobs = [("book", 5), ("card", 2), ("menu", 4)];
    println!("{:?}", finished(&jobs, 2));
}

fn finished(jobs: &[(&str, u32)], per_turn: u32) -> Vec<String> {
    let mut queue = VecDeque::new();
    for (name, pages) in jobs {
        queue.push_back((*name, *pages));
    }

    let mut done = Vec::new();
    while let Some((name, pages)) = queue.pop_front() {
        if pages <= per_turn {
            done.push(String::from(name));
        } else {
            queue.push_back((name, pages - per_turn));
        }
    }
    done
}
`,
    checks: {
      tests: [
        {
          label: "Finishes the jobs from the example",
          code: `let jobs = [("book", 5), ("card", 2), ("menu", 4)];
    assert_eq!(finished(&jobs, 2), ["card", "menu", "book"]);`,
        },
        {
          label: "Keeps the order if every job fits in one turn",
          code: `let jobs = [("a", 3), ("b", 10), ("c", 1)];
    assert_eq!(finished(&jobs, 10), ["a", "b", "c"]);`,
        },
        {
          label: "Keeps equal jobs in order",
          code: `let jobs = [("a", 6), ("b", 6), ("c", 5)];
    assert_eq!(finished(&jobs, 1), ["c", "a", "b"]);`,
        },
        {
          label: "Handles jobs without pages",
          code: `assert_eq!(finished(&[("a", 2), ("empty", 0)], 1), ["empty", "a"]);`,
        },
        {
          label: "Works without jobs",
          code: `assert!(finished(&[], 3).is_empty());`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "letters-and-bytes",
    title: "Letters and bytes",
    steps: [
      {
        text: "This word has 4 letters, but `len` says 5. It counts bytes. Rust stores text as UTF-8: a plain letter takes 1 byte, and others take 2, 3 or 4.",
        code: `fn main() {
    let word = "café";
    println!("{}", word.len());
}`,
        focus: [2, 3],
        seconds: 11,
      },
      {
        text: "`bytes` shows them. The first three are c, a and f. The last two, 195 and 169, are the `é` together.",
        code: `fn main() {
    let word = "café";
    println!("{}", word.len());
    for byte in word.bytes() {
        println!("{byte}");
    }
}`,
        focus: [4, 5, 6],
        seconds: 9,
      },
      {
        text: "`chars` puts the bytes together to letters, and gives you a `char` for each. So if you want to know how many there are, count those.",
        code: `fn main() {
    let word = "café";
    println!("{}", word.chars().count());
    for letter in word.chars() {
        println!("{letter}");
    }
}`,
        focus: [3, 4, 5, 6],
        seconds: 9,
      },
      {
        text: "`word[3]` works in JavaScript, but here it doesn't compile. Would it mean byte 3 or letter 3? Rust makes you say what you want.",
        code: `fn main() {
    let word = "café";
    println!("{}", word.chars().count());
    println!("{}", word[3]);
}`,
        focus: [4],
        seconds: 9,
        fails: true,
      },
      {
        text: "`chars().nth(3)` gives letter 3, counting from 0. It has to start at the front and walk there, because letters aren't all the same size. The word could be shorter, so it's an `Option`.",
        code: `fn main() {
    let word = "café";
    println!("{}", word.chars().count());
    println!("{:?}", word.chars().nth(3));
}`,
        focus: [4],
        seconds: 12,
      },
      {
        text: "A slice like `&word[0..3]` counts bytes. If it ends in the middle of a letter, the program panics. `get` is the safe way: with 4 bytes, you'd get half an `é`, so it's `None`.",
        code: `fn main() {
    let word = "café";
    println!("{}", &word[0..3]);
    println!("{:?}", word.get(0..4));
}`,
        focus: [3, 4],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "hide-the-names",
    title: "Hide the names",
    assignment:
      "A website shows who won a prize, but not with the full name. Fill in `hide`. It keeps the first and the last letter of every word, and puts a `*` in place of every letter in between.\n\n- `Grace Hopper` becomes `G***e H****r`.\n- Words of one or two letters stay the same.\n- One letter becomes one star, also if it takes more bytes: `Zoë Núñez` becomes `Z*ë N***z`.\n\nThere is always exactly one space between two words. You can add one letter to a `String` with `text.push('*')`.",
    starter: `fn main() {
    println!("{}", hide("Grace Hopper"));
    println!("{}", hide("Zoë Núñez"));
}

fn hide(name: &str) -> String {
    todo!()
}
`,
    solution: `fn main() {
    println!("{}", hide("Grace Hopper"));
    println!("{}", hide("Zoë Núñez"));
}

fn hide(name: &str) -> String {
    let mut words = Vec::new();
    for word in name.split_whitespace() {
        let count = word.chars().count();
        let mut hidden = String::new();
        let mut place = 0;
        for letter in word.chars() {
            place += 1;
            if place == 1 || place == count {
                hidden.push(letter);
            } else {
                hidden.push('*');
            }
        }
        words.push(hidden);
    }
    words.join(" ")
}
`,
    checks: {
      tests: [
        {
          label: "Hides the middle of every word",
          code: `assert_eq!(hide("Grace"), "G***e");
    assert_eq!(hide("Grace Hopper"), "G***e H****r");
    assert_eq!(hide("Ada King Lovelace"), "A*a K**g L******e");`,
        },
        {
          label: "Leaves short words alone",
          code: `assert_eq!(hide("Jo A Li"), "Jo A Li");`,
        },
        {
          label: "Counts letters, not bytes",
          code: `assert_eq!(hide("Zoë Núñez"), "Z*ë N***z");
    assert_eq!(hide("Øé"), "Øé");
    assert_eq!(hide("Émilie"), "É****e");`,
        },
        {
          label: "Works with an empty text",
          code: `assert_eq!(hide(""), "");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "building-a-text",
    title: "Building a text",
    steps: [
      {
        text: "A `String` can grow, like a `Vec`. In fact, inside it's a `Vec` of bytes. `push` adds one `char`, and `push_str` adds a text. Look at the quotes.",
        code: `fn main() {
    let mut link = String::new();
    link.push('/');
    link.push_str("blog");
    println!("{link}");
}`,
        focus: [2, 3, 4],
        seconds: 10,
      },
      {
        text: "You often build a text letter by letter. This turns a title into a link: `/my-first-post`. JavaScript makes a new text for every `+=`. Here, the same one grows.",
        code: `fn main() {
    let mut link = String::new();
    link.push('/');
    for letter in "My first post".chars() {
        match letter {
            ' ' => link.push('-'),
            _ => link.push(letter.to_ascii_lowercase()),
        }
    }
    println!("{link}");
}`,
        focus: [4, 5, 6, 7, 8, 9],
        seconds: 12,
      },
      {
        text: "`+` works too, but the left side has to be a `String` that you give away, and the right side a borrow. So after this, `site` is gone. `format!` is often easier.",
        code: `fn main() {
    let mut link = String::new();
    link.push('/');
    for letter in "My first post".chars() {
        match letter {
            ' ' => link.push('-'),
            _ => link.push(letter.to_ascii_lowercase()),
        }
    }
    let site = String::from("example.com");
    let link = site + &link;
    println!("{link}");
}`,
        focus: [10, 11],
        seconds: 12,
      },
      {
        text: "Do you need to jump through the letters, or change one? Then put them in a list first. `collect` does that for everything that `chars` gives. Now you can use an index.",
        code: `fn main() {
    let mut link = String::new();
    link.push('/');
    for letter in "My first post".chars() {
        match letter {
            ' ' => link.push('-'),
            _ => link.push(letter.to_ascii_lowercase()),
        }
    }
    let letters: Vec<char> = link.chars().collect();
    println!("{} {}", letters[1], letters[4]);
}`,
        focus: [10, 11],
        seconds: 12,
      },
      {
        text: "The other way around, you `collect` into a `String`. `iter` goes through the list without taking it. This prints `/My-first-post`.",
        code: `fn main() {
    let mut link = String::new();
    link.push('/');
    for letter in "My first post".chars() {
        match letter {
            ' ' => link.push('-'),
            _ => link.push(letter.to_ascii_lowercase()),
        }
    }
    let mut letters: Vec<char> = link.chars().collect();
    letters[1] = 'M';
    let link: String = letters.iter().collect();
    println!("{link}");
}`,
        focus: [10, 11, 12],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "unpack-the-text",
    title: "Unpack the text",
    assignment:
      "To save room, someone packed a text: the number before a letter says how often it's there. So `3a2b` is `aaabb`. Fill in `unpack`, which makes the original text again.\n\n- A letter without a number is there once: `a3b` is `abbb`.\n- A number can have more digits: `12x` is twelve times an `x`.\n- `0a` means that there is no `a`.\n- Everything that isn't a digit from 0 to 9 is a letter, also `-`, `é` or a space.\n- If there is a number at the end, without a letter, something is wrong. Then return `None`.\n\n`letter.to_digit(10)` gives `Some(7)` for `'7'`, and `None` if it isn't a digit. The numbers always fit in a `u32`.",
    starter: `fn main() {
    println!("{:?}", unpack("3a2b"));
    println!("{:?}", unpack("a12-!"));
    println!("{:?}", unpack("a3"));
}

fn unpack(text: &str) -> Option<String> {
    todo!()
}
`,
    solution: `fn main() {
    println!("{:?}", unpack("3a2b"));
    println!("{:?}", unpack("a12-!"));
    println!("{:?}", unpack("a3"));
}

fn unpack(text: &str) -> Option<String> {
    let mut result = String::new();
    // Not the same as 0: that's a number that was really there.
    let mut times: Option<u32> = None;
    for letter in text.chars() {
        if let Some(digit) = letter.to_digit(10) {
            times = Some(times.unwrap_or(0) * 10 + digit);
        } else {
            for _ in 0..times.unwrap_or(1) {
                result.push(letter);
            }
            times = None;
        }
    }
    if times.is_some() { None } else { Some(result) }
}
`,
    checks: {
      tests: [
        {
          label: "Repeats letters",
          code: `assert_eq!(unpack("3a2b").as_deref(), Some("aaabb"));
    assert_eq!(unpack("2é3 ").as_deref(), Some("éé   "));`,
        },
        {
          label: "Uses a letter without a number once",
          code: `assert_eq!(unpack("a3bc").as_deref(), Some("abbbc"));
    assert_eq!(unpack("").as_deref(), Some(""));`,
        },
        {
          label: "Reads numbers of more digits",
          code: `assert_eq!(unpack("12x").as_deref(), Some("xxxxxxxxxxxx"));
    assert_eq!(unpack("10-a").as_deref(), Some("----------a"));`,
        },
        {
          label: "Leaves out a letter with a 0",
          code: `assert_eq!(unpack("a0bc").as_deref(), Some("ac"));`,
        },
        {
          label: "Refuses a number without a letter",
          code: `assert_eq!(unpack("a3"), None);
    assert_eq!(unpack("a0"), None);
    assert_eq!(unpack("7"), None);`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-lending-library",
    title: "The lending library",
    assignment:
      "The last one. A library writes down what happens, one thing on each line:\n\n```\nadd Dune\nadd The Hobbit\nlend Ada Dune\nlend Linus Dune\nlend Grace Dune\nreturn Ada Dune\n```\n\nFill in `report`, which reads all of it and says how things are now:\n\n```\nDune: 0 free, lent to Linus, waiting: Grace\nThe Hobbit: 1 free\n```\n\n**What can happen**\n- `add` adds a copy of a book. There can be more copies of the same book.\n- `lend` gives a free copy to someone. If there is none, that person starts waiting. Someone who already has the book or is waiting for it doesn't get it again, and nothing changes. The same goes for a book that the library doesn't know.\n- `return` brings a copy back. If the person doesn't have the book, nothing changes.\n- If a copy comes free and people are waiting, the one who waits longest gets it right away. That goes for `add` too.\n\n**The report**\n- One line for each book, in alphabetical order.\n- `lent to` has the people in the order in which they got it, with `, ` in between. `waiting` has them in the order of the queue. Leave out the parts that are empty.\n\nA name is always one word, but a title can have more. Every line is right, and there are no empty lines. Start by thinking about what you have to know for each book, and make a `struct` for that.\n\n`text.split_once(' ')` helps to take a line apart, and `#[derive(Default)]` above a struct makes `or_default` work with it. To find someone in a list, you can use a loop, or `list.contains(&name)`.",
    starter: `fn main() {
    let events = "add Dune
add The Hobbit
lend Ada Dune
lend Linus Dune
lend Grace Dune
return Ada Dune";
    println!("{}", report(events));
}

fn report(events: &str) -> String {
    todo!()
}
`,
    solution: `use std::collections::{BTreeMap, VecDeque};

#[derive(Default)]
struct Book {
    free: u32,
    lent: Vec<String>,
    waiting: VecDeque<String>,
}

impl Book {
    /// Adds a copy, or gives it to the first person who waits for it.
    fn put_back(&mut self) {
        match self.waiting.pop_front() {
            Some(person) => self.lent.push(person),
            None => self.free += 1,
        }
    }

    fn lend(&mut self, person: String) {
        if self.lent.contains(&person) || self.waiting.contains(&person) {
            return;
        }
        if self.free > 0 {
            self.free -= 1;
            self.lent.push(person);
        } else {
            self.waiting.push_back(person);
        }
    }

    fn take_back(&mut self, person: &str) {
        for place in 0..self.lent.len() {
            if self.lent[place] == person {
                self.lent.remove(place);
                self.put_back();
                return;
            }
        }
    }
}

fn main() {
    let events = "add Dune
add The Hobbit
lend Ada Dune
lend Linus Dune
lend Grace Dune
return Ada Dune";
    println!("{}", report(events));
}

fn report(events: &str) -> String {
    let mut books: BTreeMap<&str, Book> = BTreeMap::new();
    for line in events.lines() {
        let Some((action, rest)) = line.split_once(' ') else {
            continue;
        };
        if action == "add" {
            books.entry(rest).or_default().put_back();
            continue;
        }
        let Some((person, title)) = rest.split_once(' ') else {
            continue;
        };
        let Some(book) = books.get_mut(title) else {
            continue;
        };
        match action {
            "lend" => book.lend(String::from(person)),
            _ => book.take_back(person),
        }
    }

    let mut lines = Vec::new();
    for (title, book) in &books {
        let mut line = format!("{title}: {} free", book.free);
        if !book.lent.is_empty() {
            line.push_str(", lent to ");
            line.push_str(&book.lent.join(", "));
        }
        let mut separator = ", waiting: ";
        for person in &book.waiting {
            line.push_str(separator);
            line.push_str(person);
            separator = ", ";
        }
        lines.push(line);
    }
    lines.join("\\n")
}
`,
    checks: {
      tests: [
        {
          label: "Counts the copies, in alphabetical order",
          code: `assert_eq!(
        report("add The Hobbit\\nadd Dune\\nadd The Hobbit\\nlend Ada The Hobbit"),
        "Dune: 1 free\\nThe Hobbit: 1 free, lent to Ada"
    );
    assert_eq!(report(""), "");`,
        },
        {
          label: "Keeps a queue for each book",
          code: `let start = "add Dune\\nlend Ada Dune\\nlend Linus Dune\\nlend Grace Dune\\n";
    assert_eq!(report(start), "Dune: 0 free, lent to Ada, waiting: Linus, Grace");
    assert_eq!(
        report(&format!("{start}return Ada Dune")),
        "Dune: 0 free, lent to Linus, waiting: Grace"
    );`,
        },
        {
          label: "Gives a new copy to who is waiting",
          code: `assert_eq!(
        report("add Dune\\nlend Ada Dune\\nlend Linus Dune\\nadd Dune\\nadd Dune"),
        "Dune: 1 free, lent to Ada, Linus"
    );`,
        },
        {
          label: "Never gives anyone the same book twice",
          code: `assert_eq!(
        report("add Dune\\nadd Dune\\nlend Ada Dune\\nlend Ada Dune"),
        "Dune: 1 free, lent to Ada"
    );
    assert_eq!(
        report("add Dune\\nlend Ada Dune\\nlend Bo Dune\\nlend Bo Dune\\nlend Ada Dune"),
        "Dune: 0 free, lent to Ada, waiting: Bo"
    );`,
        },
        {
          label: "Ignores unknown books and wrong returns",
          code: `assert_eq!(report("lend Ada Dune\\nreturn Ada Dune"), "");
    assert_eq!(
        report("add Dune\\nreturn Bo Dune\\nlend Ada Dune\\nlend Bo Dune\\nreturn Bo Dune"),
        "Dune: 0 free, lent to Ada, waiting: Bo"
    );`,
        },
      ],
    },
  },
]
