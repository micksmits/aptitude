import type { Item } from "@/lib/roadmaps/types"

export const concurrency: Item[] = [
  {
    kind: "lesson",
    slug: "a-second-thread",
    title: "A second thread",
    steps: [
      {
        text: "JavaScript runs your code in one thread. In Rust you can start more, and they run at the same time. `thread::spawn` starts one, with a closure as its work.",
        code: `use std::thread;

fn main() {
    let handle = thread::spawn(|| 2 + 3);
    let sum = handle.join().unwrap();
    println!("{sum}");
}`,
        focus: [4],
        seconds: 11,
      },
      {
        text: "You get a handle back. `join` waits until the thread is done, and gives you its result. It's a `Result`, because the thread could have panicked.",
        code: `use std::thread;

fn main() {
    let handle = thread::spawn(|| 2 + 3);
    let sum = handle.join().unwrap();
    println!("{sum}");
}`,
        focus: [4, 5],
        seconds: 11,
      },
      {
        text: "This closure borrows `prices`. But Rust doesn't know how long a thread runs. It could still be busy when `prices` is gone, so this doesn't compile.",
        code: `use std::thread;

fn main() {
    let prices = vec![2, 3];
    let handle = thread::spawn(|| prices.iter().sum::<i32>());
    let sum = handle.join().unwrap();
    println!("{sum}");
}`,
        focus: [4, 5],
        seconds: 11,
        fails: true,
      },
      {
        text: "With `move`, the thread becomes the owner of the list. Then it doesn't matter how long it takes.",
        code: `use std::thread;

fn main() {
    let prices = vec![2, 3];
    let handle = thread::spawn(move || prices.iter().sum::<i32>());
    let sum = handle.join().unwrap();
    println!("{sum}");
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "Here are three threads. You never know which one is done first. But we join them in the order we started them, so the results are always in order too.",
        code: `use std::thread;

fn main() {
    let mut handles = Vec::new();
    for number in 1..=3 {
        handles.push(thread::spawn(move || number * 10));
    }
    for handle in handles {
        println!("{}", handle.join().unwrap());
    }
}`,
        focus: [5, 6, 8, 9],
        seconds: 11,
      },
      {
        text: "Don't forget to join. When `main` ends, the program ends, and threads that are still busy just stop.",
        code: `use std::thread;

fn main() {
    let mut handles = Vec::new();
    for number in 1..=3 {
        handles.push(thread::spawn(move || number * 10));
    }
    for handle in handles {
        println!("{}", handle.join().unwrap());
    }
}`,
        focus: [8, 9, 10],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "dinner-is-ready",
    title: "Dinner is ready",
    assignment:
      "While one thread cooks, `main` sets the table. The program should print:\n\n```\nThe table is set\nThe soup is ready\n```\n\nIt doesn't compile. There are two mistakes, and maybe you'll only see one at first.",
    starter: `use std::thread;

fn main() {
    let dish = String::from("soup");
    let cook = thread::spawn(|| format!("The {dish} is ready"));
    println!("The table is set");
    let message = cook.join();
    println!("{message}");
}
`,
    solution: `use std::thread;

fn main() {
    let dish = String::from("soup");
    let cook = thread::spawn(move || format!("The {dish} is ready"));
    println!("The table is set");
    let message = cook.join().unwrap();
    println!("{message}");
}
`,
    checks: { output: "The table is set\nThe soup is ready" },
  },
  {
    kind: "challenge",
    slug: "develop-the-photos",
    title: "Develop the photos",
    assignment:
      "Developing a photo takes a while, but you can do many at the same time. Write `develop_all`. It starts one thread for every photo, calls `develop` in it, and returns the results.\n\n- The results are in the same order as the photos.\n- All threads really run at the same time. So don't wait for the first before you start the second.\n\nA photo is just a number here. The type `fn(u32) -> u32` is a normal function that you can pass along. It can be copied, like a number.",
    starter: `use std::thread;

fn main() {
    println!("{:?}", develop_all(vec![1, 2, 3], |photo| photo * 100));
}

fn develop_all(photos: Vec<u32>, develop: fn(u32) -> u32) -> Vec<u32> {
    todo!()
}
`,
    solution: `use std::thread;

fn main() {
    println!("{:?}", develop_all(vec![1, 2, 3], |photo| photo * 100));
}

fn develop_all(photos: Vec<u32>, develop: fn(u32) -> u32) -> Vec<u32> {
    let mut handles = Vec::new();
    for photo in photos {
        handles.push(thread::spawn(move || develop(photo)));
    }
    let mut results = Vec::new();
    for handle in handles {
        results.push(handle.join().unwrap());
    }
    results
}
`,
    checks: {
      tests: [
        {
          label: "Returns the results in order",
          code: `let results = develop_all((1..=20).collect(), |photo| photo * photo);
    assert_eq!(results, (1..=20).map(|photo| photo * photo).collect::<Vec<u32>>());`,
        },
        {
          label: "Runs all threads at the same time",
          code: `use std::sync::atomic::{AtomicU32, Ordering};
    use std::time::{Duration, Instant};
    static STARTED: AtomicU32 = AtomicU32::new(0);
    // Only gives back the photo if all four are being developed at once.
    fn wait_for_others(photo: u32) -> u32 {
        STARTED.fetch_add(1, Ordering::SeqCst);
        let start = Instant::now();
        while start.elapsed() < Duration::from_secs(1) {
            if STARTED.load(Ordering::SeqCst) == 4 {
                return photo;
            }
            std::thread::yield_now();
        }
        0
    }
    let results = develop_all(vec![1, 2, 3, 4], wait_for_others);
    assert_eq!(results, [1, 2, 3, 4], "The threads didn't run at the same time");`,
        },
        {
          label: "Works without photos",
          code: `assert!(develop_all(vec![], |photo| photo).is_empty());`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "threads-that-borrow",
    title: "Threads that borrow",
    steps: [
      {
        text: "`thread::scope` waits for all its threads at the closing brace. So Rust knows that they're done in time, and here a thread can just borrow `scores`.",
        code: `use std::thread;

fn main() {
    let scores = vec![4, 9, 2, 7];
    thread::scope(|s| {
        s.spawn(|| println!("{} scores", scores.len()));
    });
    println!("{scores:?}");
}`,
        focus: [5, 6, 7, 8],
        seconds: 11,
      },
      {
        text: "This splits the work over two threads. Each borrows half of the list, and nothing is copied. The scope returns what its closure returns.",
        code: `use std::thread;

fn main() {
    let scores = vec![4, 9, 2, 7];
    let (left, right) = scores.split_at(2);
    let total = thread::scope(|s| {
        let a = s.spawn(|| left.iter().sum::<i32>());
        let b = s.spawn(|| right.iter().sum::<i32>());
        a.join().unwrap() + b.join().unwrap()
    });
    println!("{total}");
}`,
        focus: [5, 6, 7, 8, 9],
        seconds: 12,
      },
      {
        text: "Two threads that change the same list at once is called a data race. In many languages that's a nasty bug. In Rust it doesn't compile: you can't have two mutable borrows.",
        code: `use std::thread;

fn main() {
    let mut scores = vec![4, 9, 2, 7];
    thread::scope(|s| {
        s.spawn(|| scores.push(5));
        s.spawn(|| scores.push(6));
    });
    println!("{scores:?}");
}`,
        focus: [6, 7],
        seconds: 12,
        fails: true,
      },
      {
        text: "`chunks_mut(2)` cuts the list into pieces of two, each with its own mutable borrow. The pieces don't overlap, so every thread can turn its own around.",
        code: `use std::thread;

fn main() {
    let mut scores = vec![4, 9, 2, 7];
    thread::scope(|s| {
        for chunk in scores.chunks_mut(2) {
            s.spawn(|| chunk.reverse());
        }
    });
    println!("{scores:?}");
}`,
        focus: [6, 7],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "proofreaders",
    title: "Proofreaders",
    assignment:
      "A few people check a book for mistakes. Write `count_mistakes`. It divides the pages over a number of threads, and returns how many mistakes they found together. `check` counts the mistakes on one page.\n\n- Each reader gets a few pages in a row: with 10 pages and 3 readers, that's 4, 4 and 2 pages.\n- Never start more threads than there are readers. There is at least one reader.\n- All readers work at the same time.\n- There can be fewer pages than readers, or no pages at all.\n\n`pages.chunks(4)` gives pieces of at most 4 pages, but it panics if the size is 0. `a.div_ceil(b)` divides, and rounds up.",
    starter: `use std::thread;

fn main() {
    let pages = ["teh cat", "a dog", "teh end of teh book"].map(String::from);
    let mistakes = count_mistakes(&pages, 2, |page| page.matches("teh").count());
    println!("{mistakes} mistakes");
}

fn count_mistakes(pages: &[String], readers: usize, check: fn(&str) -> usize) -> usize {
    todo!()
}
`,
    solution: `use std::thread;

fn main() {
    let pages = ["teh cat", "a dog", "teh end of teh book"].map(String::from);
    let mistakes = count_mistakes(&pages, 2, |page| page.matches("teh").count());
    println!("{mistakes} mistakes");
}

fn count_mistakes(pages: &[String], readers: usize, check: fn(&str) -> usize) -> usize {
    if pages.is_empty() {
        return 0;
    }
    thread::scope(|s| {
        let mut handles = Vec::new();
        for part in pages.chunks(pages.len().div_ceil(readers)) {
            handles.push(s.spawn(move || {
                part.iter().map(|page| check(page)).sum::<usize>()
            }));
        }
        handles.into_iter().map(|handle| handle.join().unwrap()).sum()
    })
}
`,
    checks: {
      tests: [
        {
          label: "Counts the mistakes on all pages",
          code: `let pages: Vec<_> = (0..10).map(|n| "x".repeat(n)).collect();
    for readers in 1..=10 {
        assert_eq!(count_mistakes(&pages, readers, |page| page.len()), 45);
    }`,
        },
        {
          label: "Works with few pages, or none",
          code: `assert_eq!(count_mistakes(&[String::from("abc")], 8, |page| page.len()), 3);
    assert_eq!(count_mistakes(&[], 3, |page| page.len()), 0);`,
        },
        {
          label: "Gives each reader a few pages in a row",
          code: `use std::sync::Mutex;
    use std::thread::ThreadId;
    static SEEN: Mutex<Vec<(ThreadId, usize)>> = Mutex::new(Vec::new());
    let pages: Vec<_> = (0..10).map(|n| n.to_string()).collect();
    count_mistakes(&pages, 3, |page| {
        SEEN.lock().unwrap().push((std::thread::current().id(), page.parse().unwrap()));
        0
    });
    let mut seen = SEEN.lock().unwrap().clone();
    seen.sort_by_key(|(_, page)| *page);
    let sizes: Vec<_> = seen.chunk_by(|a, b| a.0 == b.0).map(|part| part.len()).collect();
    assert_eq!(sizes, [4, 4, 2]);`,
        },
        {
          label: "Lets all readers work at the same time",
          code: `use std::sync::atomic::{AtomicU32, Ordering};
    use std::time::{Duration, Instant};
    static STARTED: AtomicU32 = AtomicU32::new(0);
    let pages = ["a", "b", "c"].map(String::from);
    let together = count_mistakes(&pages, 3, |_| {
        STARTED.fetch_add(1, Ordering::SeqCst);
        let start = Instant::now();
        while start.elapsed() < Duration::from_secs(1) {
            if STARTED.load(Ordering::SeqCst) == 3 {
                return 1;
            }
            std::thread::yield_now();
        }
        0
    });
    assert_eq!(together, 3, "The readers didn't work at the same time");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "sending-messages",
    title: "Sending messages",
    steps: [
      {
        text: "Threads can send each other messages through a channel. You get two ends: `tx` to send, and `rx` to receive. Here the thread owns `tx`.",
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        tx.send(String::from("tea")).unwrap();
    });
    println!("{}", rx.recv().unwrap());
}`,
        focus: [5, 6, 7, 9],
        seconds: 11,
      },
      {
        text: "`recv` waits for the next message. If all senders are gone and nothing is left, it returns an `Err`. `send` does that if the receiver is gone.",
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        tx.send(String::from("tea")).unwrap();
    });
    println!("{}", rx.recv().unwrap());
}`,
        focus: [7, 9],
        seconds: 11,
      },
      {
        text: "`send` moves the message to the other side. So you can't use it anymore, and the threads never touch the same text. This doesn't compile.",
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        let drink = String::from("tea");
        tx.send(drink).unwrap();
        println!("Sent {drink}");
    });
    println!("{}", rx.recv().unwrap());
}`,
        focus: [8, 9],
        seconds: 10,
        fails: true,
      },
      {
        text: "The receiver is also an iterator. The loop ends when all messages are read and `tx` is gone, so here at the end of the thread.",
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        for drink in ["tea", "cola"] {
            tx.send(drink).unwrap();
        }
    });
    for drink in rx {
        println!("{drink}");
    }
}`,
        focus: [10, 11, 12, 13],
        seconds: 10,
      },
      {
        text: "`mpsc` means multiple producers, single consumer: many senders, one receiver. Every thread gets a clone of `tx`.",
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    for drink in ["tea", "cola"] {
        let tx = tx.clone();
        thread::spawn(move || tx.send(drink).unwrap());
    }
    drop(tx);
    let mut drinks: Vec<&str> = rx.iter().collect();
    drinks.sort();
    println!("{drinks:?}");
}`,
        focus: [6, 7, 8],
        seconds: 9,
      },
      {
        text: "The first `tx` is still in `main`. Without this `drop`, `collect` would wait forever for a message from it. And any thread can be first, so we sort the result.",
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    for drink in ["tea", "cola"] {
        let tx = tx.clone();
        thread::spawn(move || tx.send(drink).unwrap());
    }
    drop(tx);
    let mut drinks: Vec<&str> = rx.iter().collect();
    drinks.sort();
    println!("{drinks:?}");
}`,
        focus: [10, 11, 12],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "many-kitchens",
    title: "Many kitchens",
    assignment:
      "A food court has several kitchens. A `Kitchen` is a function that gets a sender, and sends every dish that's ready.\n\nWrite `serve`. It starts every kitchen in its own thread, collects all the dishes, and returns them in alphabetical order.\n\n- The kitchens work at the same time.\n- You don't know how many dishes a kitchen makes. It can be none.\n- If two kitchens make the same dish, you get it twice.\n- Without kitchens, you get an empty list.\n\nIf your program never ends, think about who can still send something.",
    starter: `use std::sync::mpsc::{self, Sender};
use std::thread;

type Kitchen = fn(Sender<String>);

fn pizzeria(ready: Sender<String>) {
    ready.send(String::from("pizza")).unwrap();
    ready.send(String::from("calzone")).unwrap();
}

fn soup_bar(ready: Sender<String>) {
    ready.send(String::from("ramen")).unwrap();
}

fn serve(kitchens: Vec<Kitchen>) -> Vec<String> {
    todo!()
}

fn main() {
    println!("{:?}", serve(vec![pizzeria, soup_bar]));
}
`,
    solution: `use std::sync::mpsc::{self, Sender};
use std::thread;

type Kitchen = fn(Sender<String>);

fn pizzeria(ready: Sender<String>) {
    ready.send(String::from("pizza")).unwrap();
    ready.send(String::from("calzone")).unwrap();
}

fn soup_bar(ready: Sender<String>) {
    ready.send(String::from("ramen")).unwrap();
}

fn serve(kitchens: Vec<Kitchen>) -> Vec<String> {
    let (tx, rx) = mpsc::channel();
    for kitchen in kitchens {
        let tx = tx.clone();
        thread::spawn(move || kitchen(tx));
    }
    drop(tx);
    let mut dishes: Vec<String> = rx.iter().collect();
    dishes.sort();
    dishes
}

fn main() {
    println!("{:?}", serve(vec![pizzeria, soup_bar]));
}
`,
    checks: {
      tests: [
        {
          label: "Collects all dishes, in alphabetical order",
          code: `assert_eq!(serve(vec![pizzeria, soup_bar, pizzeria]), ["calzone", "calzone", "pizza", "pizza", "ramen"]);`,
        },
        {
          label: "Works with a kitchen that makes nothing",
          code: `assert_eq!(serve(vec![|_| {}, soup_bar]), ["ramen"]);`,
        },
        {
          label: "Works without kitchens",
          code: `assert!(serve(vec![]).is_empty());`,
        },
        {
          label: "Lets the kitchens work at the same time",
          code: `use std::sync::atomic::{AtomicU32, Ordering};
    use std::time::{Duration, Instant};
    static STARTED: AtomicU32 = AtomicU32::new(0);
    fn wait_for_others(ready: Sender<String>) {
        STARTED.fetch_add(1, Ordering::SeqCst);
        let start = Instant::now();
        while start.elapsed() < Duration::from_secs(1) {
            if STARTED.load(Ordering::SeqCst) == 3 {
                ready.send(String::from("stew")).unwrap();
                return;
            }
            std::thread::yield_now();
        }
    }
    let dishes = serve(vec![wait_for_others; 3]);
    assert_eq!(dishes, ["stew"; 3], "The kitchens didn't work at the same time");`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "assembly-line",
    title: "Assembly line",
    assignment:
      "In a factory, everyone does one thing, and passes the product on. Write `station`, which adds one step to the line. It starts a thread that receives every product from `input`, calls `work` for it, and sends the result on. The function returns the receiver of those results.\n\n- `station` returns right away, even if products still have to come.\n- Every result is sent as soon as it's ready, and in the same order.\n- When the input ends, the output ends too.\n- When nobody listens to the output anymore, the thread stops, and doesn't panic.\n\nSo you can put stations behind each other, as in `main`. They all work at the same time, each on another product.\n\n`T` and `U` can be any type here. `Send + 'static` says that a value can move to another thread, and doesn't borrow anything that could disappear.",
    starter: `use std::sync::mpsc::{self, Receiver};
use std::thread;

fn station<T, U>(input: Receiver<T>, work: fn(T) -> U) -> Receiver<U>
where
    T: Send + 'static,
    U: Send + 'static,
{
    todo!()
}

fn main() {
    let (tx, line) = mpsc::channel();
    let line = station(line, |size: u32| format!("chair {size}"));
    let line = station(line, |chair| format!("blue {chair}"));
    for size in [40, 45] {
        tx.send(size).unwrap();
    }
    drop(tx);
    for product in line {
        println!("{product}");
    }
}
`,
    solution: `use std::sync::mpsc::{self, Receiver};
use std::thread;

fn station<T, U>(input: Receiver<T>, work: fn(T) -> U) -> Receiver<U>
where
    T: Send + 'static,
    U: Send + 'static,
{
    let (tx, output) = mpsc::channel();
    thread::spawn(move || {
        for product in input {
            if tx.send(work(product)).is_err() {
                break;
            }
        }
    });
    output
}

fn main() {
    let (tx, line) = mpsc::channel();
    let line = station(line, |size: u32| format!("chair {size}"));
    let line = station(line, |chair| format!("blue {chair}"));
    for size in [40, 45] {
        tx.send(size).unwrap();
    }
    drop(tx);
    for product in line {
        println!("{product}");
    }
}
`,
    checks: {
      tests: [
        {
          label: "Does the work, in the same order",
          code: `let (tx, input) = mpsc::channel();
    (1..=50).for_each(|n| tx.send(n).unwrap());
    drop(tx);
    let output = station(station(input, |n: u32| n * 2), |n| n.to_string());
    let expected: Vec<_> = (1..=50).map(|n| (n * 2).to_string()).collect();
    assert_eq!(output.iter().collect::<Vec<_>>(), expected);`,
        },
        {
          label: "Returns right away, and sends results at once",
          code: `use std::time::Duration;
    let (tx, input) = mpsc::channel();
    let (done, started) = mpsc::channel();
    std::thread::spawn(move || done.send(station(input, |n: u32| n + 1)));
    let output = started.recv_timeout(Duration::from_secs(2)).expect("station waits for its input to end");
    for n in [1, 5] {
        tx.send(n).unwrap();
        assert_eq!(output.recv_timeout(Duration::from_secs(2)), Ok(n + 1));
    }`,
        },
        {
          label: "Stops when nobody listens anymore",
          code: `use std::time::{Duration, Instant};
    static PANICS: std::sync::atomic::AtomicU32 = std::sync::atomic::AtomicU32::new(0);
    struct Watch;
    impl Drop for Watch {
        fn drop(&mut self) {
            if std::thread::panicking() {
                PANICS.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
            }
        }
    }
    let (tx, input) = mpsc::channel();
    drop(station(input, |watch: Watch| watch));
    let start = Instant::now();
    while tx.send(Watch).is_ok() {
        assert!(start.elapsed() < Duration::from_secs(2), "The thread is still running");
        std::thread::sleep(Duration::from_millis(1));
    }
    std::thread::sleep(Duration::from_millis(5));
    assert_eq!(PANICS.load(std::sync::atomic::Ordering::SeqCst), 0, "The thread panicked");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "sharing-between-threads",
    title: "Sharing between threads",
    steps: [
      {
        text: "You know `Rc` for more than one owner. But if two threads change its counter at the same moment, the count could be wrong. So Rust stops you: this doesn't compile.",
        code: `use std::rc::Rc;
use std::thread;

fn main() {
    let menu = Rc::new(vec!["tea", "soup"]);
    let copy = Rc::clone(&menu);
    let cook = thread::spawn(move || copy.len());
    println!("{} {}", cook.join().unwrap(), menu.len());
}`,
        focus: [5, 6, 7],
        seconds: 12,
        fails: true,
      },
      {
        text: "`Arc` works the same, but its counter is atomic: it's safe with many threads. That makes it a little slower, so that's why `Rc` still exists.",
        code: `use std::sync::Arc;
use std::thread;

fn main() {
    let menu = Arc::new(vec!["tea", "soup"]);
    let copy = Arc::clone(&menu);
    let cook = thread::spawn(move || copy.len());
    println!("{} {}", cook.join().unwrap(), menu.len());
}`,
        focus: [1, 5, 6],
        seconds: 11,
      },
      {
        text: "How does Rust know? From two traits. A type is `Send` if you can move it to another thread, and `Sync` if several threads can borrow it at once.",
        code: `use std::sync::Arc;
use std::thread;

fn main() {
    let menu = Arc::new(vec!["tea", "soup"]);
    let copy = Arc::clone(&menu);
    let cook = thread::spawn(move || copy.len());
    println!("{} {}", cook.join().unwrap(), menu.len());
}`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "You don't write those traits yourself. A struct gets them if all its fields have them. A `RefCell` isn't `Sync`, so this doesn't compile.",
        code: `use std::cell::RefCell;
use std::sync::Arc;
use std::thread;

fn main() {
    let menu = Arc::new(RefCell::new(vec!["tea", "soup"]));
    let copy = Arc::clone(&menu);
    let cook = thread::spawn(move || copy.borrow_mut().push("pie"));
    cook.join().unwrap();
    println!("{:?}", menu.borrow());
}`,
        focus: [6, 8],
        seconds: 11,
        fails: true,
      },
      {
        text: "A `Mutex` is the version for threads. With `lock` you ask for the value. If another thread has it, you wait until it's your turn.",
        code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let menu = Arc::new(Mutex::new(vec!["tea", "soup"]));
    let copy = Arc::clone(&menu);
    let cook = thread::spawn(move || copy.lock().unwrap().push("pie"));
    cook.join().unwrap();
    println!("{:?}", menu.lock().unwrap());
}`,
        focus: [1, 5, 7, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "lesson",
    slug: "one-at-a-time",
    title: "One at a time",
    steps: [
      {
        text: "Four threads count visitors. In a scope you can borrow the `Mutex`, so you don't even need an `Arc`. The answer is always 4.",
        code: `use std::sync::Mutex;
use std::thread;

fn main() {
    let visitors = Mutex::new(0);
    thread::scope(|s| {
        for _ in 0..4 {
            s.spawn(|| *visitors.lock().unwrap() += 1);
        }
    });
    println!("{}", visitors.lock().unwrap());
}`,
        focus: [5, 7, 8, 11],
        seconds: 10,
      },
      {
        text: "`lock` gives you a guard: a smart pointer to the value. As long as the guard exists, all other threads have to wait. Here that's until the closing brace.",
        code: `use std::sync::Mutex;
use std::thread;

fn main() {
    let visitors = Mutex::new(0);
    thread::scope(|s| {
        for _ in 0..4 {
            s.spawn(|| {
                let mut count = visitors.lock().unwrap();
                *count += 1;
            });
        }
    });
    println!("{}", visitors.lock().unwrap());
}`,
        focus: [9, 10, 11],
        seconds: 11,
      },
      {
        text: "Only 3 people fit in. Looking and changing happen under the same lock, so nobody can come in between. This always prints 3.",
        code: `use std::sync::Mutex;
use std::thread;

fn main() {
    let visitors = Mutex::new(0);
    thread::scope(|s| {
        for _ in 0..4 {
            s.spawn(|| {
                let mut count = visitors.lock().unwrap();
                if *count < 3 {
                    *count += 1;
                }
            });
        }
    });
    println!("{}", visitors.lock().unwrap());
}`,
        focus: [9, 10, 11, 12],
        seconds: 11,
      },
      {
        text: "If you lock once to look, and again to change, two threads could both see 2, and both add one. Rust doesn't catch that mistake, so it's up to you.",
        code: `use std::sync::Mutex;
use std::thread;

fn main() {
    let visitors = Mutex::new(0);
    thread::scope(|s| {
        for _ in 0..4 {
            s.spawn(|| {
                let mut count = visitors.lock().unwrap();
                if *count < 3 {
                    *count += 1;
                }
            });
        }
    });
    println!("{}", visitors.lock().unwrap());
}`,
        focus: [9, 10, 11],
        seconds: 12,
      },
      {
        text: "And why `unwrap`? If a thread panics while it has the lock, the value may be half finished. Then the `Mutex` is poisoned, and `lock` gives everyone an `Err`.",
        code: `use std::sync::Mutex;
use std::thread;

fn main() {
    let visitors = Mutex::new(0);
    thread::scope(|s| {
        for _ in 0..4 {
            s.spawn(|| {
                let mut count = visitors.lock().unwrap();
                if *count < 3 {
                    *count += 1;
                }
            });
        }
    });
    println!("{}", visitors.lock().unwrap());
}`,
        focus: [9, 16],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "raffle-tickets",
    title: "Raffle tickets",
    assignment:
      "A raffle sells its tickets at many desks at once. Every desk is a thread, and they share one `Raffle`. Write its two functions.\n\n- `new` makes a raffle with the tickets 1, 2, 3 and so on, up to `tickets`.\n- `buy` sells the lowest tickets that are left, and returns them from low to high.\n- If there aren't enough left, it returns an empty list, and sells nothing.\n\nThe numbers you buy are always in a row. So if 1 to 6 are left, and two desks each sell three tickets at the same time, one gets 1, 2, 3 and the other 4, 5, 6.\n\n`list.drain(..3)` takes the first three values out of a `Vec`. It's an iterator, and it panics if there aren't that many.",
    starter: `use std::sync::Mutex;
use std::thread;

struct Raffle {
    left: Mutex<Vec<u32>>,
}

impl Raffle {
    fn new(tickets: u32) -> Raffle {
        todo!()
    }

    fn buy(&self, count: usize) -> Vec<u32> {
        todo!()
    }
}

fn main() {
    let raffle = Raffle::new(6);
    let mut sales = thread::scope(|s| {
        let a = s.spawn(|| raffle.buy(3));
        let b = s.spawn(|| raffle.buy(3));
        [a.join().unwrap(), b.join().unwrap()]
    });
    sales.sort();
    println!("{sales:?}");
    println!("{:?}", raffle.buy(1));
}
`,
    solution: `use std::sync::Mutex;
use std::thread;

struct Raffle {
    left: Mutex<Vec<u32>>,
}

impl Raffle {
    fn new(tickets: u32) -> Raffle {
        Raffle { left: Mutex::new((1..=tickets).collect()) }
    }

    fn buy(&self, count: usize) -> Vec<u32> {
        let mut left = self.left.lock().unwrap();
        if left.len() < count {
            return Vec::new();
        }
        left.drain(..count).collect()
    }
}

fn main() {
    let raffle = Raffle::new(6);
    let mut sales = thread::scope(|s| {
        let a = s.spawn(|| raffle.buy(3));
        let b = s.spawn(|| raffle.buy(3));
        [a.join().unwrap(), b.join().unwrap()]
    });
    sales.sort();
    println!("{sales:?}");
    println!("{:?}", raffle.buy(1));
}
`,
    checks: {
      tests: [
        {
          label: "Sells the lowest tickets first",
          code: `let raffle = Raffle::new(5);
    assert_eq!(raffle.buy(2), [1, 2]);
    assert_eq!(raffle.buy(1), [3]);
    assert_eq!(raffle.buy(2), [4, 5]);`,
        },
        {
          label: "Sells nothing if there aren't enough",
          code: `let raffle = Raffle::new(3);
    assert!(raffle.buy(4).is_empty());
    assert_eq!(raffle.buy(2), [1, 2]);
    assert!(raffle.buy(2).is_empty());
    assert_eq!(raffle.buy(1), [3]);
    assert!(raffle.buy(1).is_empty());`,
        },
        {
          label: "Keeps numbers in a row with many desks",
          code: `let raffle = Raffle::new(6000);
    let mut sales: Vec<Vec<u32>> = std::thread::scope(|s| {
        let desks: Vec<_> = (0..8)
            .map(|_| s.spawn(|| (0..300).map(|_| raffle.buy(3)).collect::<Vec<_>>()))
            .collect();
        desks.into_iter().flat_map(|desk| desk.join().unwrap()).collect()
    });
    sales.retain(|sale| !sale.is_empty());
    sales.sort();
    let expected: Vec<Vec<u32>> = (0..2000).map(|n| vec![n * 3 + 1, n * 3 + 2, n * 3 + 3]).collect();
    assert!(sales == expected, "Some numbers aren't in a row, or tickets were lost");`,
        },
        {
          label: "Never sells the last tickets twice",
          code: `let raffles: Vec<_> = (0..30000).map(|_| Raffle::new(5)).collect();
    let sold: usize = std::thread::scope(|s| {
        let desks: Vec<_> = (0..8)
            .map(|_| s.spawn(|| raffles.iter().map(|raffle| raffle.buy(3).len()).sum::<usize>()))
            .collect();
        desks.into_iter().map(|desk| desk.join().unwrap()).sum()
    });
    assert_eq!(sold, 90000);`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "many-readers-and-atomics",
    title: "Many readers and atomics",
    steps: [
      {
        text: "A `Mutex` lets one thread in, even to look. An `RwLock` makes a difference: `read` for threads that only look, and `write` for one that changes something.",
        code: `use std::sync::RwLock;

fn main() {
    let prices = RwLock::new(vec![3, 5]);
    prices.write().unwrap().push(8);
    println!("{:?}", prices.read().unwrap());
}`,
        focus: [4, 5, 6],
        seconds: 11,
      },
      {
        text: "While `a` is reading, another reader can come in too. A writer has to wait. With `try_read` and `try_write` you can see that without waiting: true, then false.",
        code: `use std::sync::RwLock;

fn main() {
    let prices = RwLock::new(vec![3, 5]);
    let a = prices.read().unwrap();
    println!("{}", prices.try_read().is_ok());
    println!("{}", prices.try_write().is_ok());
    println!("{:?}", a);
}`,
        focus: [5, 6, 7],
        seconds: 12,
      },
      {
        text: "For a single number, there's something lighter: an atomic. It can change in one step that nobody can interrupt, so you need no lock.",
        code: `use std::sync::atomic::{AtomicU32, Ordering};
use std::thread;

fn main() {
    let visits = AtomicU32::new(0);
    thread::scope(|s| {
        for _ in 0..4 {
            s.spawn(|| visits.fetch_add(1, Ordering::Relaxed));
        }
    });
    println!("{}", visits.load(Ordering::Relaxed));
}`,
        focus: [5, 8, 11],
        seconds: 10,
      },
      {
        text: "`fetch_add` adds, and returns the old value. Do it in one call. If you first `load` and then `store`, another thread can come in between, and a visit gets lost.",
        code: `use std::sync::atomic::{AtomicU32, Ordering};

fn main() {
    let visits = AtomicU32::new(7);
    let before = visits.fetch_add(1, Ordering::Relaxed);
    println!("{before}, then {}", visits.load(Ordering::Relaxed));
}`,
        focus: [5, 6],
        seconds: 12,
      },
      {
        text: "`Ordering` says what other threads see of your other changes. For a simple counter, `Relaxed` is enough. If you're not sure, use `SeqCst`, the strictest one.",
        code: `use std::sync::atomic::{AtomicU32, Ordering};

fn main() {
    let visits = AtomicU32::new(7);
    let before = visits.fetch_add(1, Ordering::SeqCst);
    println!("{before}, then {}", visits.load(Ordering::SeqCst));
}`,
        focus: [1, 5, 6],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-price-list",
    title: "The price list",
    assignment:
      "All the cash registers in a shop share one price list. They look up prices all the time, and a price rarely changes. Write four methods, which all work with `&self`:\n\n- `set` sets the price of a product, new or not.\n- `get` returns the price of a product, or `None` if it isn't on the list.\n- `raise` adds an amount to a price, and returns `true`. If the product isn't on the list, it returns `false` and adds nothing. No raise may get lost, even if threads raise the same price at the same time.\n- `lookups` returns how often `get` was called, also for products that aren't on the list.\n\nSeveral registers have to be able to `get` at the same time, without waiting for each other.",
    starter: `use std::collections::HashMap;
use std::sync::RwLock;
use std::sync::atomic::{AtomicU32, Ordering};
use std::thread;

struct PriceList {
    prices: RwLock<HashMap<String, u32>>,
    lookups: AtomicU32,
}

impl PriceList {
    fn new() -> PriceList {
        PriceList { prices: RwLock::new(HashMap::new()), lookups: AtomicU32::new(0) }
    }

    fn set(&self, product: &str, cents: u32) {
        todo!()
    }

    fn get(&self, product: &str) -> Option<u32> {
        todo!()
    }

    fn raise(&self, product: &str, cents: u32) -> bool {
        todo!()
    }

    fn lookups(&self) -> u32 {
        todo!()
    }
}

fn main() {
    let list = PriceList::new();
    list.set("milk", 100);
    thread::scope(|s| {
        for _ in 0..4 {
            s.spawn(|| list.raise("milk", 5));
        }
    });
    println!("{:?} {:?}", list.get("milk"), list.get("gold"));
    println!("{} lookups", list.lookups());
}
`,
    solution: `use std::collections::HashMap;
use std::sync::RwLock;
use std::sync::atomic::{AtomicU32, Ordering};
use std::thread;

struct PriceList {
    prices: RwLock<HashMap<String, u32>>,
    lookups: AtomicU32,
}

impl PriceList {
    fn new() -> PriceList {
        PriceList { prices: RwLock::new(HashMap::new()), lookups: AtomicU32::new(0) }
    }

    fn set(&self, product: &str, cents: u32) {
        self.prices.write().unwrap().insert(product.to_string(), cents);
    }

    fn get(&self, product: &str) -> Option<u32> {
        self.lookups.fetch_add(1, Ordering::Relaxed);
        self.prices.read().unwrap().get(product).copied()
    }

    fn raise(&self, product: &str, cents: u32) -> bool {
        match self.prices.write().unwrap().get_mut(product) {
            Some(price) => {
                *price += cents;
                true
            }
            None => false,
        }
    }

    fn lookups(&self) -> u32 {
        self.lookups.load(Ordering::Relaxed)
    }
}

fn main() {
    let list = PriceList::new();
    list.set("milk", 100);
    thread::scope(|s| {
        for _ in 0..4 {
            s.spawn(|| list.raise("milk", 5));
        }
    });
    println!("{:?} {:?}", list.get("milk"), list.get("gold"));
    println!("{} lookups", list.lookups());
}
`,
    checks: {
      tests: [
        {
          label: "Sets and finds prices",
          code: `let list = PriceList::new();
    list.set("milk", 100);
    list.set("tea", 250);
    list.set("milk", 120);
    assert_eq!([list.get("milk"), list.get("tea"), list.get("gold")], [Some(120), Some(250), None]);`,
        },
        {
          label: "Raises only prices that exist",
          code: `let list = PriceList::new();
    list.set("milk", 100);
    assert!(list.raise("milk", 30));
    assert!(!list.raise("gold", 30));
    assert_eq!([list.get("milk"), list.get("gold")], [Some(130), None]);`,
        },
        {
          label: "Loses no raises, and counts every lookup",
          code: `let list = PriceList::new();
    list.set("milk", 0);
    std::thread::scope(|s| {
        for _ in 0..8 {
            s.spawn(|| {
                for _ in 0..2000 {
                    list.raise("milk", 1);
                    list.get("milk");
                    list.get("gold");
                }
            });
        }
    });
    assert_eq!(list.lookups(), 32000);
    assert_eq!(list.get("milk"), Some(16000));`,
        },
        {
          label: "Lets several registers look at the same time",
          code: `use std::time::Duration;
    let list = std::sync::Arc::new(PriceList::new());
    list.set("milk", 100);
    let (tx, rx) = std::sync::mpsc::channel();
    let reading = list.prices.read().unwrap();
    let register = std::sync::Arc::clone(&list);
    std::thread::spawn(move || tx.send(register.get("milk")));
    let price = rx.recv_timeout(Duration::from_secs(1));
    drop(reading);
    assert_eq!(price, Ok(Some(100)), "get waits while someone else is reading");`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "deadlocks",
    title: "Deadlocks",
    steps: [
      {
        text: "`first` still has the lock, so `try_lock` fails and this prints false. With `lock`, the program would wait for itself, forever. That's a deadlock.",
        code: `use std::sync::Mutex;

fn main() {
    let ada = Mutex::new(10);
    let first = ada.lock().unwrap();
    println!("{}", ada.try_lock().is_ok());
    println!("{first}");
}`,
        focus: [5, 6],
        seconds: 11,
      },
      {
        text: "The fix is to let go in time. `drop` ends the guard, and then the lock is free again. Now you get true.",
        code: `use std::sync::Mutex;

fn main() {
    let ada = Mutex::new(10);
    let first = ada.lock().unwrap();
    println!("{first}");
    drop(first);
    println!("{}", ada.try_lock().is_ok());
}`,
        focus: [5, 7, 8],
        seconds: 9,
      },
      {
        text: "With two locks, it's harder to see. This thread moves money from Ada to Bob, and locks both. Alone, that's fine.",
        code: `use std::sync::Mutex;
use std::thread;

fn main() {
    let ada = Mutex::new(10);
    let bob = Mutex::new(20);
    thread::scope(|s| {
        s.spawn(|| {
            let mut from = ada.lock().unwrap();
            let mut to = bob.lock().unwrap();
            *from -= 5;
            *to += 5;
        });
    });
    println!("{} {}", ada.lock().unwrap(), bob.lock().unwrap());
}`,
        focus: [9, 10, 11, 12],
        seconds: 10,
      },
      {
        text: "Suppose another thread locks Bob first, and then Ada. Each could get its first lock, and then wait for the other one, forever. Rust doesn't warn you about this.",
        code: `use std::sync::Mutex;
use std::thread;

fn main() {
    let ada = Mutex::new(10);
    let bob = Mutex::new(20);
    thread::scope(|s| {
        s.spawn(|| {
            let mut from = ada.lock().unwrap();
            let mut to = bob.lock().unwrap();
            *from -= 5;
            *to += 5;
        });
    });
    println!("{} {}", ada.lock().unwrap(), bob.lock().unwrap());
}`,
        focus: [9, 10],
        seconds: 12,
      },
      {
        text: "The solution: everyone takes the locks in the same order. This second thread moves money from Bob to Ada, but it locks Ada first too. So nobody holds what the other needs first.",
        code: `use std::sync::Mutex;
use std::thread;

fn main() {
    let ada = Mutex::new(10);
    let bob = Mutex::new(20);
    thread::scope(|s| {
        s.spawn(|| {
            let mut from = ada.lock().unwrap();
            let mut to = bob.lock().unwrap();
            *from -= 5;
            *to += 5;
        });
        s.spawn(|| {
            let mut to = ada.lock().unwrap();
            let mut from = bob.lock().unwrap();
            *from -= 1;
            *to += 1;
        });
    });
    println!("{} {}", ada.lock().unwrap(), bob.lock().unwrap());
}`,
        focus: [9, 10, 15, 16],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "between-two-depots",
    title: "Between two depots",
    assignment:
      "Trucks bring parcels from one depot to another, and every truck is a thread. Write `ship`, which moves one parcel.\n\n- If the parcel is there, move it to the end of the other depot, and return `true`. If `from` has two with that name, only one goes.\n- If `from` doesn't have it, return `false`.\n- If `from` and `to` are the same depot, change nothing, and return `false`.\n- Nobody may ever see that a parcel is in neither depot, or in both. So keep both locks while you move it.\n- It may never get stuck, also if two trucks drive in opposite directions at the same time.\n\nEvery depot has its own `id`, and you can use that.",
    starter: `use std::sync::Mutex;
use std::thread;

struct Depot {
    id: u32,
    parcels: Mutex<Vec<String>>,
}

fn new_depot(id: u32, parcels: &[&str]) -> Depot {
    let parcels = parcels.iter().map(|name| name.to_string()).collect();
    Depot { id, parcels: Mutex::new(parcels) }
}

fn ship(from: &Depot, to: &Depot, parcel: &str) -> bool {
    todo!()
}

fn main() {
    let north = new_depot(1, &["lamp", "desk"]);
    let south = new_depot(2, &["sofa"]);
    thread::scope(|s| {
        s.spawn(|| ship(&north, &south, "lamp"));
        s.spawn(|| ship(&south, &north, "sofa"));
    });
    println!("{:?}", north.parcels.lock().unwrap());
    println!("{:?}", south.parcels.lock().unwrap());
}
`,
    solution: `use std::sync::Mutex;
use std::thread;

struct Depot {
    id: u32,
    parcels: Mutex<Vec<String>>,
}

fn new_depot(id: u32, parcels: &[&str]) -> Depot {
    let parcels = parcels.iter().map(|name| name.to_string()).collect();
    Depot { id, parcels: Mutex::new(parcels) }
}

fn ship(from: &Depot, to: &Depot, parcel: &str) -> bool {
    if from.id == to.id {
        return false;
    }
    // Always lock the depot with the lowest id first.
    let (mut source, mut target);
    if from.id < to.id {
        source = from.parcels.lock().unwrap();
        target = to.parcels.lock().unwrap();
    } else {
        target = to.parcels.lock().unwrap();
        source = from.parcels.lock().unwrap();
    }
    match source.iter().position(|name| name == parcel) {
        Some(index) => {
            target.push(source.remove(index));
            true
        }
        None => false,
    }
}

fn main() {
    let north = new_depot(1, &["lamp", "desk"]);
    let south = new_depot(2, &["sofa"]);
    thread::scope(|s| {
        s.spawn(|| ship(&north, &south, "lamp"));
        s.spawn(|| ship(&south, &north, "sofa"));
    });
    println!("{:?}", north.parcels.lock().unwrap());
    println!("{:?}", south.parcels.lock().unwrap());
}
`,
    checks: {
      tests: [
        {
          label: "Moves one parcel to the other depot",
          code: `let north = new_depot(1, &["lamp", "desk", "lamp"]);
    let south = new_depot(2, &["sofa"]);
    assert!(ship(&north, &south, "lamp"));
    assert!(ship(&south, &north, "sofa"));
    assert_eq!(north.parcels.into_inner().unwrap(), ["desk", "lamp", "sofa"]);
    assert_eq!(south.parcels.into_inner().unwrap(), ["lamp"]);`,
        },
        {
          label: "Changes nothing if the parcel isn't there",
          code: `let north = new_depot(1, &["lamp"]);
    let south = new_depot(2, &["sofa"]);
    assert!(!ship(&north, &south, "sofa"));
    assert_eq!(north.parcels.into_inner().unwrap(), ["lamp"]);
    assert_eq!(south.parcels.into_inner().unwrap(), ["sofa"]);`,
        },
        {
          label: "Doesn't get stuck with one depot, or with two trucks",
          code: `use std::time::Duration;
    let (tx, rx) = std::sync::mpsc::channel();
    std::thread::spawn(move || {
        let north = new_depot(1, &["lamp", "desk"]);
        let same = ship(&north, &north, "lamp");
        tx.send((same, north.parcels.into_inner().unwrap())).unwrap();
        let [north, south] = [1, 2].map(|id| new_depot(id, &["lamp"; 50]));
        std::thread::scope(|s| {
            s.spawn(|| (0..20000).for_each(|_| { ship(&north, &south, "lamp"); }));
            s.spawn(|| (0..20000).for_each(|_| { ship(&south, &north, "lamp"); }));
        });
        let total = north.parcels.into_inner().unwrap().len() + south.parcels.into_inner().unwrap().len();
        tx.send((total == 100, Vec::new())).unwrap();
    });
    let same = rx.recv_timeout(Duration::from_secs(2)).expect("It gets stuck if both depots are the same");
    assert_eq!(same, (false, vec![String::from("lamp"), String::from("desk")]));
    let trucks = rx.recv_timeout(Duration::from_secs(5)).expect("It gets stuck with two trucks");
    assert!(trucks.0, "Some parcels were lost");`,
        },
        {
          label: "Keeps both locks while it moves a parcel",
          code: `use std::time::{Duration, Instant};
    for (from, to) in [(1, 2), (2, 1)] {
        let (from, to) = (new_depot(from, &["lamp"]), new_depot(to, &[]));
        std::thread::scope(|s| {
            let busy = to.parcels.lock().unwrap();
            let truck = s.spawn(|| ship(&from, &to, "lamp"));
            let start = Instant::now();
            let mut lost = false;
            while start.elapsed() < Duration::from_millis(30) {
                if let Ok(parcels) = from.parcels.try_lock() {
                    lost |= parcels.is_empty();
                }
                std::thread::yield_now();
            }
            drop(busy);
            assert!(truck.join().unwrap());
            assert!(!lost, "For a moment, the parcel was in neither depot");
        });
    }`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-pool-of-workers",
    title: "A pool of workers",
    steps: [
      {
        text: "Starting a thread for every little job is a waste. So you keep a worker that stays, and send it jobs through a channel. This one adds them up.",
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let worker = thread::spawn(move || rx.iter().sum::<i32>());
    for job in 1..=3 {
        tx.send(job).unwrap();
    }
    drop(tx);
    println!("{}", worker.join().unwrap());
}`,
        focus: [6, 7, 8, 10],
        seconds: 11,
      },
      {
        text: "Now we want two workers that share the jobs. But a channel has only one receiver, and the first worker already takes it. This doesn't compile.",
        code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let workers = [1, 2].map(|_| {
        thread::spawn(move || rx.iter().sum::<i32>())
    });
    for job in 1..=3 {
        tx.send(job).unwrap();
    }
    drop(tx);
    let sums = workers.map(|worker| worker.join().unwrap());
    println!("{}", sums[0] + sums[1]);
}`,
        focus: [6, 7],
        seconds: 11,
        fails: true,
      },
      {
        text: "So they share it: an `Arc` for two owners, and a `Mutex` so only one at a time takes a job. We don't know who gets which job, but the total is always 6.",
        code: `use std::sync::{Arc, Mutex, mpsc};
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let rx = Arc::new(Mutex::new(rx));
    let workers = [1, 2].map(|_| {
        let rx = Arc::clone(&rx);
        thread::spawn(move || {
            let mut sum = 0;
            loop {
                let job = rx.lock().unwrap().recv();
                let Ok(number) = job else { return sum };
                sum += number;
            }
        })
    });
    for job in 1..=3 {
        tx.send(job).unwrap();
    }
    drop(tx);
    let sums = workers.map(|worker| worker.join().unwrap());
    println!("{}", sums[0] + sums[1]);
}`,
        focus: [6, 8, 11, 12, 13, 14],
        seconds: 14,
      },
      {
        text: "The first line in the loop matters. The guard has no name, so the lock is free again at the semicolon. The other worker can take a job while this one works.",
        code: `use std::sync::{Arc, Mutex, mpsc};
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let rx = Arc::new(Mutex::new(rx));
    let workers = [1, 2].map(|_| {
        let rx = Arc::clone(&rx);
        thread::spawn(move || {
            let mut sum = 0;
            loop {
                let job = rx.lock().unwrap().recv();
                let Ok(number) = job else { return sum };
                sum += number;
            }
        })
    });
    for job in 1..=3 {
        tx.send(job).unwrap();
    }
    drop(tx);
    let sums = workers.map(|worker| worker.join().unwrap());
    println!("{}", sums[0] + sums[1]);
}`,
        focus: [12],
        seconds: 12,
      },
      {
        text: "`while let` looks shorter. But then the guard lives until the end of the round, so the others wait during the work too. It's correct, but only one works at a time.",
        code: `use std::sync::{Arc, Mutex, mpsc};
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let rx = Arc::new(Mutex::new(rx));
    let workers = [1, 2].map(|_| {
        let rx = Arc::clone(&rx);
        thread::spawn(move || {
            let mut sum = 0;
            while let Ok(number) = rx.lock().unwrap().recv() {
                sum += number;
            }
            sum
        })
    });
    for job in 1..=3 {
        tx.send(job).unwrap();
    }
    drop(tx);
    let sums = workers.map(|worker| worker.join().unwrap());
    println!("{}", sums[0] + sums[1]);
}`,
        focus: [11, 12, 13],
        seconds: 13,
      },
      {
        text: "A job can also be a closure. Every closure has its own type, so to send different ones you put them in a box: `dyn FnOnce` is any closure that you can call once.",
        code: `use std::sync::mpsc;
use std::thread;

type Job = Box<dyn FnOnce() + Send>;

fn main() {
    let (tx, rx) = mpsc::channel::<Job>();
    let worker = thread::spawn(move || {
        for job in rx {
            job();
        }
    });
    tx.send(Box::new(|| println!("Sweep the floor"))).unwrap();
    tx.send(Box::new(|| println!("Water the plants"))).unwrap();
    drop(tx);
    worker.join().unwrap();
}`,
        focus: [4, 7, 9, 10, 13, 14],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-worker-pool",
    title: "A worker pool",
    assignment:
      "The last one, and you need almost everything from this topic. Build a `Pool`: a fixed number of threads that work through a queue of jobs.\n\n- `new` starts `size` workers, and returns right away. `size` is at least 1.\n- `run` puts a job in the queue, and doesn't wait for it. A free worker picks it up.\n- `finish` waits until all jobs are done, also those still in the queue, and all workers have stopped.\n\nOnly the workers run jobs, so never more than `size` at the same time. But while one worker is busy with a long job, the others have to go on.\n\nA job is a closure that runs once, and never panics. Leave the struct as it is. `finish` takes `self`, so you own both fields there, and can do something different with each.",
    starter: `use std::sync::mpsc::{self, Sender};
use std::sync::{Arc, Mutex};
use std::thread::{self, JoinHandle};

type Job = Box<dyn FnOnce() + Send>;

struct Pool {
    queue: Sender<Job>,
    workers: Vec<JoinHandle<()>>,
}

impl Pool {
    fn new(size: usize) -> Pool {
        todo!()
    }

    fn run(&self, job: impl FnOnce() + Send + 'static) {
        todo!()
    }

    fn finish(self) {
        todo!()
    }
}

fn main() {
    let results = Arc::new(Mutex::new(Vec::new()));
    let pool = Pool::new(2);
    for number in 1..=5 {
        let results = Arc::clone(&results);
        pool.run(move || results.lock().unwrap().push(number * number));
    }
    pool.finish();

    let mut results = results.lock().unwrap();
    results.sort();
    println!("{results:?}");
}
`,
    solution: `use std::sync::mpsc::{self, Sender};
use std::sync::{Arc, Mutex};
use std::thread::{self, JoinHandle};

type Job = Box<dyn FnOnce() + Send>;

struct Pool {
    queue: Sender<Job>,
    workers: Vec<JoinHandle<()>>,
}

impl Pool {
    fn new(size: usize) -> Pool {
        let (queue, jobs) = mpsc::channel::<Job>();
        let jobs = Arc::new(Mutex::new(jobs));
        let mut workers = Vec::new();
        for _ in 0..size {
            let jobs = Arc::clone(&jobs);
            workers.push(thread::spawn(move || {
                loop {
                    // The lock is free again after this line.
                    let job = jobs.lock().unwrap().recv();
                    match job {
                        Ok(job) => job(),
                        Err(_) => break,
                    }
                }
            }));
        }
        Pool { queue, workers }
    }

    fn run(&self, job: impl FnOnce() + Send + 'static) {
        self.queue.send(Box::new(job)).unwrap();
    }

    fn finish(self) {
        // Without a sender, the workers stop when the queue is empty.
        drop(self.queue);
        for worker in self.workers {
            worker.join().unwrap();
        }
    }
}

fn main() {
    let results = Arc::new(Mutex::new(Vec::new()));
    let pool = Pool::new(2);
    for number in 1..=5 {
        let results = Arc::clone(&results);
        pool.run(move || results.lock().unwrap().push(number * number));
    }
    pool.finish();

    let mut results = results.lock().unwrap();
    results.sort();
    println!("{results:?}");
}
`,
    checks: {
      tests: [
        {
          label: "Runs every job once, before finish returns",
          code: `use std::sync::atomic::{AtomicU32, Ordering};
    let sum = Arc::new(AtomicU32::new(0));
    let pool = Pool::new(3);
    for number in 1..=100 {
        let sum = Arc::clone(&sum);
        pool.run(move || {
            std::thread::yield_now();
            sum.fetch_add(number, Ordering::SeqCst);
        });
    }
    pool.finish();
    assert_eq!(sum.load(Ordering::SeqCst), 5050);`,
        },
        {
          label: "Lets all workers work at the same time",
          code: `use std::sync::atomic::{AtomicU32, Ordering};
    use std::time::{Duration, Instant};
    let started = Arc::new(AtomicU32::new(0));
    let together = Arc::new(AtomicU32::new(0));
    let pool = Pool::new(3);
    for _ in 0..3 {
        let (started, together) = (Arc::clone(&started), Arc::clone(&together));
        pool.run(move || {
            started.fetch_add(1, Ordering::SeqCst);
            let start = Instant::now();
            while start.elapsed() < Duration::from_secs(1) {
                if started.load(Ordering::SeqCst) == 3 {
                    together.fetch_add(1, Ordering::SeqCst);
                    return;
                }
                std::thread::yield_now();
            }
        });
    }
    pool.finish();
    assert_eq!(together.load(Ordering::SeqCst), 3, "The jobs didn't run at the same time");`,
        },
        {
          label: "Uses no more threads than its size",
          code: `use std::collections::HashSet;
    let threads = Arc::new(Mutex::new(HashSet::new()));
    let pool = Pool::new(2);
    for _ in 0..50 {
        let threads = Arc::clone(&threads);
        pool.run(move || {
            threads.lock().unwrap().insert(std::thread::current().id());
        });
    }
    pool.finish();
    let threads = threads.lock().unwrap();
    assert!(threads.len() <= 2, "The jobs ran in {} threads", threads.len());
    assert!(!threads.contains(&std::thread::current().id()), "A job ran outside the workers");`,
        },
        {
          label: "Doesn't wait for a job when you add it",
          code: `use std::time::Duration;
    let (go, wait) = mpsc::channel();
    let (tx, results) = mpsc::channel();
    let pool = Pool::new(1);
    pool.run(move || tx.send(wait.recv_timeout(Duration::from_secs(1)).is_ok()).unwrap());
    pool.run(|| {});
    go.send(()).ok();
    pool.finish();
    assert_eq!(results.recv(), Ok(true), "run only returns when the job is done");`,
        },
        {
          label: "Finishes without any jobs",
          code: `Pool::new(4).finish();
    let pool = Pool::new(4);
    assert_eq!(pool.workers.len(), 4);
    pool.finish();`,
        },
      ],
    },
  },
]
