import type { Item } from "@/lib/roadmaps/types"

export const structsAndEnums: Item[] = [
  {
    kind: "lesson",
    slug: "your-own-type",
    title: "Your own type",
    steps: [
      {
        text: "A `struct` is a type of your own. This one says that every book has a title and a number of pages. These are its fields.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
}

struct Book {
    title: str,
    pages: u64,
}`,
        focus: [6, 7, 8, 9],
        seconds: 9,
      },
      {
        text: "You make a value with the name of the type and all its fields. In JavaScript an object has no name, but here it always does.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let book = Book { title: "Dune", pages: 412 }
}

struct Book {
    title: str,
    pages: u64,
}`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "You read a field with a dot. In a text you need `${ }` for that, because `$book` stops at the dot.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let book = Book { title: "Dune", pages: 412 }
    std.sys.Stdio.write_out("\${book.title}: \${book.pages} pages\\n")?
}

struct Book {
    title: str,
    pages: u64,
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "You can change a field, as long as the variable is your own.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let book = Book { title: "Dune", pages: 412 }
    book.pages += 20
    std.sys.Stdio.write_out("\${book.title}: \${book.pages} pages\\n")?
}

struct Book {
    title: str,
    pages: u64,
}`,
        focus: [5],
        seconds: 8,
      },
      {
        text: "You can't forget a field. There is no `undefined` in Blood, so a book without pages doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let book = Book { title: "Dune" }
    std.sys.Stdio.write_out("\${book.title}: \${book.pages} pages\\n")?
}

struct Book {
    title: str,
    pages: u64,
}`,
        focus: [4],
        seconds: 9,
        fails: true,
      },
      {
        text: "You can't make one up either. `author` isn't part of a book, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let book = Book { title: "Dune", pages: 412 }
    std.sys.Stdio.write_out("\${book.title} by \${book.author}\\n")?
}

struct Book {
    title: str,
    pages: u64,
}`,
        focus: [5],
        seconds: 9,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-weather-report",
    title: "The weather report",
    assignment:
      "This program should print:\n\n```\nOslo: -3 degrees\nRain: false\nTomorrow: -5 degrees\n```\n\nThere are three mistakes in it: two in how the report is made, and one in the `struct` itself. Fix them, and leave the lines that print as they are.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let report = Report { city: "Oslo", degree: -3 }
    std.sys.Stdio.write_out("\${report.city}: \${report.degrees} degrees\\n")?
    std.sys.Stdio.write_out("Rain: \${report.rain}\\n")?
    report.degrees -= 2
    std.sys.Stdio.write_out("Tomorrow: \${report.degrees} degrees\\n")?
}

struct Report {
    city: str,
    degrees: u64,
    rain: bool,
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let report = Report { city: "Oslo", degrees: -3, rain: false }
    std.sys.Stdio.write_out("\${report.city}: \${report.degrees} degrees\\n")?
    std.sys.Stdio.write_out("Rain: \${report.rain}\\n")?
    report.degrees -= 2
    std.sys.Stdio.write_out("Tomorrow: \${report.degrees} degrees\\n")?
}

struct Report {
    city: str,
    degrees: i64,
    rain: bool,
}
`,
    checks: { output: "Oslo: -3 degrees\nRain: false\nTomorrow: -5 degrees" },
  },
  {
    kind: "lesson",
    slug: "structs-and-functions",
    title: "Structs and functions",
    steps: [
      {
        text: "A struct is a type like any other, so a function can take one. Its name goes behind the colon.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let trip = Trip { km: 12, minutes: 40 }
    std.sys.Stdio.write_out("\${is_short(trip)}\\n")?
}

struct Trip { km: u64, minutes: u64 }

fn is_short(trip: Trip) -> bool {
    trip.minutes < 60
}`,
        focus: [10],
        seconds: 8,
      },
      {
        text: "It can also make one and give it back. Now one function gives you more than one value.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let trip = plan(12)
    std.sys.Stdio.write_out("\${trip.km} km, \${trip.minutes} min\\n")?
}

struct Trip { km: u64, minutes: u64 }

fn plan(distance: u64) -> Trip {
    Trip { km: distance, minutes: distance * 4 }
}`,
        focus: [4, 10, 11],
        seconds: 9,
      },
      {
        text: "If a variable has the same name as a field, you write it only once. JavaScript has this too.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let trip = plan(12)
    std.sys.Stdio.write_out("\${trip.km} km, \${trip.minutes} min\\n")?
}

struct Trip { km: u64, minutes: u64 }

fn plan(km: u64) -> Trip {
    Trip { km, minutes: km * 4 }
}`,
        focus: [10, 11],
        seconds: 9,
      },
      {
        text: "With a text there is a catch. You may read a parameter, but not keep it. Putting it in a struct is keeping it, so this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let trip = plan("Bergen", 12)
    std.sys.Stdio.write_out("\${trip.km} km to \${trip.goal}\\n")?
}

struct Trip { goal: str, km: u64 }

fn plan(goal: str, km: u64) -> Trip {
    Trip { goal, km }
}`,
        focus: [11],
        seconds: 10,
        fails: true,
      },
      {
        text: "`.clone()` makes a copy of the text, and that one is yours to keep. Numbers and booleans are always copied, so they don't need it.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let trip = plan("Bergen", 12)
    std.sys.Stdio.write_out("\${trip.km} km to \${trip.goal}\\n")?
}

struct Trip { goal: str, km: u64 }

