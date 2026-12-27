import type { Item } from "@/lib/roadmaps/types"

export const basics: Item[] = [
  {
    kind: "lesson",
    slug: "your-first-program",
    title: "Your first program",
    steps: [
      {
        text: "Every Go file starts with the package it belongs to. A program you can run is always the package `main`, and it starts in the function `main`. This one does nothing yet.",
        code: `package main

func main() {
}`,
        focus: [1, 3, 4],
        seconds: 11,
      },
      {
        text: "Printing isn't built into the language. You import the package `fmt`, short for format, and use its function `Println`. Text goes between double quotes.",
        code: `package main

import "fmt"

func main() {
	fmt.Println("Good morning!")
}`,
        focus: [3, 6],
        seconds: 11,
      },
      {
        text: "You can give it several values. It puts a space between them, like `console.log`. You don't need semicolons: a new line is enough.",
        code: `package main

import "fmt"

func main() {
	fmt.Println("Good morning!")
	fmt.Println("Coffee for", 2)
}`,
        focus: [7],
        seconds: 10,
      },
      {
        text: "The capital P matters. In Go, a package only shares names that start with a capital letter. So `fmt.println` doesn't compile.",
        code: `package main

import "fmt"

func main() {
	fmt.println("Good morning!")
	fmt.Println("Coffee for", 2)
}`,
        focus: [6],
        seconds: 10,
        fails: true,
      },
      {
        text: "Go is also strict about what you don't use. This imports `os`, but never needs it, so it doesn't compile. That keeps old imports out of your files.",
        code: `package main

import "fmt"
import "os"

func main() {
	fmt.Println("Good morning!")
	fmt.Println("Coffee for", 2)
}`,
        focus: [4],
        seconds: 11,
        fails: true,
      },
      {
        text: "The opening brace has to be on the same line. Here, Go sees the end of a line and thinks the function has no body. This doesn't compile either.",
        code: `package main

import "fmt"

func main()
{
	fmt.Println("Good morning!")
	fmt.Println("Coffee for", 2)
}`,
        focus: [5, 6],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "repair-the-sign",
    title: "Repair the sign",
    assignment:
      "This program should print what's on the door of a shop:\n\n```\nOpen from 9 to 18\nClosed on Monday\n```\n\nThere are three small mistakes in it. Run it, read what the compiler says, and fix them one by one. You only see some of them at first.",
    starter: `package main

import fmt

func main() {
	fmt.println("Open from 9 to 18")
	fmt.Println('Closed on Monday')
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println("Open from 9 to 18")
	fmt.Println("Closed on Monday")
}
`,
    checks: { output: "Open from 9 to 18\nClosed on Monday" },
  },
  {
    kind: "lesson",
    slug: "variables",
    title: "Variables",
    steps: [
      {
        text: "You make a variable with `var`. The type comes after the name, the other way around from PHP. An `int` is a whole number.",
        code: `package main

import "fmt"

func main() {
	var lives int = 3
	fmt.Println("Lives:", lives)
}`,
        focus: [6],
        seconds: 9,
      },
      {
        text: "Without a value, it gets the zero value of its type. For an `int` that's 0. Go has no `undefined`: a variable always has a value you can use.",
        code: `package main

import "fmt"

func main() {
	var lives int
	fmt.Println("Lives:", lives)
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "Mostly you'll see this short form. `:=` makes a new variable, and Go sees from the value that it's an `int`. It only works inside functions.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	fmt.Println("Lives:", lives)
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "To change it, use a plain `=`. You also have `+=`, `-=`, `++` and `--`, but `lives--` has to be a line of its own.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	lives = lives + 2
	lives--
	fmt.Println("Lives:", lives)
}`,
        focus: [7, 8],
        seconds: 10,
      },
      {
        text: "A second `:=` doesn't compile. It means “make a new variable”, and `lives` is already there.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	lives := lives + 2
	fmt.Println("Lives:", lives)
}`,
        focus: [7],
        seconds: 8,
        fails: true,
      },
      {
        text: "The type never changes. `lives` is an `int`, so you can't put a text in it. This doesn't compile.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	lives = "none"
	fmt.Println("Lives:", lives)
}`,
        focus: [7],
        seconds: 8,
        fails: true,
      },
      {
        text: "And a variable that you never use doesn't compile either. It's often a sign that you forgot something.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	bonus := 1
	fmt.Println("Lives:", lives)
}`,
        focus: [7],
        seconds: 8,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "steps-today",
    title: "Steps today",
    assignment:
      "This program counts steps, but it doesn't compile. It should print:\n\n```\nSteps today: 6500\nTo go: 1500\n```\n\nFix what's wrong, and add the line that's missing. Don't remove `goal`, and let the program calculate the 1500: that's the goal minus the steps.",
    starter: `package main

import "fmt"

func main() {
	goal := 8000
	steps := 5200
	steps := steps + 1300
	fmt.Println("Steps today:", steps)
}
`,
    solution: `package main

import "fmt"

func main() {
	goal := 8000
	steps := 5200
	steps = steps + 1300
	fmt.Println("Steps today:", steps)
	fmt.Println("To go:", goal-steps)
}
`,
    checks: { output: "Steps today: 6500\nTo go: 1500" },
  },
  {
    kind: "lesson",
    slug: "numbers",
    title: "Numbers",
    steps: [
      {
        text: "An `int` divided by an `int` is an `int` again. 7 divided by 2 is 3 here, not 3.5. The rest is thrown away.",
        code: `package main

import "fmt"

func main() {
	apples := 7
	fmt.Println(apples / 2)
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "`%` gives you that rest. 7 apples for 2 people: 3 each, and 1 left over.",
        code: `package main

import "fmt"

func main() {
	apples := 7
	fmt.Println(apples/2, "each")
	fmt.Println(apples%2, "left")
}`,
        focus: [7, 8],
        seconds: 8,
      },
      {
        text: "With a decimal point you get another type: `float64`. That's what every number is in JavaScript. Now dividing does give 3.5.",
        code: `package main

import "fmt"

func main() {
	kilos := 7.0
	fmt.Println(kilos/2, "each")
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "There are smaller types too. A `uint8` uses 8 bits and goes from 0 to 255. The `u` stands for unsigned: it can't be negative.",
        code: `package main

import "fmt"

func main() {
	var light uint8 = 250
	fmt.Println(light)
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "If Go already sees that a value doesn't fit, your program doesn't compile. 256 is one too many.",
        code: `package main

import "fmt"

func main() {
	var light uint8 = 256
	fmt.Println(light)
}`,
        focus: [6],
        seconds: 8,
        fails: true,
      },
      {
        text: "But while the program runs, nobody warns you. After 255 it starts again at 0, so 250 + 10 prints 4. This is called overflow.",
        code: `package main

import "fmt"

func main() {
	var light uint8 = 250
	light += 10
	fmt.Println(light)
}`,
        focus: [7, 8],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "pizza-night",
    title: "Pizza night",
    assignment:
      "Every pizza has 8 slices. Everyone gets the same number of slices, and as many as possible. How many are left over?\n\nWith 3 pizzas and 5 people there are 24 slices. Everyone gets 4, so 4 are left.\n\nFunctions come in the next topic, so this one is ready for you to fill in. `pizzas` and `people` are the numbers you get. Replace the 0 after `return` with your calculation: that's the answer it gives back.\n\nThere is always at least one person.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(slicesLeft(3, 5), "slices left")
}

func slicesLeft(pizzas int, people int) int {
	return 0
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(slicesLeft(3, 5), "slices left")
}

func slicesLeft(pizzas int, people int) int {
	return pizzas * 8 % people
}
`,
    checks: {
      tests: [
        {
          label: "Counts what is left over",
          code: `expectEqual(t, slicesLeft(3, 5), 4)
	expectEqual(t, slicesLeft(2, 3), 1)`,
        },
        {
          label: "Leaves nothing if it comes out even",
          code: `expectEqual(t, slicesLeft(1, 4), 0)
	expectEqual(t, slicesLeft(3, 6), 0)`,
        },
        {
          label: "Leaves everything if there isn't enough for all",
          code: `expectEqual(t, slicesLeft(1, 10), 8)
	expectEqual(t, slicesLeft(0, 3), 0)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "no-small-coins",
    title: "No small coins",
    assignment:
      "A shop doesn't use coins of 1 and 2 cents. If you pay cash, the amount is rounded to the nearest 5 cents.\n\n- 1221 and 1222 become 1220.\n- 1223 and 1224 become 1225.\n- 1225 stays 1225.\n\nFill in `roundCash`. Amounts are in whole cents, and never negative. You don't need an `if` or a number with a decimal point: make clever use of the fact that dividing throws the rest away.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(roundCash(1223))
}

func roundCash(cents int) int {
	return cents
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(roundCash(1223))
}

func roundCash(cents int) int {
	return (cents + 2) / 5 * 5
}
`,
    checks: {
      tests: [
        {
          label: "Rounds down",
          code: `expectEqual(t, roundCash(1221), 1220)
	expectEqual(t, roundCash(1222), 1220)`,
        },
        {
          label: "Rounds up",
          code: `expectEqual(t, roundCash(1223), 1225)
	expectEqual(t, roundCash(1229), 1230)`,
        },
        {
          label: "Leaves amounts that are already right",
          code: `expectEqual(t, roundCash(1220), 1220)
	expectEqual(t, roundCash(1225), 1225)`,
        },
        {
          label: "Works with a few cents, or none",
          code: `expectEqual(t, roundCash(0), 0)
	expectEqual(t, roundCash(2), 0)
	expectEqual(t, roundCash(3), 5)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "from-one-type-to-another",
    title: "From one type to another",
    steps: [
      {
        text: "Go never mixes types by itself. `apples` is an `int` and `price` is a `float64`, so you can't multiply them. This doesn't compile.",
        code: `package main

import "fmt"

func main() {
	apples := 3
	price := 0.5
	fmt.Println(apples * price)
}`,
        focus: [8],
        seconds: 10,
        fails: true,
      },
      {
        text: "You turn a value into another type by using the type like a function. Now both sides are a `float64`, and you get 1.5.",
        code: `package main

import "fmt"

func main() {
	apples := 3
	price := 0.5
	fmt.Println(float64(apples) * price)
}`,
        focus: [8],
        seconds: 9,
      },
      {
        text: "A number that you type yourself has no fixed type yet. It becomes what's needed, so `3 * price` is fine without converting anything.",
        code: `package main

import "fmt"

func main() {
	price := 0.5
	fmt.Println(3 * price)
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "Going from `float64` to `int` cuts off everything after the decimal point. So this prints 2, not 3.",
        code: `package main

import "fmt"

func main() {
	price := 2.9
	fmt.Println(int(price))
}`,
        focus: [6, 7],
        seconds: 8,
      },
      {
        text: "For the nearest whole number, use `math.Round` first. It gives a `float64`, so you still need `int`. Several imports go between parentheses, one on each line.",
        code: `package main

import (
	"fmt"
	"math"
)

func main() {
	price := 2.9
	fmt.Println(int(math.Round(price)))
}`,
        focus: [3, 4, 5, 6, 10],
        seconds: 12,
      },
      {
        text: "Watch where you convert. Here, 7 / 2 comes first, with whole numbers. The half is already gone, so this prints 3.",
        code: `package main

import "fmt"

func main() {
	total := 7
	fmt.Println(float64(total / 2))
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "Convert before you divide, and the answer is 3.5.",
        code: `package main

import "fmt"

func main() {
	total := 7
	fmt.Println(float64(total) / 2)
}`,
        focus: [7],
        seconds: 6,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "how-many-percent",
    title: "How many percent",
    assignment:
      "Fill in `percent`. It says how many percent `part` is of `total`, **rounded to the nearest whole number**. Exactly half goes up.\n\n- 1 of 4 is 25.\n- 2 of 3 is 66.67, so that's 67.\n- 1 of 8 is 12.5, so that's 13.\n\n`part` is never negative, and `total` is at least 1. `math.Round` is in the package `math`, which you have to import first. A function can have several lines: put the steps in between above the `return`.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(percent(2, 3), "percent")
}

func percent(part int, total int) int {
	return part / total * 100
}
`,
    solution: `package main

import (
	"fmt"
	"math"
)

func main() {
	fmt.Println(percent(2, 3), "percent")
}

func percent(part int, total int) int {
	exact := float64(part) / float64(total) * 100
	return int(math.Round(exact))
}
`,
    checks: {
      tests: [
        {
          label: "Works without rounding",
          code: `expectEqual(t, percent(1, 4), 25)
	expectEqual(t, percent(30, 40), 75)`,
        },
        {
          label: "Rounds to the nearest whole number",
          code: `expectEqual(t, percent(1, 3), 33)
	expectEqual(t, percent(2, 3), 67)`,
        },
        {
          label: "Rounds up from exactly half",
          code: `expectEqual(t, percent(1, 8), 13)`,
        },
        {
          label: "Works for nothing, everything and more",
          code: `expectEqual(t, percent(0, 9), 0)
	expectEqual(t, percent(9, 9), 100)
	expectEqual(t, percent(3, 2), 150)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "mix-the-colors",
    title: "Mix the colors",
    assignment:
      "On a screen, a color is made of red, green and blue. Each is a `uint8` from 0 to 255. If you mix two colors, you take the average of each part.\n\nFill in `mix` for one part. Leave out what comes after the decimal point.\n\n- `mix(100, 200)` is 150.\n- `mix(5, 8)` is 6.\n\nThe code that's there now looks fine, but run it and see what comes out. Also make sure that `mix(5, 7)` is exactly 6.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(mix(100, 200))
}

func mix(a uint8, b uint8) uint8 {
	return (a + b) / 2
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(mix(100, 200))
}

func mix(a uint8, b uint8) uint8 {
	sum := int(a) + int(b)
	return uint8(sum / 2)
}
`,
    checks: {
      tests: [
        {
          label: "Mixes dark colors",
          code: `expectEqual(t, mix(10, 20), uint8(15))
	expectEqual(t, mix(0, 0), uint8(0))`,
        },
        {
          label: "Mixes light colors",
          code: `expectEqual(t, mix(100, 200), uint8(150))
	expectEqual(t, mix(255, 255), uint8(255))`,
        },
        {
          label: "Loses nothing with two odd numbers",
          code: `expectEqual(t, mix(5, 7), uint8(6))
	expectEqual(t, mix(255, 1), uint8(128))`,
        },
        {
          label: "Leaves out what comes after the decimal point",
          code: `expectEqual(t, mix(5, 8), uint8(6))
	expectEqual(t, mix(255, 0), uint8(127))`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "printing-with-verbs",
    title: "Printing with verbs",
    steps: [
      {
        text: "One `:=` can make two variables at once. `Printf` prints a text with places to fill in, called verbs. `%s` is for a text and `%d` for a whole number. The values come after it, in order.",
        code: `package main

import "fmt"

func main() {
	item, count := "Tea", 3
	fmt.Printf("%s: %d\\n", item, count)
}`,
        focus: [6, 7],
        seconds: 12,
      },
      {
        text: "Unlike `Println`, it doesn't start a new line by itself. That's why there is a `\\n` at the end.",
        code: `package main

import "fmt"

func main() {
	item, count := "Tea", 3
	fmt.Printf("%s: %d\\n", item, count)
}`,
        focus: [7],
        seconds: 8,
      },
      {
        text: "A wrong verb does compile, but you see it in the result: `%!d(string=Tea)`. If you don't care about the type, `%v` works for any value.",
        code: `package main

import "fmt"

func main() {
	item, count := "Tea", 3
	fmt.Printf("%d: %v\\n", item, count)
}`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "`%.2f` is for a `float64`, with two digits after the decimal point. It rounds if it has to. This prints 3.50.",
        code: `package main

import "fmt"

func main() {
	item, price := "Tea", 3.5
	fmt.Printf("%s: %.2f\\n", item, price)
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "A number in front sets the width. `%8.2f` is 8 characters wide, with the value on the right. `%-8s` puts it on the left. So your columns line up.",
        code: `package main

import "fmt"

func main() {
	item, price := "Tea", 3.5
	fmt.Printf("%-8s%8.2f\\n", item, price)
	fmt.Printf("%-8s%8.2f\\n", "Cake", 12.25)
}`,
        focus: [7, 8],
        seconds: 12,
      },
      {
        text: "`%02d` fills up with zeros until there are two digits. This prints 9:05.",
        code: `package main

import "fmt"

func main() {
	hour, minute := 9, 5
	fmt.Printf("%d:%02d\\n", hour, minute)
}`,
        focus: [7],
        seconds: 8,
      },
      {
        text: "`Sprintf` works the same, but doesn't print anything. It gives you the text, which has the type `string`.",
        code: `package main

import "fmt"

func main() {
	hour, minute := 9, 5
	time := fmt.Sprintf("%d:%02d", hour, minute)
	fmt.Println("It is", time)
}`,
        focus: [7, 8],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "track-list",
    title: "Track list",
    assignment:
      "Fill in `trackLine`. It makes one line for the back of an album:\n\n```\n07. Blue Monday     7:29\n12. Intro           0:09\n```\n\n- First the number, with two digits, then a dot and a space.\n- Then the title, 16 characters wide. Titles are never longer than that.\n- Then the length in minutes and seconds. The seconds always have two digits.\n\nYou get the length in seconds, so `7:29` comes in as 449. Return the text without a new line at the end.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(trackLine(7, "Blue Monday", 449))
	fmt.Println(trackLine(12, "Intro", 9))
}

func trackLine(number int, title string, seconds int) string {
	return fmt.Sprintf("%d. %s %d", number, title, seconds)
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(trackLine(7, "Blue Monday", 449))
	fmt.Println(trackLine(12, "Intro", 9))
}

func trackLine(number int, title string, seconds int) string {
	return fmt.Sprintf("%02d. %-16s%d:%02d",
		number, title, seconds/60, seconds%60)
}
`,
    checks: {
      tests: [
        {
          label: "Makes the lines from the example",
          code: `expectEqual(t, trackLine(7, "Blue Monday", 449), "07. Blue Monday     7:29")
	expectEqual(t, trackLine(12, "Intro", 9), "12. Intro           0:09")`,
        },
        {
          label: "Goes to the next minute in time",
          code: `expectEqual(t, trackLine(1, "Hey", 59), "01. Hey             0:59")
	expectEqual(t, trackLine(1, "Hey", 60), "01. Hey             1:00")`,
        },
        {
          label: "Works with a title of 16 characters",
          code: `expectEqual(t, trackLine(3, "Sixteen letters.", 754), "03. Sixteen letters.12:34")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "text-and-booleans",
    title: "Text and booleans",
    steps: [
      {
        text: "A text is a `string`. You put two together with `+`. Single quotes are only for one letter, so a text always gets double quotes.",
        code: `package main

import "fmt"

func main() {
	name := "Zoë"
	fmt.Println("Hi, " + name)
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "With a number, `+` doesn't compile. JavaScript would make it `Table 4`, but Go wants you to say so. Use `Sprintf` for that.",
        code: `package main

import "fmt"

func main() {
	name, table := "Zoë", 4
	fmt.Println("Hi, " + name)
	fmt.Println("Table " + table)
}`,
        focus: [8],
        seconds: 10,
        fails: true,
      },
      {
        text: "`len` gives the length in bytes, the small pieces of 8 bits that memory is made of. An `ë` takes two of them, so this prints 4. More about that in a later topic.",
        code: `package main

import "fmt"

func main() {
	name := "Zoë"
	fmt.Println("Hi, " + name)
	fmt.Println(len(name))
}`,
        focus: [8],
        seconds: 12,
      },
      {
        text: "A comparison gives a `bool`: `true` or `false`. There's only `==`, no `===`, because Go never compares two different types.",
        code: `package main

import "fmt"

func main() {
	name := "Zoë"
	known := name != ""
	fmt.Println(known)
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "`&&` is and, `||` is or, and `!` is not. `&&` goes before `||`, so use parentheses if you want it the other way around.",
        code: `package main

import "fmt"

func main() {
	name, age := "Zoë", 17
	known := name != ""
	fmt.Println(known && age >= 18, !known)
}`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "Both sides have to be a `bool`. An empty text or a 0 doesn't count as false, like it does in JavaScript and PHP. This doesn't compile.",
        code: `package main

import "fmt"

func main() {
	name, age := "Zoë", 17
	fmt.Println(name && age >= 18)
}`,
        focus: [7],
        seconds: 10,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "open-after-midnight",
    title: "Open after midnight",
    assignment:
      "Fill in `isOpen`. It says if a place is open at a certain hour, from 0 to 23.\n\n- A bakery from 7 to 17 is open at 7 and at 16, but not at 17 anymore.\n- A bar from 20 to 3 closes the next day. It's open at 20, at 23 and at 2, but not at 3 or at 12.\n\n`opens` and `closes` are never the same. You don't need an `if`. Make it easier to read by giving parts of the answer a name first, such as `overnight`.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println("Bakery at 12:", isOpen(7, 17, 12))
	fmt.Println("Bar at 1:", isOpen(20, 3, 1))
}

func isOpen(opens int, closes int, hour int) bool {
	return false
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println("Bakery at 12:", isOpen(7, 17, 12))
	fmt.Println("Bar at 1:", isOpen(20, 3, 1))
}

func isOpen(opens int, closes int, hour int) bool {
	overnight := opens > closes
	started := hour >= opens
	ended := hour >= closes
	return started && !ended || overnight && (started || !ended)
}
`,
    checks: {
      tests: [
        {
          label: "Works during the day",
          code: `expect(t, isOpen(7, 17, 7), "isOpen(7, 17, 7) should be true")
	expect(t, isOpen(7, 17, 16), "isOpen(7, 17, 16) should be true")`,
        },
        {
          label: "Is closed before and after the day",
          code: `expect(t, !isOpen(7, 17, 6), "isOpen(7, 17, 6) should be false")
	expect(t, !isOpen(7, 17, 17), "isOpen(7, 17, 17) should be false")`,
        },
        {
          label: "Stays open past midnight",
          code: `expect(t, isOpen(20, 3, 20), "isOpen(20, 3, 20) should be true")
	expect(t, isOpen(20, 3, 23), "isOpen(20, 3, 23) should be true")
	expect(t, isOpen(20, 3, 0), "isOpen(20, 3, 0) should be true")
	expect(t, isOpen(20, 3, 2), "isOpen(20, 3, 2) should be true")`,
        },
        {
          label: "Closes in time after the night",
          code: `expect(t, !isOpen(20, 3, 3), "isOpen(20, 3, 3) should be false")
	expect(t, !isOpen(20, 3, 12), "isOpen(20, 3, 12) should be false")
	expect(t, !isOpen(20, 3, 19), "isOpen(20, 3, 19) should be false")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "constants",
    title: "Constants",
    steps: [
      {
        text: "`const` is for a value that's always the same. It can be outside a function, so your whole package can use it. Go doesn't write them in capitals.",
        code: `package main

import "fmt"

const workdays = 5

func main() {
	fmt.Println(workdays)
}`,
        focus: [5, 8],
        seconds: 10,
      },
      {
        text: "Like a number that you type yourself, it has no fixed type. So it goes together with a `float64` without converting. This prints 37.5.",
        code: `package main

import "fmt"

const workdays = 5

func main() {
	hours := 7.5
	fmt.Println(hours * workdays)
}`,
        focus: [5, 9],
        seconds: 10,
      },
      {
        text: "Constants that belong together go between parentheses. These give the seasons a number, so your code doesn't have to say 2 when it means autumn.",
        code: `package main

import "fmt"

const (
	Spring = 0
	Summer = 1
	Autumn = 2
	Winter = 3
)

func main() {
	fmt.Println(Autumn)
}`,
        focus: [5, 6, 7, 8, 9, 10],
        seconds: 11,
      },
      {
        text: "`iota` does the counting for you. It's 0 on the first line, and one more on every next line. The other lines repeat what the first one says.",
        code: `package main

import "fmt"

const (
	Spring = iota
	Summer
	Autumn
	Winter
)

func main() {
	fmt.Println(Autumn)
}`,
        focus: [6, 7, 8, 9],
        seconds: 11,
      },
      {
        text: "You can also calculate with it. With `iota + 1` they count from 1, so now this prints 3. Go has no `enum`: this is what it uses instead.",
        code: `package main

import "fmt"

const (
	Spring = iota + 1
	Summer
	Autumn
	Winter
)

func main() {
	fmt.Println(Autumn)
}`,
        focus: [6, 7, 8, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "which-day",
    title: "Which day",
    assignment:
      "The days of the week have a number here, from `Monday` (0) to `Sunday` (6). Fill in `dayAfter`. It says which day it is a number of days later.\n\n- Two days after `Saturday` is `Monday`.\n- `days` can be negative too: one day before `Monday` is `Sunday`.\n- It can also be large, such as 100 or -100.\n\nBe careful with `%` and negative numbers. The rest has the same sign as the number you divide, so `-1 % 7` is -1.",
    starter: `package main

import "fmt"

const (
	Monday = iota
	Tuesday
	Wednesday
	Thursday
	Friday
	Saturday
	Sunday
)

func main() {
	fmt.Println(dayAfter(Saturday, 2) == Monday)
	fmt.Println(dayAfter(Monday, -1) == Sunday)
}

func dayAfter(day int, days int) int {
	return day + days
}
`,
    solution: `package main

import "fmt"

const (
	Monday = iota
	Tuesday
	Wednesday
	Thursday
	Friday
	Saturday
	Sunday
)

func main() {
	fmt.Println(dayAfter(Saturday, 2) == Monday)
	fmt.Println(dayAfter(Monday, -1) == Sunday)
}

func dayAfter(day int, days int) int {
	// From -6 to 6, so adding a week makes it positive.
	rest := (day + days) % 7
	return (rest + 7) % 7
}
`,
    checks: {
      tests: [
        {
          label: "Works within a week",
          code: `expectEqual(t, dayAfter(Monday, 3), Thursday)
	expectEqual(t, dayAfter(Friday, 0), Friday)`,
        },
        {
          label: "Goes on after Sunday",
          code: `expectEqual(t, dayAfter(Saturday, 2), Monday)
	expectEqual(t, dayAfter(Monday, 100), Wednesday)`,
        },
        {
          label: "Goes back in time",
          code: `expectEqual(t, dayAfter(Monday, -1), Sunday)
	expectEqual(t, dayAfter(Friday, -4), Monday)`,
        },
        {
          label: "Goes back many weeks",
          code: `expectEqual(t, dayAfter(Monday, -7), Monday)
	expectEqual(t, dayAfter(Monday, -100), Saturday)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "after-the-run",
    title: "After the run",
    assignment:
      "The last one, and you need almost everything from this topic. Fill in `summary`, for an app that tracks your runs. It gets the distance in meters, the time in seconds, and your best pace so far. It gives back this text:\n\n```\nDistance  10.50 km\nTime       0:53:20\nPace      5:05 /km\nRecord        true\n```\n\n- Every line is 18 characters wide: the word on the left, the value on the right.\n- The pace is how long you take for one kilometer. First round it to the nearest whole second, and then split it into minutes and seconds. Here it's 304.76 seconds, so 305, so `5:05`.\n- `best` is a pace too, in whole seconds. It's only a record if the new pace, after rounding, is lower. `%t` prints a `bool`.\n- There's no new line after the last one.\n\nThe distance and the time are always more than 0. Do it in small steps: make every value a text first, and put them in the lines at the end.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(summary(10500, 3200, 310))
}

func summary(meters int, seconds int, best int) string {
	return fmt.Sprintf("%d meters in %d seconds", meters, seconds)
}
`,
    solution: `package main

import (
	"fmt"
	"math"
)

const line = "%-8s%10s"

func main() {
	fmt.Println(summary(10500, 3200, 310))
}

func summary(meters int, seconds int, best int) string {
	km := float64(meters) / 1000
	pace := int(math.Round(float64(seconds) / km))

	distance := fmt.Sprintf("%.2f km", km)
	time := fmt.Sprintf("%d:%02d:%02d",
		seconds/3600, seconds%3600/60, seconds%60)
	perKm := fmt.Sprintf("%d:%02d /km", pace/60, pace%60)
	record := fmt.Sprintf("%t", pace < best)

	return fmt.Sprintf(line, "Distance", distance) + "\\n" +
		fmt.Sprintf(line, "Time", time) + "\\n" +
		fmt.Sprintf(line, "Pace", perKm) + "\\n" +
		fmt.Sprintf(line, "Record", record)
}
`,
    checks: {
      tests: [
        {
          label: "Makes the summary from the example",
          code: `expectEqual(t, strings.Split(summary(10500, 3200, 310), "\\n"), []string{
		"Distance  10.50 km",
		"Time       0:53:20",
		"Pace      5:05 /km",
		"Record        true",
	})`,
        },
        {
          label: "Rounds the pace before splitting it",
          code: `expect(t, strings.Contains(summary(10000, 2996, 400), "\\nPace      5:00 /km\\n"),
		"10000 meters in 2996 seconds is 299.6 seconds per km, so the pace is 5:00")
	expect(t, strings.Contains(summary(3000, 1000, 400), "\\nPace      5:33 /km\\n"),
		"3000 meters in 1000 seconds is 333.33 seconds per km, so the pace is 5:33")`,
        },
        {
          label: "Only calls it a record if it's faster",
          code: `expect(t, strings.HasSuffix(summary(5000, 1500, 300), "\\nRecord       false"),
		"A pace of 300 isn't faster than 300, so the last line is: Record       false")
	expect(t, strings.HasSuffix(summary(5000, 1500, 301), "\\nRecord        true"),
		"A pace of 300 is faster than 301, so the last line is: Record        true")`,
        },
        {
          label: "Keeps long and short runs lined up",
          code: `expectEqual(t, strings.Split(summary(100000, 41405, 200), "\\n"), []string{
		"Distance 100.00 km",
		"Time      11:30:05",
		"Pace      6:54 /km",
		"Record       false",
	})
	expectEqual(t, strings.Split(summary(400, 61, 100), "\\n")[:2], []string{
		"Distance   0.40 km",
		"Time       0:01:01",
	})`,
        },
      ],
    },
  },
]
