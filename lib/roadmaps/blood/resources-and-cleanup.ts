import type { Item } from "@/lib/roadmaps/types"

export const resourcesAndCleanup: Item[] = [
  {
    kind: "lesson",
    slug: "exactly-once",
    title: "Exactly once",
    steps: [
      {
        text: "Some things have to be closed when you're done: a file, a connection, a lock. This door is a normal struct. Nobody closes it, and nobody complains.",
        code: `namespace lab

struct Door { name: str }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { name: "front" }
    let text = "The \${door.name} door is open"
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [3, 6, 7],
        seconds: 9,
      },
      {
        text: "With `linear` in front of it, Blood keeps count. A linear value has to be used up exactly once. Here that never happens, so this doesn't compile.",
        code: `namespace lab

linear struct Door { name: str }

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { name: "front" }
    let text = "The \${door.name} door is open"
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [3, 6],
        seconds: 11,
        fails: true,
      },
      {
        text: "How do you use something up? By taking it apart with a pattern. `close` becomes the owner with `move`, and takes everything out of the door. After that, there is no door anymore.",
        code: `namespace lab

linear struct Door { name: str }

fn close(move door: Door) -> str {
    let Door { name } = move door
    "The $name door is closed"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { name: "front" }
    let text = close(move door)
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [5, 6, 7],
        seconds: 12,
      },
      {
        text: "Looking at it doesn't use it up. You can read `door.name` or lend the door to a function as often as you like, as long as you close it in the end.",
        code: `namespace lab

linear struct Door { name: str }

fn close(move door: Door) -> str {
    let Door { name } = move door
    "The $name door is closed"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { name: "front" }
    let letters = door.name.len()
    let text = close(move door)
    std.sys.Stdio.write_out("$text, $letters letters\\n")?
}`,
        focus: [12],
        seconds: 9,
      },
      {
        text: "Twice is wrong too. The door moved into the first `close`, so there's nothing left for the second. The error suggests `clone`, but a linear value can't be cloned.",
        code: `namespace lab

linear struct Door { name: str }

fn close(move door: Door) -> str {
    let Door { name } = move door
    "The $name door is closed"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { name: "front" }
    let text = close(move door)
    let again = close(move door)
    std.sys.Stdio.write_out("$text, $again\\n")?
}`,
        focus: [12, 13],
        seconds: 11,
        fails: true,
      },
      {
        text: "In JavaScript, you find an open connection when the server runs out of them. Here, forgetting it is a mistake you can't even run.",
        code: `namespace lab

linear struct Door { name: str }

fn close(move door: Door) -> str {
    let Door { name } = move door
    "The $name door is closed"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { name: "front" }
    let text = close(move door)
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [11, 12],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-lost-key",
    title: "The lost key",
    assignment: `A hotel has a board with keys. To clean a room, you take its key, and hang it back when you're done. Room 13 has a ghost, so it's skipped.

\`clean\` doesn't compile. Blood found a way out of the function on which the key is never given back. Fix it, and leave \`take_key\` and \`hang_back\` as they are.

After \`clean\`, the board always has just as many keys as before.`,
    starter: `namespace lab

linear struct Key { room: u64 }

fn take_key(mut board: Vec<u64>, room: u64) -> Key {
    board.retain { other => other != room }
    Key { room }
}

fn hang_back(move key: Key, mut board: Vec<u64>) {
    let Key { room } = move key
    board.push(room)
}

fn clean(mut board: Vec<u64>, room: u64) -> str {
    let key = take_key(mut board, room)
    if key.room == 13 {
        return "skipped"
    }
    hang_back(move key, mut board)
    "cleaned"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let board: Vec<u64> = [12, 13, 14]
    std.sys.Stdio.write_out("12 is \${clean(mut board, 12)}\\n")?
    std.sys.Stdio.write_out("13 is \${clean(mut board, 13)}\\n")?
    std.sys.Stdio.write_out("\${board.len()} keys on the board\\n")?
}
`,
    solution: `namespace lab

linear struct Key { room: u64 }

fn take_key(mut board: Vec<u64>, room: u64) -> Key {
    board.retain { other => other != room }
    Key { room }
}

fn hang_back(move key: Key, mut board: Vec<u64>) {
    let Key { room } = move key
    board.push(room)
}

fn clean(mut board: Vec<u64>, room: u64) -> str {
    let key = take_key(mut board, room)
    if key.room == 13 {
        hang_back(move key, mut board)
        return "skipped"
    }
    hang_back(move key, mut board)
    "cleaned"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let board: Vec<u64> = [12, 13, 14]
    std.sys.Stdio.write_out("12 is \${clean(mut board, 12)}\\n")?
    std.sys.Stdio.write_out("13 is \${clean(mut board, 13)}\\n")?
    std.sys.Stdio.write_out("\${board.len()} keys on the board\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Cleans a normal room",
          code: `let board: Vec<u64> = [12, 13, 14]
    assert clean(mut board, 12) == "cleaned"
    assert board.len() == 3 && board.contains(12)`,
        },
        {
          label: "Skips room 13",
          code: `let board: Vec<u64> = [12, 13, 14]
    assert clean(mut board, 13) == "skipped"`,
        },
        {
          label: "Hangs back the key of room 13",
          code: `let board: Vec<u64> = [12, 13, 14]
    let _ = clean(mut board, 13)
    assert board.len() == 3
    assert board.contains(13)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-coat-check",
    title: "Coat and ticket",
    assignment: `You hand in your coat and get a ticket. With the ticket, you get your coat back, once. So a ticket is linear: you can't use it twice, and you can't lose it.

Fill in both functions:

- \`hand_in\` puts the coat in the map, under the number of the ticket, and returns a ticket with that number.
- \`pick_up\` uses up the ticket, takes the coat out of the map, and returns it.

The number is always free, and there's always a coat for a ticket. \`coats.remove(number)\` takes something out of a map, and gives you an \`Option\`. For the \`.None\` that never happens, return \`"no coat"\`.`,
    starter: `namespace lab

linear struct Ticket { number: u64 }

fn hand_in(coat: str, number: u64, mut coats: Map<u64, str>) -> Ticket {
    Ticket { number: 0 }
}

fn pick_up(move ticket: Ticket, mut coats: Map<u64, str>) -> str {
    let Ticket { number: _ } = move ticket
    "no coat"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coats: Map<u64, str> = Map.new()
    let ada = hand_in("red coat", 1, mut coats)
    let tim = hand_in("blue coat", 2, mut coats)
    let first = pick_up(move tim, mut coats)
    let second = pick_up(move ada, mut coats)
    std.sys.Stdio.write_out("Tim: $first, Ada: $second\\n")?
    std.sys.Stdio.write_out("\${coats.len()} coats left\\n")?
}
`,
    solution: `namespace lab

linear struct Ticket { number: u64 }

fn hand_in(coat: str, number: u64, mut coats: Map<u64, str>) -> Ticket {
    coats.insert(number, coat.clone())
    Ticket { number }
}

fn pick_up(move ticket: Ticket, mut coats: Map<u64, str>) -> str {
    let Ticket { number } = move ticket
    coats.remove(number) ?? "no coat"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let coats: Map<u64, str> = Map.new()
    let ada = hand_in("red coat", 1, mut coats)
    let tim = hand_in("blue coat", 2, mut coats)
    let first = pick_up(move tim, mut coats)
    let second = pick_up(move ada, mut coats)
    std.sys.Stdio.write_out("Tim: $first, Ada: $second\\n")?
    std.sys.Stdio.write_out("\${coats.len()} coats left\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Puts the number on the ticket",
          code: `let coats: Map<u64, str> = Map.new()
    let ticket = hand_in("red coat", 7, mut coats)
    let number = ticket.number
    let _ = pick_up(move ticket, mut coats)
    assert number == 7`,
        },
        {
          label: "Gives everyone their own coat",
          code: `let coats: Map<u64, str> = Map.new()
    let ada = hand_in("red coat", 1, mut coats)
    let tim = hand_in("blue coat", 2, mut coats)
    let first = pick_up(move tim, mut coats)
    let second = pick_up(move ada, mut coats)
    assert first == "blue coat"
    assert second == "red coat"`,
        },
        {
          label: "Keeps the coat until you pick it up",
          code: `let coats: Map<u64, str> = Map.new()
    let ticket = hand_in("red coat", 3, mut coats)
    let during = coats.len()
    let _ = pick_up(move ticket, mut coats)
    assert during == 1
    assert coats.len() == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "cleaning-up-later",
    title: "Cleaning up later",
    steps: [
      {
        text: "The door closes in the last line. Still, this doesn't compile. If printing `Hello` fails, the `?` leaves the function before you get to `close`. Inside `close`, `?? ()` ignores that.",
        code: `namespace lab

linear struct Door { name: str }

fn close(move door: Door) needs { std.sys.Stdio } {
    let Door { name } = move door
    std.sys.Stdio.write_out("Closed: $name\\n") ?? ()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { name: "front" }
    std.sys.Stdio.write_out("Hello\\n")?
    close(move door)
}`,
        focus: [12, 13],
        seconds: 12,
        fails: true,
      },
      {
        text: "`defer` solves this. You write the cleanup right behind the opening, and it runs when the block ends, however it ends. So first you see `Hello`, and then the door closes.",
        code: `namespace lab

linear struct Door { name: str }

fn close(move door: Door) needs { std.sys.Stdio } {
    let Door { name } = move door
    std.sys.Stdio.write_out("Closed: $name\\n") ?? ()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { name: "front" }
    defer close(move door)
    std.sys.Stdio.write_out("Hello\\n")?
}`,
        focus: [11, 12, 13],
        seconds: 12,
      },
      {
        text: "It looks like the door is gone after the `defer`, but the move only happens at the end. Until then, you can use the door.",
        code: `namespace lab

linear struct Door { name: str }

fn close(move door: Door) needs { std.sys.Stdio } {
    let Door { name } = move door
    std.sys.Stdio.write_out("Closed: $name\\n") ?? ()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let door = Door { name: "front" }
    defer close(move door)
    std.sys.Stdio.write_out("This is the \${door.name} door\\n")?
}`,
        focus: [12, 13],
        seconds: 9,
      },
      {
        text: "With more than one, the last `defer` runs first. That's what you want, because what you opened last often depends on what was already open. So the back door closes first.",
        code: `namespace lab

linear struct Door { name: str }

fn close(move door: Door) needs { std.sys.Stdio } {
    let Door { name } = move door
    std.sys.Stdio.write_out("Closed: $name\\n") ?? ()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let front = Door { name: "front" }
    defer close(move front)
    let back = Door { name: "back" }
    defer close(move back)
    std.sys.Stdio.write_out("Both are open\\n")?
}`,
        focus: [11, 12, 13, 14, 15],
        seconds: 12,
      },
      {
        text: "A `defer` belongs to the block it's in. In a loop, that's one round. JavaScript has `finally` for this, but there the cleanup is far away from what it cleans up.",
        code: `namespace lab

linear struct Door { name: str }

fn close(move door: Door) needs { std.sys.Stdio } {
    let Door { name } = move door
    std.sys.Stdio.write_out("Closed: $name\\n") ?? ()
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    for room in 1..=2 {
        let door = Door { name: "room $room" }
        defer close(move door)
        std.sys.Stdio.write_out("Cleaning room $room\\n")?
    }
}`,
        focus: [12, 13, 14, 15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "break-up-camp",
    title: "Break up camp",
    assignment: `\`camp\` keeps a log of what happens. A good evening looks like this:

\`\`\`
tent up, fire on, dinner, fire out, tent down
\`\`\`

But if it rains, there is no dinner. The function fails with \`Rain\`, right after the fire is on. The fire still has to go out, and the tent still has to come down:

\`\`\`
tent up, fire on, fire out, tent down
\`\`\`

Now, the rain skips the cleanup. Fix that, and write each line of the log only once.`,
    starter: `namespace lab

struct Rain {}

fn camp(mut log: Vec<str>, rain: bool) fails { Rain } {
    log.push("tent up")
    log.push("fire on")
    if rain { fail Rain {} }
    log.push("dinner")
    log.push("fire out")
    log.push("tent down")
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let dry: Vec<str> = []
    let _ = try camp(mut dry, false)
    std.sys.Stdio.write_out("Dry: \${std.text.join(dry, ", ")}\\n")?
    let wet: Vec<str> = []
    let _ = try camp(mut wet, true)
    std.sys.Stdio.write_out("Wet: \${std.text.join(wet, ", ")}\\n")?
}
`,
    solution: `namespace lab

struct Rain {}

fn camp(mut log: Vec<str>, rain: bool) fails { Rain } {
    log.push("tent up")
    defer log.push("tent down")
    log.push("fire on")
    defer log.push("fire out")
    if rain { fail Rain {} }
    log.push("dinner")
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let dry: Vec<str> = []
    let _ = try camp(mut dry, false)
    std.sys.Stdio.write_out("Dry: \${std.text.join(dry, ", ")}\\n")?
    let wet: Vec<str> = []
    let _ = try camp(mut wet, true)
    std.sys.Stdio.write_out("Wet: \${std.text.join(wet, ", ")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Has dinner on a dry evening",
          code: `let log: Vec<str> = []
    camp(mut log, false)?
    assert std.text.join(log, ", ") == "tent up, fire on, dinner, fire out, tent down"`,
        },
        {
          label: "Cleans up if it rains",
          code: `let log: Vec<str> = []
    let _ = try camp(mut log, true)
    assert std.text.join(log, ", ") == "tent up, fire on, fire out, tent down"`,
        },
        {
          label: "Still fails if it rains",
          code: `let log: Vec<str> = []
    assert (try camp(mut log, true)) is .Err(_)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "rent-a-boat",
    title: "Rent a boat",
    assignment: `Someone who rents a boat forgets to bring it back. So you don't give them the boat, but let them tell you what they want to do with it.

\`with_boat\` takes a boat with \`rent\`, lends it to \`trip\`, and brings it back. It returns what \`trip\` returns. But if the trip fails, the boat never comes back, so this doesn't compile.

Change \`with_boat\`, so the boat always comes back. If \`trip\` fails, \`with_boat\` still fails with the same.

\`rent\` and \`bring_back\` are ready, and there's always a boat.`,
    starter: `namespace lab

struct Storm { boat: u64 }

linear struct Boat { number: u64 }

fn rent(mut free: Vec<u64>) -> Boat {
    Boat { number: free.pop() ?? 0 }
}

fn bring_back(move boat: Boat, mut free: Vec<u64>) {
    let Boat { number } = move boat
    free.push(number)
}

fn with_boat<T>(mut free: Vec<u64>, trip: Boat -> T fails E) -> T fails E {
    let boat = rent(mut free)
    let result = trip(boat)?
    bring_back(move boat, mut free)
    result
}

fn sail(boat: Boat, wind: u64) -> str fails { Storm } {
    if wind > 9 { fail Storm { boat: boat.number } }
    "boat \${boat.number} sailed"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let free: Vec<u64> = [4, 7]
    let text = with_boat(mut free) { boat => sail(boat, 3)? } ?? "storm"
    std.sys.Stdio.write_out("$text, \${free.len()} boats free\\n")?
    let text = with_boat(mut free) { boat => sail(boat, 11)? } ?? "storm"
    std.sys.Stdio.write_out("$text, \${free.len()} boats free\\n")?
}
`,
    solution: `namespace lab

struct Storm { boat: u64 }

linear struct Boat { number: u64 }

fn rent(mut free: Vec<u64>) -> Boat {
    Boat { number: free.pop() ?? 0 }
}

fn bring_back(move boat: Boat, mut free: Vec<u64>) {
    let Boat { number } = move boat
    free.push(number)
}

fn with_boat<T>(mut free: Vec<u64>, trip: Boat -> T fails E) -> T fails E {
    let boat = rent(mut free)
    defer bring_back(move boat, mut free)
    trip(boat)?
}

fn sail(boat: Boat, wind: u64) -> str fails { Storm } {
    if wind > 9 { fail Storm { boat: boat.number } }
    "boat \${boat.number} sailed"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let free: Vec<u64> = [4, 7]
    let text = with_boat(mut free) { boat => sail(boat, 3)? } ?? "storm"
    std.sys.Stdio.write_out("$text, \${free.len()} boats free\\n")?
    let text = with_boat(mut free) { boat => sail(boat, 11)? } ?? "storm"
    std.sys.Stdio.write_out("$text, \${free.len()} boats free\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Returns what the trip returns",
          code: `let free: Vec<u64> = [4, 7]
    let number = with_boat(mut free) { boat => boat.number * 10 }
    assert number == 70`,
        },
        {
          label: "Brings the boat back",
          code: `let free: Vec<u64> = [4, 7]
    let _ = with_boat(mut free) { boat => boat.number }
    assert free == [4, 7]`,
        },
        {
          label: "Brings the boat back if the trip fails",
          code: `let free: Vec<u64> = [4, 7]
    let result = try with_boat(mut free) { boat => sail(boat, 11)? }
    assert result is .Err(_)
    assert free == [4, 7]`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "only-if-it-goes-wrong",
    title: "Only if it goes wrong",
    steps: [
      {
        text: "This function opens a shop and gives it to whoever calls it. A `defer` that closes the shop would be wrong here. You'd return something that's already closed.",
        code: `namespace lab

struct Dark {}
linear struct Shop { name: str }

fn close(move shop: Shop, mut log: Vec<str>) {
    let Shop { name } = move shop
    log.push("closed $name")
}
fn open(name: str) -> Shop {
    let shop = Shop { name: name.clone() }
    shop
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let log: Vec<str> = []
    let shop = open("bakery")
    close(move shop, mut log)
    std.sys.Stdio.write_out("\${log[0]}\\n")?
}`,
        focus: [10, 11, 12, 13],
        seconds: 11,
      },
      {
        text: "But now something can go wrong halfway. Without power it's dark, so the function fails, and the shop is still open. Blood sees that, and doesn't compile it.",
        code: `namespace lab

struct Dark {}
linear struct Shop { name: str }

fn close(move shop: Shop, mut log: Vec<str>) {
    let Shop { name } = move shop
    log.push("closed $name")
}
fn open(name: str, power: bool) -> Shop fails { Dark } {
    let shop = Shop { name: name.clone() }
    if !power { fail Dark {} }
    shop
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let log: Vec<str> = []
    let result = try open("bakery", false)
    if move result is .Ok(shop) { close(move shop, mut log) }
    std.sys.Stdio.write_out("done\\n")?
}`,
        focus: [12],
        seconds: 11,
        fails: true,
      },
      {
        text: "`errdefer` is a `defer` that only runs if the function fails. Without power, the shop closes again. With power, the caller gets it, and has to close it.",
        code: `namespace lab

struct Dark {}
linear struct Shop { name: str }

fn close(move shop: Shop, mut log: Vec<str>) {
    let Shop { name } = move shop
    log.push("closed $name")
}
fn open(mut log: Vec<str>, power: bool) -> Shop fails { Dark } {
    let shop = Shop { name: "bakery" }
    errdefer close(move shop, mut log)
    if !power { fail Dark {} }
    shop
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let log: Vec<str> = []
    let result = try open(mut log, false)
    if move result is .Ok(shop) { close(move shop, mut log) }
    std.sys.Stdio.write_out("\${log.len()}: \${log[0]}\\n")?
}`,
        focus: [10, 12],
        seconds: 12,
      },
      {
        text: "And with power? Then the `errdefer` does nothing, and `main` closes the shop. In both cases, it's closed exactly once.",
        code: `namespace lab

struct Dark {}
linear struct Shop { name: str }

fn close(move shop: Shop, mut log: Vec<str>) {
    let Shop { name } = move shop
    log.push("closed $name")
}
fn open(mut log: Vec<str>, power: bool) -> Shop fails { Dark } {
    let shop = Shop { name: "bakery" }
    errdefer close(move shop, mut log)
    if !power { fail Dark {} }
    shop
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let log: Vec<str> = []
    let result = try open(mut log, true)
    if move result is .Ok(shop) { close(move shop, mut log) }
    std.sys.Stdio.write_out("\${log.len()}: \${log[0]}\\n")?
}`,
        focus: [19, 20, 21],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "book-the-trip",
    title: "Book the trip",
    assignment: `A trip needs a flight, a room and a car. Fill in \`book\`, which books them in that order with \`reserve\`, and puts them together in a \`Trip\`.

\`reserve\` fails if something is full. Then you don't want the rest either, so cancel everything that you already had. The failure itself goes to the caller.

\`desk\` has the number of free places for each: first flights, then rooms, then cars. The functions \`reserve\`, \`cancel\` and \`cancel_trip\` are ready.`,
    starter: `namespace lab

struct Full { what: u64 }

linear struct Booking { what: u64 }

linear struct Trip { flight: Booking, room: Booking, car: Booking }

fn reserve(mut desk: Vec<u64>, what: u64) -> Booking fails { Full } {
    if desk[what] == 0 { fail Full { what } }
    desk[what] -= 1
    Booking { what }
}

fn cancel(move booking: Booking, mut desk: Vec<u64>) {
    let Booking { what } = move booking
    desk[what] += 1
}

fn cancel_trip(move trip: Trip, mut desk: Vec<u64>) {
    let Trip { flight, room, car } = move trip
    cancel(move flight, mut desk)
    cancel(move room, mut desk)
    cancel(move car, mut desk)
}

fn book(mut desk: Vec<u64>) -> Trip fails { Full } {
    fail Full { what: 0 }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let desk: Vec<u64> = [5, 5, 1]
    for attempt in 1..=2 {
        match try book(mut desk) {
            .Ok(trip) => {
                let left = "\${desk[0]} \${desk[1]} \${desk[2]}"
                cancel_trip(move trip, mut desk)
                desk[2] = 0
                std.sys.Stdio.write_out("Attempt $attempt: booked, left $left\\n")?
            }
            .Err(full) => {
                std.sys.Stdio.write_out("Attempt $attempt: \${full.what} is full\\n")?
            }
        }
    }
    std.sys.Stdio.write_out("Left: \${desk[0]} \${desk[1]} \${desk[2]}\\n")?
}
`,
    solution: `namespace lab

struct Full { what: u64 }

linear struct Booking { what: u64 }

linear struct Trip { flight: Booking, room: Booking, car: Booking }

fn reserve(mut desk: Vec<u64>, what: u64) -> Booking fails { Full } {
    if desk[what] == 0 { fail Full { what } }
    desk[what] -= 1
    Booking { what }
}

fn cancel(move booking: Booking, mut desk: Vec<u64>) {
    let Booking { what } = move booking
    desk[what] += 1
}

fn cancel_trip(move trip: Trip, mut desk: Vec<u64>) {
    let Trip { flight, room, car } = move trip
    cancel(move flight, mut desk)
    cancel(move room, mut desk)
    cancel(move car, mut desk)
}

fn book(mut desk: Vec<u64>) -> Trip fails { Full } {
    let flight = reserve(mut desk, 0)?
    errdefer cancel(move flight, mut desk)
    let room = reserve(mut desk, 1)?
    errdefer cancel(move room, mut desk)
    let car = reserve(mut desk, 2)?
    Trip { flight: move flight, room: move room, car: move car }
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let desk: Vec<u64> = [5, 5, 1]
    for attempt in 1..=2 {
        match try book(mut desk) {
            .Ok(trip) => {
                let left = "\${desk[0]} \${desk[1]} \${desk[2]}"
                cancel_trip(move trip, mut desk)
                desk[2] = 0
                std.sys.Stdio.write_out("Attempt $attempt: booked, left $left\\n")?
            }
            .Err(full) => {
                std.sys.Stdio.write_out("Attempt $attempt: \${full.what} is full\\n")?
            }
        }
    }
    std.sys.Stdio.write_out("Left: \${desk[0]} \${desk[1]} \${desk[2]}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Books all three",
          code: `let desk: Vec<u64> = [3, 2, 1]
    let trip = book(mut desk)?
    let left = desk.clone()
    let order = trip.flight.what * 100 + trip.room.what * 10 + trip.car.what
    cancel_trip(move trip, mut desk)
    assert left == [2, 1, 0]
    assert order == 12`,
        },
        {
          label: "Cancels the flight if there's no room",
          code: `let desk: Vec<u64> = [3, 0, 1]
    if (try book(mut desk)) is .Ok(trip) { cancel_trip(move trip, mut desk) }
    assert desk == [3, 0, 1]`,
        },
        {
          label: "Cancels the flight and the room if there's no car",
          code: `let desk: Vec<u64> = [3, 2, 0]
    if (try book(mut desk)) is .Ok(trip) { cancel_trip(move trip, mut desk) }
    assert desk == [3, 2, 0]`,
        },
        {
          label: "Says what is full",
          code: `let desk: Vec<u64> = [3, 2, 0]
    let what: u64 = match try book(mut desk) {
        .Ok(trip) => {
            cancel_trip(move trip, mut desk)
            9
        }
        .Err(full) => full.what,
    }
    assert what == 2`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "maybe-a-resource",
    title: "Maybe a resource",
    steps: [
      {
        text: "There's one parking spot, and it may be taken. So `park` returns an `Option`. If the spot is free, you get it, and you have to leave it again later.",
        code: `namespace lab

linear struct Spot { floor: u64 }

fn park(free: bool) -> Option<Spot> {
    if free { .Some(Spot { floor: 2 }) } else { .None }
}

fn leave(move spot: Spot) -> u64 {
    let Spot { floor } = move spot
    floor
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Looking for a spot\\n")?
}`,
        focus: [5, 6, 7],
        seconds: 10,
      },
      {
        text: "An `Option` with something linear in it is linear itself. There could be a spot in `maybe`, and you don't leave it. So this doesn't compile.",
        code: `namespace lab

linear struct Spot { floor: u64 }

fn park(free: bool) -> Option<Spot> {
    if free { .Some(Spot { floor: 2 }) } else { .None }
}

fn leave(move spot: Spot) -> u64 {
    let Spot { floor } = move spot
    floor
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let maybe = park(true)
    std.sys.Stdio.write_out("Looking for a spot\\n")?
}`,
        focus: [15],
        seconds: 11,
        fails: true,
      },
      {
        text: "With `match move`, you take it apart. In the first arm you own the spot, and have to leave it. In the second there's nothing, so there's nothing to do either.",
        code: `namespace lab

linear struct Spot { floor: u64 }

fn park(free: bool) -> Option<Spot> {
    if free { .Some(Spot { floor: 2 }) } else { .None }
}

fn leave(move spot: Spot) -> u64 {
    let Spot { floor } = move spot
    floor
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let maybe = park(true)
    let text = match move maybe {
        .Some(spot) => "parked on floor \${leave(move spot)}",
        .None => "full",
    }
    std.sys.Stdio.write_out("$text\\n")?
}`,
        focus: [15, 16, 17, 18, 19],
        seconds: 11,
      },
      {
        text: "If you don't need the full case, `let else` is shorter. After this line, `spot` is yours. If there's none, you're already out of the function.",
        code: `namespace lab

linear struct Spot { floor: u64 }

fn park(free: bool) -> Option<Spot> {
    if free { .Some(Spot { floor: 2 }) } else { .None }
}

fn leave(move spot: Spot) -> u64 {
    let Spot { floor } = move spot
    floor
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let .Some(spot) = park(true) else { return }
    let floor = leave(move spot)
    std.sys.Stdio.write_out("parked on floor $floor\\n")?
}`,
        focus: [15],
        seconds: 11,
      },
      {
        text: "Be careful with a variable and `if`. `if maybe is .Some(spot)` only borrows what's inside, so you can look at the spot, but not leave it. This doesn't compile.",
        code: `namespace lab

linear struct Spot { floor: u64 }

fn park(free: bool) -> Option<Spot> {
    if free { .Some(Spot { floor: 2 }) } else { .None }
}

fn leave(move spot: Spot) -> u64 {
    let Spot { floor } = move spot
    floor
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let floor: u64 = 0
    let maybe = park(true)
    if maybe is .Some(spot) { floor = leave(move spot) }
    std.sys.Stdio.write_out("parked on floor $floor\\n")?
}`,
        focus: [15, 16, 17],
        seconds: 12,
        fails: true,
      },
      {
        text: "Add `move`, and the `if` takes over the spot. If there's none, nothing is left to clean up.",
        code: `namespace lab

linear struct Spot { floor: u64 }

fn park(free: bool) -> Option<Spot> {
    if free { .Some(Spot { floor: 2 }) } else { .None }
}

fn leave(move spot: Spot) -> u64 {
    let Spot { floor } = move spot
    floor
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let floor: u64 = 0
    let maybe = park(true)
    if move maybe is .Some(spot) { floor = leave(move spot) }
    std.sys.Stdio.write_out("parked on floor $floor\\n")?
}`,
        focus: [17],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "two-lockers",
    title: "Two lockers",
    assignment: `Two friends go swimming, and each of them needs a locker. Fill in \`swim_together\`.

- If there are two free lockers, return a text with both numbers, the one you got first in front: \`"lockers 8 and 5"\`.
- If there aren't, return \`"come back later"\`. If you already had one locker, someone else must be able to use it.
- After swimming, all lockers are free again. So \`free\` always has the same numbers as before, in any order.

\`open_locker\` gives you a locker, or \`.None\` if they're all taken.`,
    starter: `namespace lab

linear struct Locker { number: u64 }

fn open_locker(mut free: Vec<u64>) -> Option<Locker> {
    let .Some(number) = free.try_pop() else { return .None }
    .Some(Locker { number })
}

fn give_back(move locker: Locker, mut free: Vec<u64>) {
    let Locker { number } = move locker
    free.push(number)
}

fn swim_together(mut free: Vec<u64>) -> str {
    "come back later"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let free: Vec<u64> = [3, 5, 8]
    std.sys.Stdio.write_out("\${swim_together(mut free)}\\n")?
    let free: Vec<u64> = [3]
    std.sys.Stdio.write_out("\${swim_together(mut free)}\\n")?
}
`,
    solution: `namespace lab

linear struct Locker { number: u64 }

fn open_locker(mut free: Vec<u64>) -> Option<Locker> {
    let .Some(number) = free.try_pop() else { return .None }
    .Some(Locker { number })
}

fn give_back(move locker: Locker, mut free: Vec<u64>) {
    let Locker { number } = move locker
    free.push(number)
}

fn swim_together(mut free: Vec<u64>) -> str {
    let .Some(first) = open_locker(mut free) else {
        return "come back later"
    }
    defer give_back(move first, mut free)
    let .Some(second) = open_locker(mut free) else {
        return "come back later"
    }
    defer give_back(move second, mut free)
    "lockers \${first.number} and \${second.number}"
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let free: Vec<u64> = [3, 5, 8]
    std.sys.Stdio.write_out("\${swim_together(mut free)}\\n")?
    let free: Vec<u64> = [3]
    std.sys.Stdio.write_out("\${swim_together(mut free)}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Gives both a locker",
          code: `let free: Vec<u64> = [3, 5, 8]
    assert swim_together(mut free) == "lockers 8 and 5"`,
        },
        {
          label: "Frees both lockers afterwards",
          code: `let free: Vec<u64> = [3, 5, 8]
    let _ = swim_together(mut free)
    free.sort()
    assert free == [3, 5, 8]`,
        },
        {
          label: "Gives back the first if there's no second",
          code: `let free: Vec<u64> = [3]
    assert swim_together(mut free) == "come back later"
    assert free == [3]`,
        },
        {
          label: "Works if everything is taken",
          code: `let free: Vec<u64> = []
    assert swim_together(mut free) == "come back later"
    assert free.is_empty()`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-list-of-resources",
    title: "A list of resources",
    steps: [
      {
        text: "You can put linear values in a list. Then the list becomes linear too, because it owns them. This one is never emptied, so it doesn't compile.",
        code: `namespace lab

linear struct Loan { book: str }

fn give_back(move loan: Loan) -> str {
    let Loan { book } = move loan
    book
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let loans: Vec<Loan> = []
    loans.push(Loan { book: "Dune" })
    loans.push(Loan { book: "Emma" })
    std.sys.Stdio.write_out("Reading\\n")?
}`,
        focus: [11, 12, 13],
        seconds: 10,
        fails: true,
      },
      {
        text: "A loop with `move` takes the list apart. In every round, you own one loan, and have to use it up. After the loop, the list is gone.",
        code: `namespace lab

linear struct Loan { book: str }

fn give_back(move loan: Loan) -> str {
    let Loan { book } = move loan
    book
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let loans: Vec<Loan> = []
    loans.push(Loan { book: "Dune" })
    loans.push(Loan { book: "Emma" })
    let books: Vec<str> = []
    for loan in move loans {
        books.push(give_back(move loan))
    }
    std.sys.Stdio.write_out("\${std.text.join(books, ", ")}\\n")?
}`,
        focus: [14, 15, 16],
        seconds: 11,
      },
      {
        text: "Every round really means every path. If you skip one with `continue`, that loan is lost. Blood sees it, so this doesn't compile.",
        code: `namespace lab

linear struct Loan { book: str }

fn give_back(move loan: Loan) -> str {
    let Loan { book } = move loan
    book
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let loans: Vec<Loan> = []
    loans.push(Loan { book: "Dune" })
    loans.push(Loan { book: "Emma" })
    let books: Vec<str> = []
    for loan in move loans {
        if loan.book == "Emma" { continue }
        books.push(give_back(move loan))
    }
    std.sys.Stdio.write_out("\${std.text.join(books, ", ")}\\n")?
}`,
        focus: [15, 16, 17],
        seconds: 11,
        fails: true,
      },
      {
        text: "Moving it to another list is fine. That one owns the loan now, so it's the next list that you have to empty.",
        code: `namespace lab

linear struct Loan { book: str }

fn give_back(move loan: Loan) -> str {
    let Loan { book } = move loan
    book
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let loans: Vec<Loan> = []
    loans.push(Loan { book: "Dune" })
    loans.push(Loan { book: "Emma" })
    let later: Vec<Loan> = []
    for loan in move loans { later.push(move loan) }
    let count = later.len()
    for loan in move later { let _ = give_back(move loan) }
    std.sys.Stdio.write_out("$count books, all back\\n")?
}`,
        focus: [14, 15, 16, 17, 18],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-last-bus",
    title: "The last bus",
    assignment: `People wait for the bus, each with a pass. Fill in \`board\`, which gets the queue and the number of free seats.

- The first people in the queue get in, one per seat. Use up their pass with \`check_in\`, which puts their name on the list of \`riders\`.
- Return the passes of everyone who doesn't fit, in the same order. They can still use them tomorrow.

There can be more seats than people.`,
    starter: `namespace lab

linear struct Pass { name: str }

fn check_in(move pass: Pass, mut riders: Vec<str>) {
    let Pass { name } = move pass
    riders.push(name)
}

fn queue_of(names: Vec<str>) -> Vec<Pass> {
    let queue: Vec<Pass> = []
    for name in names { queue.push(Pass { name: name.clone() }) }
    queue
}

fn board(move queue: Vec<Pass>, seats: u64, mut riders: Vec<str>) -> Vec<Pass> {
    queue
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let riders: Vec<str> = []
    let queue = queue_of(["Ada", "Bo", "Cy"])
    let waiting = board(move queue, 2, mut riders)
    let tomorrow: Vec<str> = []
    for pass in move waiting { check_in(move pass, mut tomorrow) }
    std.sys.Stdio.write_out("Today: \${std.text.join(riders, ", ")}\\n")?
    std.sys.Stdio.write_out("Tomorrow: \${std.text.join(tomorrow, ", ")}\\n")?
}
`,
    solution: `namespace lab

linear struct Pass { name: str }

fn check_in(move pass: Pass, mut riders: Vec<str>) {
    let Pass { name } = move pass
    riders.push(name)
}

fn queue_of(names: Vec<str>) -> Vec<Pass> {
    let queue: Vec<Pass> = []
    for name in names { queue.push(Pass { name: name.clone() }) }
    queue
}

fn board(move queue: Vec<Pass>, seats: u64, mut riders: Vec<str>) -> Vec<Pass> {
    let left = seats
    let waiting: Vec<Pass> = []
    for pass in move queue {
        if left > 0 {
            left -= 1
            check_in(move pass, mut riders)
        } else {
            waiting.push(move pass)
        }
    }
    waiting
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let riders: Vec<str> = []
    let queue = queue_of(["Ada", "Bo", "Cy"])
    let waiting = board(move queue, 2, mut riders)
    let tomorrow: Vec<str> = []
    for pass in move waiting { check_in(move pass, mut tomorrow) }
    std.sys.Stdio.write_out("Today: \${std.text.join(riders, ", ")}\\n")?
    std.sys.Stdio.write_out("Tomorrow: \${std.text.join(tomorrow, ", ")}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Lets in the front of the queue",
          code: `let riders: Vec<str> = []
    let waiting = board(queue_of(["Ada", "Bo", "Cy", "Di"]), 2, mut riders)
    let rest: Vec<str> = []
    for pass in move waiting { check_in(move pass, mut rest) }
    assert std.text.join(riders, " ") == "Ada Bo"`,
        },
        {
          label: "Returns the others in the same order",
          code: `let riders: Vec<str> = []
    let waiting = board(queue_of(["Ada", "Bo", "Cy", "Di"]), 1, mut riders)
    let rest: Vec<str> = []
    for pass in move waiting { check_in(move pass, mut rest) }
    assert std.text.join(rest, " ") == "Bo Cy Di"`,
        },
        {
          label: "Works with more seats than people",
          code: `let riders: Vec<str> = []
    let waiting = board(queue_of(["Ada", "Bo"]), 50, mut riders)
    let rest: Vec<str> = []
    for pass in move waiting { check_in(move pass, mut rest) }
    assert std.text.join(riders, " ") == "Ada Bo"
    assert rest.is_empty()`,
        },
        {
          label: "Works with a full bus",
          code: `let riders: Vec<str> = []
    let waiting = board(queue_of(["Ada", "Bo"]), 0, mut riders)
    let rest: Vec<str> = []
    for pass in move waiting { check_in(move pass, mut rest) }
    assert riders.is_empty()
    assert std.text.join(rest, " ") == "Ada Bo"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "all-or-nothing",
    title: "All or nothing",
    assignment: `The last one. A database can do a few changes as one: they all happen, or none of them do. That's called a transaction. You're going to make one.

\`balances\` is a list of bank accounts. Fill in these four functions:

- \`begin\` starts a transaction. It remembers a copy of all balances.
- \`commit\` ends it, and everything stays as it is now.
- \`rollback\` ends it, and puts the old balances back.
- \`atomic\` begins a transaction and lets \`change\` work on the balances. If that works, it commits, and returns what \`change\` returned. If it fails, it rolls back, and fails with the same.

\`Transaction\` is linear, so you can't forget to end one, and you can't end it twice. \`(mut Vec<u64>) -> T\` is a closure that may change what it gets. You call it with \`change(mut balances)\`.`,
    starter: `namespace lab

struct TooPoor { missing: u64 }

linear struct Transaction { before: Vec<u64> }

fn begin(balances: Vec<u64>) -> Transaction {
    Transaction { before: [] }
}

fn commit(move transaction: Transaction) {
    let Transaction { before: _ } = move transaction
}

fn rollback(move transaction: Transaction, mut balances: Vec<u64>) {
    let Transaction { before: _ } = move transaction
}

fn atomic<T>(
    mut balances: Vec<u64>,
    change: (mut Vec<u64>) -> T fails E,
) -> T fails E {
    change(mut balances)?
}

fn take(mut balances: Vec<u64>, account: u64, amount: u64) fails { TooPoor } {
    let balance = balances[account]
    if balance < amount { fail TooPoor { missing: amount - balance } }
    balances[account] = balance - amount
}

/// Everyone in \`from\` pays the same amount to the first account.
fn collect(mut balances: Vec<u64>, from: Vec<u64>, amount: u64) -> u64
    fails { TooPoor } {
    atomic(mut balances) { list =>
        for account in from {
            take(mut list, account, amount)?
            list[0] += amount
        }
        list[0]
    }?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let balances: Vec<u64> = [0, 50, 20]
    let result = try collect(mut balances, [1, 2], 30)
    std.sys.Stdio.write_out("30 each: \${result.is_ok()}, account 1 has \${balances[1]}\\n")?
    let result = try collect(mut balances, [1, 2], 20)
    std.sys.Stdio.write_out("20 each: \${result.is_ok()}, account 1 has \${balances[1]}\\n")?
}
`,
    solution: `namespace lab

struct TooPoor { missing: u64 }

linear struct Transaction { before: Vec<u64> }

fn begin(balances: Vec<u64>) -> Transaction {
    Transaction { before: balances.clone() }
}

fn commit(move transaction: Transaction) {
    let Transaction { before: _ } = move transaction
}

fn rollback(move transaction: Transaction, mut balances: Vec<u64>) {
    let Transaction { before } = move transaction
    balances = move before
}

fn atomic<T>(
    mut balances: Vec<u64>,
    change: (mut Vec<u64>) -> T fails E,
) -> T fails E {
    let transaction = begin(balances)
    errdefer rollback(move transaction, mut balances)
    let result = change(mut balances)?
    commit(move transaction)
    result
}

fn take(mut balances: Vec<u64>, account: u64, amount: u64) fails { TooPoor } {
    let balance = balances[account]
    if balance < amount { fail TooPoor { missing: amount - balance } }
    balances[account] = balance - amount
}

/// Everyone in \`from\` pays the same amount to the first account.
fn collect(mut balances: Vec<u64>, from: Vec<u64>, amount: u64) -> u64
    fails { TooPoor } {
    atomic(mut balances) { list =>
        for account in from {
            take(mut list, account, amount)?
            list[0] += amount
        }
        list[0]
    }?
}

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let balances: Vec<u64> = [0, 50, 20]
    let result = try collect(mut balances, [1, 2], 30)
    std.sys.Stdio.write_out("30 each: \${result.is_ok()}, account 1 has \${balances[1]}\\n")?
    let result = try collect(mut balances, [1, 2], 20)
    std.sys.Stdio.write_out("20 each: \${result.is_ok()}, account 1 has \${balances[1]}\\n")?
}
`,
    checks: {
      tests: [
        {
          label: "Remembers the balances at the start",
          code: `let balances: Vec<u64> = [5, 6]
    let transaction = begin(balances)
    let before = transaction.before.clone()
    commit(move transaction)
    assert before == [5, 6]`,
        },
        {
          label: "Puts them back with a rollback",
          code: `let balances: Vec<u64> = [5, 6]
    let transaction = begin(balances)
    balances[0] = 100
    balances.push(7)
    rollback(move transaction, mut balances)
    assert balances == [5, 6]`,
        },
        {
          label: "Keeps the changes if everything works",
          code: `let balances: Vec<u64> = [0, 50, 20]
    let total = collect(mut balances, [1, 2], 20)?
    assert total == 40
    assert balances == [40, 30, 0]`,
        },
        {
          label: "Changes nothing if something fails",
          code: `let balances: Vec<u64> = [0, 50, 20]
    let missing = try { let _ = collect(mut balances, [1, 2], 30)?; 0u64 } catch { TooPoor { missing } => missing }
    assert missing == 10
    assert balances == [0, 50, 20]`,
        },
      ],
    },
  },
]