fn plan(goal: str, km: u64) -> Trip {
    Trip { goal: goal.clone(), km }
}`,
        focus: [11],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "playing-time",
    title: "Playing time",
    assignment:
      "You put two songs behind each other, and want to know how long that takes. Write `together`, which adds up two lengths.\n\nThe seconds in the answer always have to be less than 60. So 3:40 and 2:30 together is 6:10, and not 5:70. In the lengths you get, that's already the case.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let first = Length { minutes: 3, seconds: 40 }
    let second = Length { minutes: 2, seconds: 30 }
    let both = together(first, second)
    std.sys.Stdio.write_out("\${both.minutes} min \${both.seconds} sec\\n")?
}

struct Length {
    minutes: u64,
    seconds: u64,
}

fn together(a: Length, b: Length) -> Length {
    Length { minutes: 0, seconds: 0 } // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let first = Length { minutes: 3, seconds: 40 }
    let second = Length { minutes: 2, seconds: 30 }
    let both = together(first, second)
    std.sys.Stdio.write_out("\${both.minutes} min \${both.seconds} sec\\n")?
}

struct Length {
    minutes: u64,
    seconds: u64,
}

fn together(a: Length, b: Length) -> Length {
    let seconds = a.seconds + b.seconds
    Length {
        minutes: a.minutes + b.minutes + seconds / 60,
        seconds: seconds % 60,
    }
}
`,
    checks: {
      tests: [
        {
          label: "Adds up minutes and seconds",
          code: `let both = together(Length { minutes: 3, seconds: 10 }, Length { minutes: 2, seconds: 5 })
    assert "\${both.minutes}:\${both.seconds}" == "5:15"`,
        },
        {
          label: "Turns 60 seconds into a minute",
          code: `let both = together(Length { minutes: 3, seconds: 40 }, Length { minutes: 2, seconds: 30 })
    assert "\${both.minutes}:\${both.seconds}" == "6:10"
    let both = together(Length { minutes: 0, seconds: 59 }, Length { minutes: 0, seconds: 1 })
    assert "\${both.minutes}:\${both.seconds}" == "1:0"`,
        },
        {
          label: "Works if one song is empty",
          code: `let both = together(Length { minutes: 0, seconds: 0 }, Length { minutes: 4, seconds: 33 })
    assert "\${both.minutes}:\${both.seconds}" == "4:33"`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "defaults-and-copies",
    title: "Defaults and copies",
    steps: [
      {
        text: "A field can have a default value. You can leave it out when you make one, and then it gets that value.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let small = Pizza { size: 25 }
    std.sys.Stdio.write_out("\${small.size} cm\\n")?
    std.sys.Stdio.write_out("\${small.slices} slices\\n")?
}

struct Pizza {
    size: u64,
    slices: u64 = 8,
    cheese: bool = true,
}`,
        focus: [4, 11, 12],
        seconds: 9,
      },
      {
        text: "But you can still choose something else.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let small = Pizza { size: 25, slices: 4 }
    std.sys.Stdio.write_out("\${small.size} cm\\n")?
    std.sys.Stdio.write_out("\${small.slices} slices\\n")?
}

struct Pizza {
    size: u64,
    slices: u64 = 8,
    cheese: bool = true,
}`,
        focus: [4],
        seconds: 8,
      },
      {
        text: "With two dots you take all the other fields from a value you already have. It's like `...small` in JavaScript, but here it comes last.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let small = Pizza { size: 25, slices: 4 }
    let large = Pizza { size: 40, ..small }
    std.sys.Stdio.write_out("\${large.size} cm\\n")?
    std.sys.Stdio.write_out("\${large.slices} slices\\n")?
}

struct Pizza {
    size: u64,
    slices: u64 = 8,
    cheese: bool = true,
}`,
        focus: [5],
        seconds: 10,
      },
      {
        text: "This makes a new pizza. The old one stays as it was, so it still has a size of 25.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let small = Pizza { size: 25, slices: 4 }
    let large = Pizza { size: 40, ..small }
    std.sys.Stdio.write_out("\${large.size} cm\\n")?
    std.sys.Stdio.write_out("\${large.slices} slices\\n")?
    std.sys.Stdio.write_out("\${small.size} cm\\n")?
    std.sys.Stdio.write_out("\${small.slices} slices\\n")?
}

struct Pizza {
    size: u64,
    slices: u64 = 8,
    cheese: bool = true,
}`,
        focus: [8, 9],
        seconds: 9,
      },
      {
        text: "That's great in a function. You can't change a parameter, but you can give back a new value in which one thing is different.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let small = Pizza { size: 25, slices: 4 }
    let plain = without_cheese(small)
    std.sys.Stdio.write_out("\${plain.size} cm\\n")?
    std.sys.Stdio.write_out("Cheese: \${plain.cheese}\\n")?
}

struct Pizza {
    size: u64,
    slices: u64 = 8,
    cheese: bool = true,
}

fn without_cheese(pizza: Pizza) -> Pizza {
    Pizza { cheese: false, ..pizza }
}`,
        focus: [5, 16, 17],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "five-more-minutes",
    title: "Five more minutes",
    assignment:
      "Write `snooze`. It gives back an alarm that rings a number of minutes later.\n\n- The hour goes from 0 to 23, and the minute from 0 to 59. After 23:59 comes 0:00.\n- `minutes` can be any number, also more than an hour or a day.\n- `snoozes` counts how often you did this, so it goes up by one.\n- All other fields stay the same. Someone may add new ones later, so don't list them one by one.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let alarm = Alarm { hour: 6, minute: 58 }
    let later = snooze(alarm, 5)
    std.sys.Stdio.write_out("\${later.hour}:\${later.minute}\\n")?
}

struct Alarm {
    hour: u64,
    minute: u64,
    volume: u64 = 50,
    weekend: bool = false,
    snoozes: u64 = 0,
}

fn snooze(alarm: Alarm, minutes: u64) -> Alarm {
    Alarm { hour: 0, minute: 0 } // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let alarm = Alarm { hour: 6, minute: 58 }
    let later = snooze(alarm, 5)
    std.sys.Stdio.write_out("\${later.hour}:\${later.minute}\\n")?
}

struct Alarm {
    hour: u64,
    minute: u64,
    volume: u64 = 50,
    weekend: bool = false,
    snoozes: u64 = 0,
}

fn snooze(alarm: Alarm, minutes: u64) -> Alarm {
    // Minutes since midnight are easier to calculate with.
    let total = alarm.hour * 60 + alarm.minute + minutes
    Alarm {
        hour: total / 60 % 24,
        minute: total % 60,
        snoozes: alarm.snoozes + 1,
        ..alarm
    }
}
`,
    checks: {
      tests: [
        {
          label: "Rings later in the same hour",
          code: `let alarm = snooze(Alarm { hour: 7, minute: 10 }, 5)
    assert "\${alarm.hour}:\${alarm.minute}" == "7:15"`,
        },
        {
          label: "Goes to the next hour",
          code: `let alarm = snooze(Alarm { hour: 6, minute: 58 }, 5)
    assert "\${alarm.hour}:\${alarm.minute}" == "7:3"
    let alarm = snooze(Alarm { hour: 6, minute: 50 }, 130)
    assert "\${alarm.hour}:\${alarm.minute}" == "9:0"`,
        },
        {
          label: "Starts again after midnight",
          code: `let alarm = snooze(Alarm { hour: 23, minute: 55 }, 10)
    assert "\${alarm.hour}:\${alarm.minute}" == "0:5"
    let alarm = snooze(Alarm { hour: 12, minute: 30 }, 2880)
    assert "\${alarm.hour}:\${alarm.minute}" == "12:30"`,
        },
        {
          label: "Counts the snoozes",
          code: `let alarm = snooze(snooze(Alarm { hour: 7, minute: 0 }, 5), 5)
    assert alarm.snoozes == 2`,
        },
        {
          label: "Keeps the volume and the weekend",
          code: `let alarm = snooze(Alarm { hour: 7, minute: 0, volume: 80, weekend: true }, 5)
    assert alarm.volume == 80
    assert alarm.weekend == true`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "methods",
    title: "Methods",
    steps: [
      {
        text: "This function is about a room. Its name could be on any type, so you have to remember where it belongs.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room { width: 4, length: 5 }
    std.sys.Stdio.write_out("\${area(room)} square meters\\n")?
}

struct Room { width: u64, length: u64 }

fn area(room: Room) -> u64 {
    room.width * room.length
}`,
        focus: [10],
        seconds: 8,
      },
      {
        text: "Put the type and a dot in front of its name, and it's part of `Room`. There is no `class` around it, and no `this`: the room is just the first parameter.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room { width: 4, length: 5 }
    std.sys.Stdio.write_out("\${Room.area(room)} square meters\\n")?
}

struct Room { width: u64, length: u64 }

fn Room.area(room: Room) -> u64 {
    room.width * room.length
}`,
        focus: [5, 10],
        seconds: 10,
      },
      {
        text: "Because a room comes first, you can also call it on the room itself. This is a method now, like `.len()` on a text.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room { width: 4, length: 5 }
    std.sys.Stdio.write_out("\${room.area()} square meters\\n")?
}

struct Room { width: u64, length: u64 }

fn Room.area(room: Room) -> u64 {
    room.width * room.length
}`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "Other parameters come after it. The room before the dot is the first one, so you only write the second between the parentheses.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room { width: 4, length: 5 }
    std.sys.Stdio.write_out("\${room.fits(3)}\\n")?
}

struct Room { width: u64, length: u64 }

fn Room.fits(room: Room, sofa: u64) -> bool {
    sofa <= room.width || sofa <= room.length
}`,
        focus: [5, 10],
        seconds: 8,
      },
      {
        text: "A function that makes a new room has no room to start with. You call it on the type. The usual name for this is `new`, but it's nothing special.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room.new(4)
    std.sys.Stdio.write_out("\${room.width} by \${room.length}\\n")?
}

struct Room { width: u64, length: u64 }

fn Room.new(size: u64) -> Room {
    Room { width: size, length: size }
}`,
        focus: [4, 10, 11],
        seconds: 10,
      },
      {
        text: "If a method gives back a room, you can call the next one right behind it. The room gets wider twice, so this prints 6 by 4.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let room = Room.new(4).wider().wider()
    std.sys.Stdio.write_out("\${room.width} by \${room.length}\\n")?
}

struct Room { width: u64, length: u64 }

fn Room.new(size: u64) -> Room {
    Room { width: size, length: size }
}

fn Room.wider(room: Room) -> Room {
    Room { width: room.width + 1, ..room }
}`,
        focus: [4, 14, 15],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "fill-the-tank",
    title: "Fill the tank",
    assignment:
      "A car has a fuel tank. Write these functions for it:\n\n- `Tank.new(size)` makes an empty tank.\n- `tank.fill(liters)` gives back a tank with more in it. It never holds more than its size. What doesn't fit is lost.\n- `tank.drive(km)` gives back a tank with less in it. Every 20 kilometers takes 1 liter, and you pay for a part of 20 as a whole one, so 21 kilometers takes 2. If there isn't enough, the tank ends up empty.\n- `tank.percent()` says how full it is, from 0 to 100, rounded down. The size is never 0.\n\nThe first lines are there already. Remember what happens to a `u64` that goes below 0.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let tank = Tank.new(50).fill(30).drive(100)
    std.sys.Stdio.write_out("\${tank.liters} liters, \${tank.percent()}%\\n")?
}

struct Tank {
    size: u64,
    liters: u64,
}

fn Tank.new(size: u64) -> Tank {
    Tank { size: 1, liters: 0 } // Replace this.
}

fn Tank.fill(tank: Tank, liters: u64) -> Tank {
    Tank { size: 1, liters: 0 } // Replace this.
}

fn Tank.drive(tank: Tank, km: u64) -> Tank {
    Tank { size: 1, liters: 0 } // Replace this.
}

fn Tank.percent(tank: Tank) -> u64 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let tank = Tank.new(50).fill(30).drive(100)
    std.sys.Stdio.write_out("\${tank.liters} liters, \${tank.percent()}%\\n")?
}

struct Tank {
    size: u64,
    liters: u64,
}

fn Tank.new(size: u64) -> Tank {
    Tank { size, liters: 0 }
}

fn Tank.fill(tank: Tank, liters: u64) -> Tank {
    let total = tank.liters + liters
    let liters = if total > tank.size { tank.size } else { total }
    Tank { liters, ..tank }
}

fn Tank.drive(tank: Tank, km: u64) -> Tank {
    let used = (km + 19) / 20
    // Compare first, because a u64 can't go below 0.
    let liters = if used > tank.liters { 0 } else { tank.liters - used }
    Tank { liters, ..tank }
}

fn Tank.percent(tank: Tank) -> u64 {
    tank.liters * 100 / tank.size
}
`,
    checks: {
      tests: [
        {
          label: "Starts empty",
          code: `let tank = Tank.new(50)
    assert "\${tank.liters} of \${tank.size}" == "0 of 50"`,
        },
        {
          label: "Fills up to its size",
          code: `let tank = Tank.new(50).fill(20).fill(15)
    assert "\${tank.liters} of \${tank.size}" == "35 of 50"
    let tank = tank.fill(16)
    assert "\${tank.liters} of \${tank.size}" == "50 of 50"`,
        },
        {
          label: "Uses a liter for every part of 20 kilometers",
          code: `assert Tank.new(50).fill(30).drive(100).liters == 25
    assert Tank.new(50).fill(30).drive(101).liters == 24
    assert Tank.new(50).fill(30).drive(0).liters == 30`,
        },
        {
          label: "Is empty if you drive too far",
          code: `let tank = Tank.new(50).fill(1).drive(500)
    assert "\${tank.liters} of \${tank.size}" == "0 of 50"`,
        },
        {
          label: "Says how full it is",
          code: `assert Tank.new(50).fill(25).percent() == 50
    assert Tank.new(3).fill(2).percent() == 66
    assert Tank.new(3).percent() == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "print-compare-copy",
    title: "Print, compare, copy",
    steps: [
      {
        text: "Blood doesn't know how your own type should look as a text. So you can't print a whole seat, and this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let seat = Seat { row: 4, place: 12 }
    std.sys.Stdio.write_out("$seat\\n")?
}

struct Seat { row: u64, place: u64 }`,
        focus: [5],
        seconds: 10,
        fails: true,
      },
      {
        text: "With `@derive(Show)`, Blood writes that code for you. It prints `Seat { row: 4, place: 12 }`. That's meant for you as a programmer.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let seat = Seat { row: 4, place: 12 }
    std.sys.Stdio.write_out("$seat\\n")?
}

@derive(Show)
struct Seat { row: u64, place: u64 }`,
        focus: [5, 8],
        seconds: 10,
      },
      {
        text: "`Eq` is short for equal. It lets you compare two seats with `==`. They are equal if all their fields are, so unlike in JavaScript, this prints true.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let seat = Seat { row: 4, place: 12 }
    let mine = Seat { row: 4, place: 12 }
    std.sys.Stdio.write_out("\${seat == mine}\\n")?
}

@derive(Eq, Show)
struct Seat { row: u64, place: u64 }`,
        focus: [6, 9],
        seconds: 10,
      },
      {
        text: "Putting a value in a list gives it away. After that you can't use the variable anymore, so you can't put it in twice. This doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let seat = Seat { row: 4, place: 12 }
    let seats: Vec<Seat> = [seat, seat]
    std.sys.Stdio.write_out("$seats\\n")?
}

@derive(Eq, Show)
struct Seat { row: u64, place: u64 }`,
        focus: [5],
        seconds: 11,
        fails: true,
      },
      {
        text: "With `Copy`, Blood makes a copy each time, just like it does for numbers. So now it's no problem.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let seat = Seat { row: 4, place: 12 }
    let seats: Vec<Seat> = [seat, seat]
    std.sys.Stdio.write_out("$seats\\n")?
}

@derive(Copy, Eq, Show)
struct Seat { row: u64, place: u64 }`,
        focus: [5, 9],
        seconds: 9,
      },
      {
        text: "`Copy` is only for small, simple values. A text can be very long, so copying it always has to be visible in your code. With a `str` in it, this doesn't compile.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let seat = Seat { row: 4, name: "Ada" }
    std.sys.Stdio.write_out("$seat\\n")?
}

@derive(Copy, Eq, Show)
struct Seat { row: u64, name: str }`,
        focus: [9],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "footprints",
    title: "Footprints",
    assignment:
      "A robot walks over a floor of tiles, and leaves a list of all the tiles it stood on. Some are in there more than once. Write `different`. It gives back every tile only once, in the order in which the robot got there first.\n\n`Tile` can't do much yet. Give it what you need, so you can print, compare and copy it.\n\n`tiles.contains(tile)` says whether a tile is in a list. It works only if you can compare them.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = Tile { x: 0, y: 0 }
    let b = Tile { x: 1, y: 0 }
    std.sys.Stdio.write_out("\${different([a, b, a])}\\n")?
}

struct Tile {
    x: i64,
    y: i64,
}

fn different(tiles: Vec<Tile>) -> Vec<Tile> {
    [] // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let a = Tile { x: 0, y: 0 }
    let b = Tile { x: 1, y: 0 }
    std.sys.Stdio.write_out("\${different([a, b, a])}\\n")?
}

@derive(Copy, Eq, Show)
struct Tile {
    x: i64,
    y: i64,
}

fn different(tiles: Vec<Tile>) -> Vec<Tile> {
    let found: Vec<Tile> = []
    for tile in tiles {
        if !found.contains(tile) {
            found.push(tile)
        }
    }
    found
}
`,
    checks: {
      tests: [
        {
          label: "Keeps every tile once",
          code: `let a = Tile { x: 0, y: 0 }
    let b = Tile { x: 1, y: 0 }
    assert "\${different([a, b, a, a, b])}" == "\${[a, b].to_vec()}"`,
        },
        {
          label: "Keeps the order",
          code: `let a = Tile { x: 5, y: 0 }
    let b = Tile { x: -1, y: 3 }
    let c = Tile { x: 2, y: 2 }
    assert "\${different([a, b, a, c, b])}" == "\${[a, b, c].to_vec()}"`,
        },
        {
          label: "Looks at both x and y",
          code: `let a = Tile { x: 1, y: 2 }
    let b = Tile { x: 2, y: 1 }
    let c = Tile { x: 1, y: 1 }
    assert different([a, b, c]).len() == 3`,
        },
        {
          label: "Works without tiles",
          code: `assert different([Tile { x: 1, y: 1 }]).len() == 1
    assert different([]).len() == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "one-of-a-few",
    title: "One of a few",
    steps: [
      {
        text: "An `enum` is a type with a fixed list of values. A light is `Red`, `Orange` or `Green`, and never anything else. These are its variants.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let light = Light.Red
}

enum Light { Red, Orange, Green }`,
        focus: [4, 7],
        seconds: 9,
      },
      {
        text: 'In TypeScript you might write `"red" | "green"` for this. An enum is its own type, so you can\'t mix it up with a text, or make a typing mistake.',
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let light = Light.Red
    std.sys.Stdio.write_out("\${light == Light.Green}\\n")?
}

@derive(Copy, Eq, Show)
enum Light { Red, Orange, Green }`,
        focus: [4, 9],
        seconds: 10,
      },
      {
        text: "If Blood knows which enum it has to be, a dot is enough. It compares with a `Light`, so `.Green` can only be `Light.Green`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let light = Light.Red
    std.sys.Stdio.write_out("\${light == .Green}\\n")?
}

@derive(Copy, Eq, Show)
enum Light { Red, Orange, Green }`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "`match` looks which variant it is, and runs the arm with that name. It's a bit like `switch`, but there's no `break`, and it gives you a value.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${advice(.Red)}\\n")?
}

@derive(Copy, Eq, Show)
enum Light { Red, Orange, Green }

fn advice(light: Light) -> str {
    match light {
        .Red => "Stop",
        .Orange => "Slow down",
        .Green => "Go",
    }
}`,
        focus: [11, 12, 13, 14, 15],
        seconds: 11,
      },
      {
        text: "You have to handle every variant. If you forget one, this doesn't compile. So if you ever add a new one, Blood shows you all the places to change.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${advice(.Red)}\\n")?
}

@derive(Copy, Eq, Show)
enum Light { Red, Orange, Green }

fn advice(light: Light) -> str {
    match light {
        .Red => "Stop",
        .Green => "Go",
    }
}`,
        focus: [11, 12, 13, 14],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "rock-paper-scissors",
    title: "Rock, paper, scissors",
    assignment:
      "Write two functions for a well-known game. Rock beats scissors, scissors beat paper, and paper beats rock.\n\n- `Hand.beats(hand, other)` says whether `hand` wins from `other`. The same hand never wins.\n- `score(mine, theirs)` gives 3 points if you win, 1 if you both have the same hand, and 0 if you lose.\n\nUse `match` for the first, and use the first for the second.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${Hand.Rock.beats(.Scissors)}\\n")?
    std.sys.Stdio.write_out("\${score(.Rock, .Rock)}\\n")?
}

@derive(Copy, Eq, Show)
enum Hand { Rock, Paper, Scissors }

fn Hand.beats(hand: Hand, other: Hand) -> bool {
    false // Replace this.
}

fn score(mine: Hand, theirs: Hand) -> u64 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${Hand.Rock.beats(.Scissors)}\\n")?
    std.sys.Stdio.write_out("\${score(.Rock, .Rock)}\\n")?
}

@derive(Copy, Eq, Show)
enum Hand { Rock, Paper, Scissors }

fn Hand.beats(hand: Hand, other: Hand) -> bool {
    match hand {
        .Rock => other == .Scissors,
        .Paper => other == .Rock,
        .Scissors => other == .Paper,
    }
}

fn score(mine: Hand, theirs: Hand) -> u64 {
    if mine.beats(theirs) {
        3
    } else if mine == theirs {
        1
    } else {
        0
    }
}
`,
    checks: {
      tests: [
        {
          label: "Knows who wins",
          code: `assert Hand.Rock.beats(.Scissors) == true
    assert Hand.Scissors.beats(.Paper) == true
    assert Hand.Paper.beats(.Rock) == true`,
        },
        {
          label: "Knows who doesn't",
          code: `assert Hand.Rock.beats(.Scissors) == true
    assert Hand.Scissors.beats(.Rock) == false
    assert Hand.Paper.beats(.Scissors) == false
    assert Hand.Rock.beats(.Paper) == false
    assert Hand.Paper.beats(.Paper) == false`,
        },
        {
          label: "Gives 3 points if you win",
          code: `assert score(.Paper, .Rock) == 3`,
        },
        {
          label: "Gives 1 point for the same hand",
          code: `assert score(.Rock, .Rock) == 1
    assert score(.Scissors, .Scissors) == 1`,
        },
        {
          label: "Gives nothing if you lose",
          code: `assert score(.Paper, .Rock) == 3
    assert score(.Rock, .Paper) == 0`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "variants-with-values",
    title: "Variants with values",
    steps: [
      {
        text: "A variant can carry values. A payment by card has the last four digits. Cash has nothing extra. In TypeScript, you'd need a union of object types for this.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let payment = Payment.Card { digits: 4242 }
}

enum Payment {
    Cash,
    Card { digits: u64 },
}`,
        focus: [4, 9],
        seconds: 10,
      },
      {
        text: "In a `match`, you write down the fields you want, and each becomes a variable in that arm. You can only get to `digits` if it really is a card.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let payment = Payment.Card { digits: 4242 }
    std.sys.Stdio.write_out("\${describe(payment)}\\n")?
}

enum Payment {
    Cash,
    Card { digits: u64 },
}

fn describe(payment: Payment) -> str {
    match payment {
        .Cash => "Paid in cash",
        .Card { digits } => "Paid with card $digits",
    }
}`,
        focus: [16],
        seconds: 10,
      },
      {
        text: "A variant can have more fields, of different types. Each variant has its own.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let payment = Payment.Voucher { code: "XMAS", worth: 10 }
    std.sys.Stdio.write_out("\${describe(payment)}\\n")?
}

enum Payment {
    Cash,
    Card { digits: u64 },
    Voucher { code: str, worth: u64 },
}

fn describe(payment: Payment) -> str {
    match payment {
        .Cash => "Paid in cash",
        .Card { digits } => "Paid with card $digits",
        .Voucher { code, worth } => "$worth off with $code",
    }
}`,
        focus: [11, 18],
        seconds: 9,
      },
      {
        text: "If the meaning is clear, you can leave out the names, and use parentheses. Then you choose a name for the value in the `match`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let payment = Payment.Card(4242)
    std.sys.Stdio.write_out("\${describe(payment)}\\n")?
}

enum Payment {
    Cash,
    Card(u64),
}

fn describe(payment: Payment) -> str {
    match payment {
        .Cash => "Paid in cash",
        .Card(digits) => "Paid with card $digits",
    }
}`,
        focus: [4, 10, 16],
        seconds: 10,
      },
      {
        text: "Do you need more lines in an arm? Then use braces. Just like in a function, the last line is the value.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let payment = Payment.Card(4242)
    std.sys.Stdio.write_out("\${describe(payment)}\\n")?
}

enum Payment {
    Cash,
    Card(u64),
}

fn describe(payment: Payment) -> str {
    match payment {
        .Cash => "Paid in cash",
        .Card(digits) => {
            let last = digits % 10
            "The card ends in $last"
        }
    }
}`,
        focus: [16, 17, 18, 19],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "send-a-parcel",
    title: "Send a parcel",
    assignment:
      "What does it cost to send something? Write `Parcel.price`, which gives the price in cents.\n\n- A letter costs 120, whatever it is.\n- A box costs 500, plus 100 for every whole kilo. So 2,900 grams is 500 + 200.\n- A tube costs 3 for every centimeter, but always at least 400.\n- Express doubles the price of a box, the kilos too. A tube can't go express.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let box = Parcel.Box { grams: 2900, express: true }
    std.sys.Stdio.write_out("\${box.price()} cents\\n")?
}

enum Parcel {
    Letter,
    Box { grams: u64, express: bool },
    Tube { length: u64 },
}

fn Parcel.price(parcel: Parcel) -> u64 {
    0 // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let box = Parcel.Box { grams: 2900, express: true }
    std.sys.Stdio.write_out("\${box.price()} cents\\n")?
}

enum Parcel {
    Letter,
    Box { grams: u64, express: bool },
    Tube { length: u64 },
}

fn Parcel.price(parcel: Parcel) -> u64 {
    match parcel {
        .Letter => 120,
        .Box { grams, express } => {
            let price = 500 + grams / 1000 * 100
            if express { price * 2 } else { price }
        }
        .Tube { length } => {
            let price = length * 3
            if price < 400 { 400 } else { price }
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Knows the price of a letter",
          code: `assert Parcel.Letter.price() == 120`,
        },
        {
          label: "Counts only whole kilos",
          code: `assert Parcel.Box { grams: 2900, express: false }.price() == 700
    assert Parcel.Box { grams: 3000, express: false }.price() == 800
    assert Parcel.Box { grams: 0, express: false }.price() == 500`,
        },
        {
          label: "Doubles the whole price for express",
          code: `assert Parcel.Box { grams: 2900, express: true }.price() == 1400`,
        },
        {
          label: "Costs at least 400 for a tube",
          code: `assert Parcel.Tube { length: 200 }.price() == 600
    assert Parcel.Tube { length: 20 }.price() == 400`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "only-what-can-happen",
    title: "Only what can happen",
    steps: [
      {
        text: "This order says with two booleans where it is. That's four combinations, and one makes no sense: it's on its way, but nobody paid.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let order = Order { paid: false, shipped: true }
    std.sys.Stdio.write_out("$order\\n")?
}

@derive(Show)
struct Order { paid: bool, shipped: bool }`,
        focus: [4, 9],
        seconds: 10,
      },
      {
        text: "With an enum, an order is in exactly one state. The strange one doesn't exist anymore, so no code has to check for it.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let order = Order.Shipped
    std.sys.Stdio.write_out("$order\\n")?
}

@derive(Show)
enum Order { Open, Paid, Shipped }`,
        focus: [4, 9],
        seconds: 10,
      },
      {
        text: "Each state can hold what belongs to it. Only an order that was shipped has a tracking code. With a struct, you'd have an empty code for all the others.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let order = Order.Shipped { code: "NO-7" }
    std.sys.Stdio.write_out("$order\\n")?
}

@derive(Show)
enum Order { Open, Paid, Shipped { code: str } }`,
        focus: [4, 9],
        seconds: 11,
      },
      {
        text: "A function can go from one state to the next. Everything that isn't allowed is easy to see here: an order that's open stays open.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("\${ship(.Paid)}\\n")?
}

@derive(Show)
enum Order { Open, Paid, Shipped { code: str } }

fn ship(order: Order) -> Order {
    match order {
        .Open => .Open,
        .Paid => .Shipped { code: "NO-7" },
        .Shipped { code } => .Shipped { code: code.clone() },
    }
}`,
        focus: [4, 10, 12, 13],
        seconds: 11,
      },
      {
        text: "Blood has no `null`. A value that may be missing is an `Option`, and that's just an enum with two variants: `.Some` with the value in it, or `.None`.",
        code: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let code: Option<str> = .Some("NO-7")
    match code {
        .Some(text) => {
            std.sys.Stdio.write_out("The code is $text\\n")?
        }
        .None => {
            std.sys.Stdio.write_out("No code yet\\n")?
        }
    }
}`,
        focus: [4, 5, 6, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-safe-door",
    title: "A safe door",
    assignment:
      "A safe is open, closed, or locked with a code. Write `press`, which gives back the safe after someone pressed a button.\n\n- `Open` opens a closed safe. A locked one stays locked.\n- `Close` closes an open safe.\n- `Lock` locks a closed safe, with the code that comes with the button. An open safe can't be locked. A locked safe keeps its old code.\n- `Unlock` makes a locked safe closed, but only with the right code.\n- In all other cases, nothing changes.\n\nA `match` inside a `match` is fine here. You can also compare with `==`. If you do that in an `if`, a value with braces needs parentheses around it, like `if safe == (.Locked { code: 5 })`.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let safe = press(.Closed, .Lock { code: 1234 })
    std.sys.Stdio.write_out("$safe\\n")?
    std.sys.Stdio.write_out("\${press(safe, .Unlock { code: 9999 })}\\n")?
}

@derive(Copy, Eq, Show)
enum Safe { Open, Closed, Locked { code: u64 } }

@derive(Copy, Eq, Show)
enum Button {
    Open,
    Close,
    Lock { code: u64 },
    Unlock { code: u64 },
}

fn press(safe: Safe, button: Button) -> Safe {
    safe // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let safe = press(.Closed, .Lock { code: 1234 })
    std.sys.Stdio.write_out("$safe\\n")?
    std.sys.Stdio.write_out("\${press(safe, .Unlock { code: 9999 })}\\n")?
}

@derive(Copy, Eq, Show)
enum Safe { Open, Closed, Locked { code: u64 } }

@derive(Copy, Eq, Show)
enum Button {
    Open,
    Close,
    Lock { code: u64 },
    Unlock { code: u64 },
}

fn press(safe: Safe, button: Button) -> Safe {
    match button {
        .Open => if safe == .Closed { .Open } else { safe },
        .Close => if safe == .Open { .Closed } else { safe },
        .Lock { code } => {
            if safe == .Closed { .Locked { code } } else { safe }
        }
        .Unlock { code } => {
            // Only equal if it's locked, with the same code.
            if safe == (.Locked { code }) { .Closed } else { safe }
        }
    }
}
`,
    checks: {
      tests: [
        {
          label: "Opens and closes",
          code: `assert "\${press(.Closed, .Open)}" == "\${Safe.Open}"
    assert "\${press(.Open, .Close)}" == "\${Safe.Closed}"`,
        },
        {
          label: "Locks a closed safe",
          code: `assert "\${press(.Closed, .Lock { code: 1234 })}" == "\${Safe.Locked { code: 1234 }}"`,
        },
        {
          label: "Unlocks only with the right code",
          code: `assert "\${press(.Locked { code: 1234 }, .Unlock { code: 1234 })}" == "\${Safe.Closed}"
    assert "\${press(.Locked { code: 1234 }, .Unlock { code: 9999 })}" == "\${Safe.Locked { code: 1234 }}"`,
        },
        {
          label: "Keeps a locked safe locked",
          code: `assert "\${press(.Closed, .Open)}" == "\${Safe.Open}"
    assert "\${press(.Locked { code: 5 }, .Open)}" == "\${Safe.Locked { code: 5 }}"
    assert "\${press(.Locked { code: 5 }, .Close)}" == "\${Safe.Locked { code: 5 }}"
    assert "\${press(.Locked { code: 5 }, .Lock { code: 6 })}" == "\${Safe.Locked { code: 5 }}"`,
        },
        {
          label: "Changes nothing in all other cases",
          code: `assert "\${press(.Closed, .Open)}" == "\${Safe.Open}"
    assert "\${press(.Open, .Open)}" == "\${Safe.Open}"
    assert "\${press(.Open, .Lock { code: 5 })}" == "\${Safe.Open}"
    assert "\${press(.Open, .Unlock { code: 5 })}" == "\${Safe.Open}"
    assert "\${press(.Closed, .Close)}" == "\${Safe.Closed}"
    assert "\${press(.Closed, .Unlock { code: 5 })}" == "\${Safe.Closed}"`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-lawn-robot",
    title: "The lawn robot",
    assignment:
      "The last one, and you need almost everything from this topic. A robot mows a square lawn, and follows a list of commands. Write `run`. It gives back the robot as it is after all the commands.\n\n- `x` goes from left to right, and `y` from top to bottom. Both start at 0. So `North` makes `y` smaller, and `East` makes `x` larger.\n- `Left` and `Right` turn the robot a quarter. That costs nothing.\n- `Forward` moves it a number of tiles in the direction it's facing. Every tile costs 1 from the battery.\n- At the edge of the lawn, the robot stops. If `size` is 5, the last tile is 4. The rest of that command does nothing and costs nothing. After it, the robot goes on with the next command.\n- With an empty battery it can still turn, but not move.\n\nSplit it into small functions, for example one to turn, one to move a single tile, and one for a command. Methods of `Direction` and `Robot` are a good place for them.",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let robot = Robot { x: 0, y: 0, facing: .East, battery: 10 }
    let commands: Vec<Command> = [
        .Forward { tiles: 3 },
        .Right,
        .Forward { tiles: 9 },
    ]
    std.sys.Stdio.write_out("\${run(robot, commands, 5)}\\n")?
}

@derive(Copy, Eq, Show)
enum Direction { North, East, South, West }

@derive(Copy, Eq, Show)
enum Command { Left, Right, Forward { tiles: u64 } }

@derive(Copy, Eq, Show)
struct Robot {
    x: u64,
    y: u64,
    facing: Direction,
    battery: u64,
}

fn run(robot: Robot, commands: Vec<Command>, size: u64) -> Robot {
    robot // Replace this.
}
`,
    solution: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let robot = Robot { x: 0, y: 0, facing: .East, battery: 10 }
    let commands: Vec<Command> = [
        .Forward { tiles: 3 },
        .Right,
        .Forward { tiles: 9 },
    ]
    std.sys.Stdio.write_out("\${run(robot, commands, 5)}\\n")?
}

@derive(Copy, Eq, Show)
enum Direction { North, East, South, West }

@derive(Copy, Eq, Show)
enum Command { Left, Right, Forward { tiles: u64 } }

@derive(Copy, Eq, Show)
struct Robot {
    x: u64,
    y: u64,
    facing: Direction,
    battery: u64,
}

fn run(robot: Robot, commands: Vec<Command>, size: u64) -> Robot {
    let robot = robot
    for command in commands {
        robot = robot.follow(command, size)
    }
    robot
}

fn Robot.follow(robot: Robot, command: Command, size: u64) -> Robot {
    match command {
        .Right => Robot { facing: robot.facing.right(), ..robot },
        // Three times right is once left.
        .Left => {
            let facing = robot.facing.right().right().right()
            Robot { facing, ..robot }
        }
        .Forward { tiles } => {
            let robot = robot
            for _ in 0..tiles {
                if robot.battery == 0 || robot.at_edge(size) {
                    break
                }
                robot = robot.step()
            }
            robot
        }
    }
}

fn Direction.right(direction: Direction) -> Direction {
    match direction {
        .North => .East,
        .East => .South,
        .South => .West,
        .West => .North,
    }
}

fn Robot.at_edge(robot: Robot, size: u64) -> bool {
    match robot.facing {
        .North => robot.y == 0,
        .East => robot.x == size - 1,
        .South => robot.y == size - 1,
        .West => robot.x == 0,
    }
}

fn Robot.step(robot: Robot) -> Robot {
    let battery = robot.battery - 1
    match robot.facing {
        .North => Robot { y: robot.y - 1, battery, ..robot },
        .East => Robot { x: robot.x + 1, battery, ..robot },
        .South => Robot { y: robot.y + 1, battery, ..robot },
        .West => Robot { x: robot.x - 1, battery, ..robot },
    }
}
`,
    checks: {
      tests: [
        {
          label: "Turns both ways, for free",
          code: `let robot = Robot { x: 1, y: 1, facing: .North, battery: 5 }
    assert "\${run(robot, [.Left], 5)}" == "\${Robot { facing: .West, ..robot }}"
    assert "\${run(robot, [.Right, .Right], 5)}" == "\${Robot { facing: .South, ..robot }}"
    assert "\${run(robot, [.Right, .Right, .Right, .Right], 5)}" == "\${robot}"`,
        },
        {
          label: "Moves in all four directions",
          code: `let robot = Robot { x: 2, y: 2, facing: .North, battery: 9 }
    assert "\${run(robot, [.Forward { tiles: 2 }], 5)}" == "\${Robot { x: 2, y: 0, facing: .North, battery: 7 }}"
    assert "\${run(robot, [.Right, .Forward { tiles: 1 }], 5)}" == "\${Robot { x: 3, y: 2, facing: .East, battery: 8 }}"
    assert "\${run(robot, [.Left, .Forward { tiles: 1 }], 5)}" == "\${Robot { x: 1, y: 2, facing: .West, battery: 8 }}"
    assert "\${run(robot, [.Left, .Left, .Forward { tiles: 1 }], 5)}" == "\${Robot { x: 2, y: 3, facing: .South, battery: 8 }}"`,
        },
        {
          label: "Stops at every edge, without using the battery",
          code: `let robot = Robot { x: 1, y: 1, facing: .North, battery: 9 }
    assert "\${run(robot, [.Forward { tiles: 4 }], 3)}" == "\${Robot { x: 1, y: 0, facing: .North, battery: 8 }}"
    assert "\${run(robot, [.Left, .Forward { tiles: 4 }], 3)}" == "\${Robot { x: 0, y: 1, facing: .West, battery: 8 }}"
    assert "\${run(robot, [.Right, .Forward { tiles: 4 }], 3)}" == "\${Robot { x: 2, y: 1, facing: .East, battery: 8 }}"
    assert "\${run(robot, [.Right, .Right, .Forward { tiles: 4 }], 3)}" == "\${Robot { x: 1, y: 2, facing: .South, battery: 8 }}"`,
        },
        {
          label: "Goes on with the next command after an edge",
          code: `let robot = Robot { x: 0, y: 0, facing: .East, battery: 10 }
    let commands: Vec<Command> = [.Forward { tiles: 9 }, .Right, .Forward { tiles: 2 }]
    assert "\${run(robot, commands, 5)}" == "\${Robot { x: 4, y: 2, facing: .South, battery: 4 }}"`,
        },
        {
          label: "Can only turn with an empty battery",
          code: `let robot = Robot { x: 0, y: 0, facing: .East, battery: 2 }
    let commands: Vec<Command> = [.Forward { tiles: 3 }, .Right, .Forward { tiles: 1 }]
    assert "\${run(robot, commands, 5)}" == "\${Robot { x: 2, y: 0, facing: .South, battery: 0 }}"`,
        },
        {
          label: "Stays the same without commands",
          code: `let robot = Robot { x: 3, y: 1, facing: .West, battery: 7 }
    assert "\${run(robot, [.Forward { tiles: 1 }], 5)}" == "\${Robot { x: 2, y: 1, facing: .West, battery: 6 }}"
    assert "\${run(robot, [], 5)}" == "\${robot}"`,
        },
      ],
    },
  },
]
