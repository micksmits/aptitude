import type { Item } from "@/lib/roadmaps/types"

export const functionsAndControlFlow: Item[] = [
  {
    kind: "lesson",
    slug: "writing-functions",
    title: "Writing functions",
    steps: [
      {
        text: "You've filled in functions, now you write them. The type of each parameter comes after its name. The type of the result comes after the parentheses.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(add(2, 3))
}

func add(a int, b int) int {
	return a + b
}`,
        focus: [9, 10, 11],
        seconds: 11,
      },
      {
        text: "If parameters next to each other have the same type, you only have to write it once. This means exactly the same.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(add(2, 3))
}

func add(a, b int) int {
	return a + b
}`,
        focus: [9],
        seconds: 9,
      },
      {
        text: "You always have to pass every value. JavaScript would make `b` undefined here, but Go doesn't compile. There are no default values for parameters either.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(add(2))
}

func add(a, b int) int {
	return a + b
}`,
        focus: [6, 9],
        seconds: 11,
        fails: true,
      },
      {
        text: "If you promise a result, you have to return one. This one prints the sum, but doesn't return it, so it doesn't compile.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(add(2, 3))
}

func add(a, b int) int {
	fmt.Println(a + b)
}`,
        focus: [9, 10, 11],
        seconds: 10,
        fails: true,
      },
      {
        text: "A function without a result has nothing between the parentheses and the brace. You don't need `void`.",
        code: `package main

import "fmt"

func main() {
	show(add(2, 3))
}

func add(a, b int) int {
	return a + b
}

func show(total int) {
	fmt.Println("Total:", total)
}`,
        focus: [6, 13, 14, 15],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "buckets-of-paint",
    title: "Buckets of paint",
    assignment:
      "`buckets` says how many buckets of paint you need for a wall. It gets the width and the height in meters, and one bucket is enough for 12 square meters. The last bucket doesn't have to be empty, so a wall of 5 by 5 needs 3.\n\nThe calculation is right, but the function isn't finished, so it doesn't compile. Everything here is a whole number. Fix the function, and leave `main` as it is.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(buckets(5, 5), "buckets")
}

func buckets(width, height) {
	area := width * height
	(area + 11) / 12
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(buckets(5, 5), "buckets")
}

func buckets(width, height int) int {
	area := width * height
	return (area + 11) / 12
}
`,
    checks: {
      tests: [
        {
          label: "Adds a bucket for the last few meters",
          code: `expectEqual(t, buckets(5, 5), 3)
	expectEqual(t, buckets(1, 1), 1)`,
        },
        {
          label: "Adds nothing if it fits exactly",
          code: `expectEqual(t, buckets(4, 3), 1)
	expectEqual(t, buckets(12, 3), 3)`,
        },
        {
          label: "Needs nothing without a wall",
          code: `expectEqual(t, buckets(0, 3), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "if-and-else",
    title: "If and else",
    steps: [
      {
        text: "An `if` has no parentheses around the condition. The braces are always needed, also for one line.",
        code: `package main

import "fmt"

func main() {
	degrees := 31
	if degrees > 25 {
		fmt.Println("Too warm")
	}
}`,
        focus: [7, 8, 9],
        seconds: 9,
      },
      {
        text: "`else` has to be on the same line as the closing brace. On the next line, it doesn't compile, because Go thinks that the `if` has ended there.",
        code: `package main

import "fmt"

func main() {
	degrees := 31
	if degrees > 25 {
		fmt.Println("Too warm")
	} else {
		fmt.Println("Fine")
	}
}`,
        focus: [9],
        seconds: 10,
      },
      {
        text: "The condition has to be a `bool`. In JavaScript every number except 0 counts as true, but here `if degrees` doesn't compile.",
        code: `package main

import "fmt"

func main() {
	degrees := 31
	if degrees {
		fmt.Println("Too warm")
	} else {
		fmt.Println("Fine")
	}
}`,
        focus: [7],
        seconds: 9,
        fails: true,
      },
      {
        text: "Go has no `? :` to choose a value on one line. Give the variable a normal value first, and change it if you have to.",
        code: `package main

import "fmt"

func main() {
	degrees := 31
	advice := "Fine"
	if degrees > 25 {
		advice = "Too warm"
	}
	fmt.Println(advice)
}`,
        focus: [7, 8, 9, 10],
        seconds: 10,
      },
      {
        text: "An `if` can start with a short statement, and then a semicolon. Here it calculates `extra` first, and then checks it. You'll see this a lot in Go.",
        code: `package main

import "fmt"

func main() {
	degrees := 31
	if extra := degrees - 25; extra > 0 {
		fmt.Println(extra, "too warm")
	}
}`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "`extra` only exists inside the `if` and its `else`. That keeps short-lived names out of your way. Here it's used after the `if`, so this doesn't compile.",
        code: `package main

import "fmt"

func main() {
	degrees := 31
	if extra := degrees - 25; extra > 0 {
		fmt.Println(extra, "too warm")
	}
	fmt.Println(extra)
}`,
        focus: [7, 10],
        seconds: 11,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "parking-fee",
    title: "Parking fee",
    assignment:
      "Write `parkingFee`. It gets the number of minutes that a car was parked, and returns the price in whole euros.\n\n- Up to and including 30 minutes, it's free.\n- After that, you pay 2 euros for every hour that has started, counted from the first minute. So 31 minutes is 2 euros, 60 minutes too, and 61 minutes is 4.\n- You never pay more than 15 euros.\n\nMinutes are never negative. `min(a, b)` is built into Go, and gives the lowest of two values.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(parkingFee(20))
	fmt.Println(parkingFee(61))
}

func parkingFee(minutes int) int {
	return 0
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(parkingFee(20))
	fmt.Println(parkingFee(61))
}

func parkingFee(minutes int) int {
	if minutes <= 30 {
		return 0
	}
	hours := (minutes + 59) / 60
	return min(hours*2, 15)
}
`,
    checks: {
      tests: [
        {
          label: "Is free for the first 30 minutes",
          code: `expectEqual(t, parkingFee(0), 0)
	expectEqual(t, parkingFee(30), 0)`,
        },
        {
          label: "Counts every hour that has started",
          code: `expectEqual(t, parkingFee(31), 2)
	expectEqual(t, parkingFee(60), 2)
	expectEqual(t, parkingFee(61), 4)
	expectEqual(t, parkingFee(180), 6)`,
        },
        {
          label: "Never asks more than 15 euros",
          code: `expectEqual(t, parkingFee(420), 14)
	expectEqual(t, parkingFee(421), 15)
	expectEqual(t, parkingFee(1440), 15)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "several-results",
    title: "Several results",
    steps: [
      {
        text: "A Go function can return more than one value. Put the types between parentheses, and separate the values with a comma. You don't need an array or an object.",
        code: `package main

import "fmt"

func main() {
	hours, minutes := split(135)
	fmt.Println(hours, minutes)
}

func split(total int) (int, int) {
	return total / 60, total % 60
}`,
        focus: [6, 10, 11],
        seconds: 12,
      },
      {
        text: "You have to do something with all of them. Here there's one variable for two values, so this doesn't compile.",
        code: `package main

import "fmt"

func main() {
	hours := split(135)
	fmt.Println(hours)
}

func split(total int) (int, int) {
	return total / 60, total % 60
}`,
        focus: [6],
        seconds: 9,
        fails: true,
      },
      {
        text: "If you don't need one, call it `_`. That's not a real variable: it throws the value away.",
        code: `package main

import "fmt"

func main() {
	hours, _ := split(135)
	fmt.Println(hours)
}

func split(total int) (int, int) {
	return total / 60, total % 60
}`,
        focus: [6],
        seconds: 8,
      },
      {
        text: "You can also give the results a name. Then everyone sees which `int` is which.",
        code: `package main

import "fmt"

func main() {
	hours, _ := split(135)
	fmt.Println(hours)
}

func split(total int) (hours, minutes int) {
	return total / 60, total % 60
}`,
        focus: [10],
        seconds: 8,
      },
      {
        text: "Named results are variables that start at their zero value. A `return` without anything behind it returns them as they are. Only do that in short functions.",
        code: `package main

import "fmt"

func main() {
	hours, _ := split(135)
	fmt.Println(hours)
}

func split(total int) (hours, minutes int) {
	hours = total / 60
	minutes = total % 60
	return
}`,
        focus: [11, 12, 13],
        seconds: 12,
      },
      {
        text: "You can also change several variables at once. Go looks at the whole right side first, so this swaps them without a third variable. It prints 15 2.",
        code: `package main

import "fmt"

func main() {
	hours, minutes := split(135)
	hours, minutes = minutes, hours
	fmt.Println(hours, minutes)
}

func split(total int) (hours, minutes int) {
	hours = total / 60
	minutes = total % 60
	return
}`,
        focus: [7, 8],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "three-in-order",
    title: "Three in order",
    assignment:
      "Write `inOrder`. It gets three numbers and returns the same three, from low to high.\n\nSo `inOrder(5, 9, 1)` returns `1, 5, 9`. Numbers can be negative, and they can be the same.\n\nThere are six possible orders, but you don't need six cases. Think about what you can do with two neighbors at a time.",
    starter: `package main

import "fmt"

func main() {
	low, middle, high := inOrder(5, 9, 1)
	fmt.Println(low, middle, high)
}

func inOrder(a, b, c int) (int, int, int) {
	return a, b, c
}
`,
    solution: `package main

import "fmt"

func main() {
	low, middle, high := inOrder(5, 9, 1)
	fmt.Println(low, middle, high)
}

func inOrder(a, b, c int) (int, int, int) {
	if a > b {
		a, b = b, a
	}
	// Now c gets the highest of all three.
	if b > c {
		b, c = c, b
	}
	// The new b can be lower than a.
	if a > b {
		a, b = b, a
	}
	return a, b, c
}
`,
    checks: {
      tests: [
        {
          label: "Leaves numbers that are in order",
          code: `a, b, c := inOrder(1, 2, 3)
	expectEqual(t, []int{a, b, c}, []int{1, 2, 3})`,
        },
        {
          label: "Works for every other order",
          code: `for _, in := range [][]int{{1, 3, 2}, {2, 1, 3}, {2, 3, 1}, {3, 1, 2}, {3, 2, 1}} {
		a, b, c := inOrder(in[0], in[1], in[2])
		if a != 1 || b != 2 || c != 3 {
			t.Fatalf("inOrder(%d, %d, %d) gave %d, %d, %d", in[0], in[1], in[2], a, b, c)
		}
	}`,
        },
        {
          label: "Works if numbers are the same",
          code: `a, b, c := inOrder(4, 1, 4)
	expectEqual(t, []int{a, b, c}, []int{1, 4, 4})
	a, b, c = inOrder(4, 4, 1)
	expectEqual(t, []int{a, b, c}, []int{1, 4, 4})`,
        },
        {
          label: "Works with negative numbers",
          code: `a, b, c := inOrder(0, 5, -5)
	expectEqual(t, []int{a, b, c}, []int{-5, 0, 5})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "one-kind-of-loop",
    title: "One kind of loop",
    steps: [
      {
        text: "Go has only one word for loops: `for`. This form you know from JavaScript and PHP, but without parentheses. It prints 0, 1 and 2.",
        code: `package main

import "fmt"

func main() {
	for i := 0; i < 3; i++ {
		fmt.Println("Round", i)
	}
}`,
        focus: [6, 7, 8],
        seconds: 10,
      },
      {
        text: "If you only want to count, `range 3` is shorter. It does exactly the same: from 0 up to, but not including, 3.",
        code: `package main

import "fmt"

func main() {
	for i := range 3 {
		fmt.Println("Round", i)
	}
}`,
        focus: [6],
        seconds: 9,
      },
      {
        text: "Don't you need the number? Then leave it out. An `i` that you never use wouldn't compile.",
        code: `package main

import "fmt"

func main() {
	for range 3 {
		fmt.Println("Another round")
	}
}`,
        focus: [6],
        seconds: 8,
      },
      {
        text: "With only a condition, `for` is what other languages call `while`. This goes on until `water` is 0.",
        code: `package main

import "fmt"

func main() {
	water := 3
	for water > 0 {
		fmt.Println("Water:", water)
		water--
	}
}`,
        focus: [6, 7, 8, 9, 10],
        seconds: 9,
      },
      {
        text: "Without a condition, it never stops by itself. You get out with `break`, or with `return`.",
        code: `package main

import "fmt"

func main() {
	water := 3
	for {
		if water == 0 {
			break
		}
		fmt.Println("Water:", water)
		water--
	}
}`,
        focus: [7, 8, 9, 10],
        seconds: 9,
      },
      {
        text: "`continue` skips the rest of this round and starts the next one. Here, 2 isn't printed.",
        code: `package main

import "fmt"

func main() {
	for water := range 4 {
		if water == 2 {
			continue
		}
		fmt.Println("Water:", water)
	}
}`,
        focus: [6, 7, 8, 9],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "years-of-saving",
    title: "Years of saving",
    assignment:
      "You put money in the bank and leave it there. Write `yearsUntil`. It says after how many years you have at least `goal` euros.\n\nEvery year, you get `percent` percent interest over everything you have by then. The bank only pays whole euros, and drops the rest. So with 1000 euros and 5 percent:\n\n```\n1000 → 1050 → 1102 → 1157 → 1214\n```\n\nThat's why `yearsUntil(1000, 1200, 5)` is 4.\n\n- If you already have enough, it's 0.\n- If the interest is less than a whole euro, you get nothing, and it stays like that forever. Then return -1.\n\nNone of the numbers is negative.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(yearsUntil(1000, 1200, 5), "years")
}

func yearsUntil(amount, goal, percent int) int {
	return 0
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(yearsUntil(1000, 1200, 5), "years")
}

func yearsUntil(amount, goal, percent int) int {
	years := 0
	for amount < goal {
		interest := amount * percent / 100
		if interest == 0 {
			return -1
		}
		amount += interest
		years++
	}
	return years
}
`,
    checks: {
      tests: [
        {
          label: "Counts the years",
          code: `expectEqual(t, yearsUntil(1000, 1200, 5), 4)
	expectEqual(t, yearsUntil(100, 200, 100), 1)`,
        },
        {
          label: "Drops the cents every year",
          code: `expectEqual(t, yearsUntil(100, 150, 3), 16)
	expectEqual(t, yearsUntil(20, 30, 5), 10)`,
        },
        {
          label: "Needs no years if you have enough",
          code: `expectEqual(t, yearsUntil(500, 500, 5), 0)
	expectEqual(t, yearsUntil(900, 500, 0), 0)`,
        },
        {
          label: "Says -1 if you never get there",
          code: `expectEqual(t, yearsUntil(19, 100, 5), -1)
	expectEqual(t, yearsUntil(1000, 1001, 0), -1)
	expectEqual(t, yearsUntil(0, 10, 50), -1)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "paper-tree",
    title: "Paper tree",
    assignment:
      "Write `tree`. It returns a text with a tree of stars. The top row has one star, and every row below it has two more. Under it is the trunk: one `|`, right below the top. This is `tree(3)`:\n\n```\n  *\n ***\n*****\n  |\n```\n\n- The widest row starts at the left side, without spaces in front of it.\n- There are no spaces at the end of a line, and no new line after the trunk.\n- The height is at least 1.\n\nStart with an empty text, and add to it with `+=`.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(tree(3))
}

func tree(height int) string {
	text := ""
	for range height {
		text += "*\\n"
	}
	return text
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(tree(3))
}

func tree(height int) string {
	text := ""
	for row := range height {
		text += repeat(" ", height-1-row)
		text += repeat("*", 2*row+1)
		text += "\\n"
	}
	return text + repeat(" ", height-1) + "|"
}

func repeat(part string, times int) string {
	text := ""
	for range times {
		text += part
	}
	return text
}
`,
    checks: {
      tests: [
        {
          label: "Makes the tree from the example",
          code: `expectEqual(t, strings.Split(tree(3), "\\n"), []string{"  *", " ***", "*****", "  |"})`,
        },
        {
          label: "Works for a height of 1",
          code: `expectEqual(t, tree(1), "*\\n|")`,
        },
        {
          label: "Works for a tall tree",
          code: `rows := strings.Split(tree(12), "\\n")
	expectEqual(t, len(rows), 13)
	expectEqual(t, rows[0], strings.Repeat(" ", 11)+"*")
	expectEqual(t, rows[11], strings.Repeat("*", 23))
	expectEqual(t, rows[12], strings.Repeat(" ", 11)+"|")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "switch",
    title: "Switch",
    steps: [
      {
        text: "A `switch` compares one value with several cases. You don't need `break`: after a case, it's done. It never falls through to the next one by itself.",
        code: `package main

import "fmt"

func main() {
	day := "sat"
	switch day {
	case "sat":
		fmt.Println("Open until 5")
	case "sun":
		fmt.Println("Closed")
	default:
		fmt.Println("Open until 6")
	}
}`,
        focus: [7, 8, 9, 10, 11],
        seconds: 11,
      },
      {
        text: "`default` runs if nothing else fits. One case can also have several values, with commas in between.",
        code: `package main

import "fmt"

func main() {
	day := "sat"
	switch day {
	case "sat", "sun":
		fmt.Println("Weekend")
	default:
		fmt.Println("Open until 6")
	}
}`,
        focus: [8, 10],
        seconds: 9,
      },
      {
        text: "Leave out the value, and every case is a condition of its own. That's easier to read than a long row of `else if`.",
        code: `package main

import "fmt"

func main() {
	hour := 15
	switch {
	case hour < 12:
		fmt.Println("Morning")
	case hour < 18:
		fmt.Println("Afternoon")
	default:
		fmt.Println("Evening")
	}
}`,
        focus: [7, 8, 10, 12],
        seconds: 10,
      },
      {
        text: "Go tries them from top to bottom, and the first one that's true wins. In this order, 9 would be an afternoon, and `hour < 12` is never reached.",
        code: `package main

import "fmt"

func main() {
	hour := 9
	switch {
	case hour < 18:
		fmt.Println("Afternoon")
	case hour < 12:
		fmt.Println("Morning")
	default:
		fmt.Println("Evening")
	}
}`,
        focus: [8, 10],
        seconds: 11,
      },
      {
        text: "In a function, each case can `return` right away.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(partOfDay(9))
}

func partOfDay(hour int) string {
	switch {
	case hour < 12:
		return "Morning"
	case hour < 18:
		return "Afternoon"
	default:
		return "Evening"
	}
}`,
        focus: [11, 12, 13, 14, 15, 16],
        seconds: 7,
      },
      {
        text: "Without `default` there is a path that returns nothing, so this doesn't compile. A `return` after the `switch` would also solve it.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(partOfDay(9))
}

func partOfDay(hour int) string {
	switch {
	case hour < 12:
		return "Morning"
	case hour < 18:
		return "Afternoon"
	}
}`,
        focus: [10, 15, 16],
        seconds: 10,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "in-first-place",
    title: "In first place",
    assignment:
      "Write `ordinal`. It turns a number into the English word for a place, with its last two letters: `1st`, `2nd`, `3rd`, `4th`.\n\n- It depends on the last digit: 21 is `21st`, 42 is `42nd` and 103 is `103rd`.\n- But numbers that end in 11, 12 or 13 always get `th`: `11th`, `112th`.\n\nThe number is always at least 1.",
    starter: `package main

import "fmt"

func main() {
	for i := range 5 {
		fmt.Println(ordinal(i + 1))
	}
}

func ordinal(number int) string {
	return fmt.Sprintf("%dth", number)
}
`,
    solution: `package main

import "fmt"

func main() {
	for i := range 5 {
		fmt.Println(ordinal(i + 1))
	}
}

func ordinal(number int) string {
	ending := "th"
	last, lastTwo := number%10, number%100
	switch {
	case lastTwo >= 11 && lastTwo <= 13:
		// These keep "th".
	case last == 1:
		ending = "st"
	case last == 2:
		ending = "nd"
	case last == 3:
		ending = "rd"
	}
	return fmt.Sprintf("%d%s", number, ending)
}
`,
    checks: {
      tests: [
        {
          label: "Knows the first three places",
          code: `expectEqual(t, ordinal(1), "1st")
	expectEqual(t, ordinal(2), "2nd")
	expectEqual(t, ordinal(3), "3rd")`,
        },
        {
          label: "Uses th for most numbers",
          code: `expectEqual(t, ordinal(4), "4th")
	expectEqual(t, ordinal(10), "10th")
	expectEqual(t, ordinal(100), "100th")`,
        },
        {
          label: "Looks at the last digit",
          code: `expectEqual(t, ordinal(21), "21st")
	expectEqual(t, ordinal(42), "42nd")
	expectEqual(t, ordinal(103), "103rd")`,
        },
        {
          label: "Knows that 11, 12 and 13 are different",
          code: `expectEqual(t, ordinal(11), "11th")
	expectEqual(t, ordinal(12), "12th")
	expectEqual(t, ordinal(113), "113th")
	expectEqual(t, ordinal(1012), "1012th")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "rock-paper-scissors",
    title: "Rock, paper, scissors",
    assignment:
      'Write `play`, for a game of rock, paper, scissors. It gets what both players chose: `"rock"`, `"paper"` or `"scissors"`. Rock beats scissors, scissors beat paper, and paper beats rock.\n\nIt returns two values:\n\n- Who wins: 1 or 2, or 0 if they chose the same.\n- Whether the round counts. If one of them, or both, chose anything else, return `0, false`.\n\nA result with a `bool` next to it that says if it\'s right is something you\'ll see everywhere in Go. You can write a second function if that helps.',
    starter: `package main

import "fmt"

func main() {
	fmt.Println(play("rock", "scissors"))
	fmt.Println(play("rock", "lizard"))
}

func play(one, two string) (int, bool) {
	return 0, false
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(play("rock", "scissors"))
	fmt.Println(play("rock", "lizard"))
}

func play(one, two string) (int, bool) {
	if !isValid(one) || !isValid(two) {
		return 0, false
	}
	switch {
	case one == two:
		return 0, true
	case one == "rock" && two == "scissors",
		one == "scissors" && two == "paper",
		one == "paper" && two == "rock":
		return 1, true
	default:
		return 2, true
	}
}

func isValid(choice string) bool {
	switch choice {
	case "rock", "paper", "scissors":
		return true
	default:
		return false
	}
}
`,
    checks: {
      tests: [
        {
          label: "Lets player 1 win",
          code: `for _, round := range [][]string{{"rock", "scissors"}, {"scissors", "paper"}, {"paper", "rock"}} {
		winner, ok := play(round[0], round[1])
		if winner != 1 || !ok {
			t.Fatalf("play(%q, %q) gave %d, %t", round[0], round[1], winner, ok)
		}
	}`,
        },
        {
          label: "Lets player 2 win",
          code: `for _, round := range [][]string{{"scissors", "rock"}, {"paper", "scissors"}, {"rock", "paper"}} {
		winner, ok := play(round[0], round[1])
		if winner != 2 || !ok {
			t.Fatalf("play(%q, %q) gave %d, %t", round[0], round[1], winner, ok)
		}
	}`,
        },
        {
          label: "Has no winner if both chose the same",
          code: `for _, choice := range []string{"rock", "paper", "scissors"} {
		winner, ok := play(choice, choice)
		if winner != 0 || !ok {
			t.Fatalf("play(%q, %q) gave %d, %t", choice, choice, winner, ok)
		}
	}`,
        },
        {
          label: "Doesn't count anything else",
          code: `for _, round := range [][]string{{"rock", "lizard"}, {"", "paper"}, {"lizard", "lizard"}, {"Rock", "scissors"}} {
		winner, ok := play(round[0], round[1])
		if winner != 0 || ok {
			t.Fatalf("play(%q, %q) gave %d, %t", round[0], round[1], winner, ok)
		}
	}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "labels",
    title: "Labels",
    steps: [
      {
        text: "Two loops: 2 lifts that each go up 3 floors. At floor 2, `break` stops the loop it's in. The outer loop goes on, so both lifts move.",
        code: `package main

import "fmt"

func main() {
	for lift := range 2 {
		for floor := range 3 {
			if floor == 2 {
				break
			}
			fmt.Println("Lift", lift, "floor", floor)
		}
	}
}`,
        focus: [6, 7, 8, 9, 10],
        seconds: 11,
      },
      {
        text: "To stop both, give the outer loop a name. That's a label: a name with a colon, on the line above the loop. `break building` ends that loop, so lift 1 never moves.",
        code: `package main

import "fmt"

func main() {
building:
	for lift := range 2 {
		for floor := range 3 {
			if floor == 2 {
				break building
			}
			fmt.Println("Lift", lift, "floor", floor)
		}
	}
}`,
        focus: [6, 7, 10],
        seconds: 12,
      },
      {
        text: "`continue building` goes on with the next lift. It also skips what comes after the inner loop, so the last `Println` is never reached here.",
        code: `package main

import "fmt"

func main() {
building:
	for lift := range 2 {
		for floor := range 3 {
			if floor == 2 {
				continue building
			}
			fmt.Println("Lift", lift, "floor", floor)
		}
		fmt.Println("Lift", lift, "is at the top")
	}
}`,
        focus: [10, 14],
        seconds: 11,
      },
      {
        text: "Now a trap. `break` also works in a `switch`, and then it only ends the `switch`. So this loop just goes on, and prints all three floors.",
        code: `package main

import "fmt"

func main() {
	for floor := range 3 {
		switch floor {
		case 1:
			break
		}
		fmt.Println("Floor", floor)
	}
}`,
        focus: [7, 8, 9, 10],
        seconds: 11,
      },
      {
        text: "With a label, you say which one you mean. Now it stops after floor 0.",
        code: `package main

import "fmt"

func main() {
lift:
	for floor := range 3 {
		switch floor {
		case 1:
			break lift
		}
		fmt.Println("Floor", floor)
	}
}`,
        focus: [6, 7, 10],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "robot-in-a-box",
    title: "Robot in a box",
    assignment:
      "A small robot drives over a board of 5 by 5 squares. Both `x` and `y` go from 0 to 4, and it starts at 0, 0. Write `drive`, which follows a route and returns where the robot ends up. Each letter is a command:\n\n- `U` is up (`y` plus 1), `D` is down, `R` is right (`x` plus 1), and `L` is left.\n- If a step would take it off the board, the robot stays where it is, and goes on with the next letter.\n- `S` is stop. Everything after it is ignored.\n- Any other letter does nothing.\n\nSo `RRUSU` ends at 2, 1. `route[i]` gives you one letter, and `len(route)` tells you how many there are. You compare a single letter with single quotes: `route[i] == 'U'`.",
    starter: `package main

import "fmt"

func main() {
	x, y := drive("RRUSU")
	fmt.Println(x, y)
}

func drive(route string) (x, y int) {
	return 0, 0
}
`,
    solution: `package main

import "fmt"

func main() {
	x, y := drive("RRUSU")
	fmt.Println(x, y)
}

func drive(route string) (x, y int) {
commands:
	for i := range len(route) {
		switch route[i] {
		case 'U':
			y = min(y+1, 4)
		case 'D':
			y = max(y-1, 0)
		case 'R':
			x = min(x+1, 4)
		case 'L':
			x = max(x-1, 0)
		case 'S':
			break commands
		}
	}
	return x, y
}
`,
    checks: {
      tests: [
        {
          label: "Drives in all directions",
          code: `x, y := drive("UUURRDL")
	expectEqual(t, []int{x, y}, []int{1, 2})`,
        },
        {
          label: "Stays on the board",
          code: `x, y := drive("LLDDRU")
	expectEqual(t, []int{x, y}, []int{1, 1})
	x, y = drive("RRRRRRRUUUUUUULD")
	expectEqual(t, []int{x, y}, []int{3, 3})`,
        },
        {
          label: "Stops at S",
          code: `x, y := drive("RRUSU")
	expectEqual(t, []int{x, y}, []int{2, 1})
	x, y = drive("SRRR")
	expectEqual(t, []int{x, y}, []int{0, 0})`,
        },
        {
          label: "Ignores other letters",
          code: `x, y := drive("R?uUx")
	expectEqual(t, []int{x, y}, []int{1, 1})`,
        },
        {
          label: "Works without commands",
          code: `x, y := drive("")
	expectEqual(t, []int{x, y}, []int{0, 0})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "any-number-of-values",
    title: "Any number of values",
    steps: [
      {
        text: "`Println` takes as many values as you like. Your own functions can do that too, with three dots before the type. That's called a variadic function.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(sum(4, 1, 7))
}

func sum(numbers ...int) int {
	return numbers[0] + numbers[1] + numbers[2]
}`,
        focus: [6, 9],
        seconds: 11,
      },
      {
        text: "Inside, `numbers` is a list. More about lists in the next topic. For now: `numbers[0]` is the first one, and `len(numbers)` is how many there are.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(sum(4, 1, 7))
}

func sum(numbers ...int) int {
	fmt.Println("Values:", len(numbers))
	return numbers[0] + numbers[1] + numbers[2]
}`,
        focus: [10, 11],
        seconds: 11,
      },
      {
        text: "A place that isn't there, such as `numbers[3]` here, stops the program with an error. With `range` that can't happen. It gives you the place and the value of each one.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(sum(4, 1, 7))
}

func sum(numbers ...int) int {
	total := 0
	for i, number := range numbers {
		fmt.Println("Place", i, "has", number)
		total += number
	}
	return total
}`,
        focus: [11, 12, 13, 14],
        seconds: 12,
      },
      {
        text: "If you don't need the place, use `_`. You can also call it without any values. Then the list is empty, and the loop does nothing.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(sum(4, 1, 7))
	fmt.Println(sum())
}

func sum(numbers ...int) int {
	total := 0
	for _, number := range numbers {
		total += number
	}
	return total
}`,
        focus: [7, 12],
        seconds: 11,
      },
      {
        text: "Other parameters can come first. The one with the dots is always the last, and there's only one of them.",
        code: `package main

import "fmt"

func main() {
	fmt.Println(sum(100, 4, 1, 7))
	fmt.Println(sum(100))
}

func sum(start int, numbers ...int) int {
	total := start
	for _, number := range numbers {
		total += number
	}
	return total
}`,
        focus: [6, 7, 10],
        seconds: 9,
      },
      {
        text: "One more thing you'll come across is `defer`. It saves a call for the end of the function, so “Done” comes last here. You'll use it in the topic about errors.",
        code: `package main

import "fmt"

func main() {
	defer fmt.Println("Done")
	fmt.Println(sum(100, 4, 1, 7))
	fmt.Println(sum(100))
}

func sum(start int, numbers ...int) int {
	total := start
	for _, number := range numbers {
		total += number
	}
	return total
}`,
        focus: [6],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-second-price",
    title: "The second price",
    assignment:
      "In this auction, the highest bid wins, but the winner pays what the second highest bidder offered. So nobody has to be afraid of paying far too much.\n\nWrite `auction`. It gets the lowest price the seller accepts, and all the bids. It returns the number of the winner, counting from 1, and the price.\n\n- `auction(50, 80, 120, 95)`: bidder 2 wins, and pays 95.\n- Bids below `minimum` don't count. If there's only one bid left, the winner pays `minimum`.\n- If two bids are the highest, the first of them wins, and pays that same amount.\n- If nobody bids enough, or nobody bids at all, return `0, 0`.\n\nThe minimum is always more than 0. You can do it with one loop.",
    starter: `package main

import "fmt"

func main() {
	winner, price := auction(50, 80, 120, 95)
	fmt.Println("Bidder", winner, "pays", price)
}

func auction(minimum int, bids ...int) (winner, price int) {
	return 0, 0
}
`,
    solution: `package main

import "fmt"

func main() {
	winner, price := auction(50, 80, 120, 95)
	fmt.Println("Bidder", winner, "pays", price)
}

func auction(minimum int, bids ...int) (winner, price int) {
	highest := 0
	for i, bid := range bids {
		switch {
		case bid < minimum:
			// Doesn't count.
		case bid > highest:
			// The old highest bid is the second one now.
			price = max(highest, minimum)
			winner, highest = i+1, bid
		case bid > price:
			price = bid
		}
	}
	return winner, price
}
`,
    checks: {
      tests: [
        {
          label: "Lets the winner pay the second price",
          code: `winner, price := auction(50, 80, 120, 95)
	expectEqual(t, []int{winner, price}, []int{2, 95})
	winner, price = auction(50, 200, 60, 70, 65)
	expectEqual(t, []int{winner, price}, []int{1, 70})
	winner, price = auction(50, 60, 70, 80)
	expectEqual(t, []int{winner, price}, []int{3, 70})`,
        },
        {
          label: "Uses the minimum if there is one good bid",
          code: `winner, price := auction(50, 40, 90)
	expectEqual(t, []int{winner, price}, []int{2, 50})
	winner, price = auction(50, 50)
	expectEqual(t, []int{winner, price}, []int{1, 50})`,
        },
        {
          label: "Picks the first if two bids are the highest",
          code: `winner, price := auction(10, 20, 75, 30, 75)
	expectEqual(t, []int{winner, price}, []int{2, 75})`,
        },
        {
          label: "Has no winner without a good bid",
          code: `winner, price := auction(50, 10, 49)
	expectEqual(t, []int{winner, price}, []int{0, 0})
	winner, price = auction(50)
	expectEqual(t, []int{winner, price}, []int{0, 0})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "a-game-of-bowling",
    title: "A game of bowling",
    assignment:
      "The last one, and the hardest. Write `bowling`. It gets how many pins fell with each roll, and returns the score. A game has 10 turns, and there are 10 pins in each turn.\n\n- Normally, you roll twice in a turn, and get a point for every pin.\n- **Spare:** if all 10 fall in two rolls, the next roll is added to this turn as well.\n- **Strike:** if all 10 fall with the first roll, the turn is over after that one roll. The next two rolls are added to this turn as well.\n- After a spare or strike in the last turn, you roll one or two more times. Those rolls only count for that last turn.\n\nSo a game that starts with a strike, then 3 and 4, has 17 points after the first turn, and 24 after the second.\n\nThe second result says if the game is finished. If there aren't enough rolls yet to count all 10 turns, return `0, false`. There are never too many rolls, and they're always possible.\n\nWork it out for a few turns on paper first. Which rolls count for a turn, and where does the next one start?",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(bowling(10, 3, 4))
	fmt.Println(bowling(
		10, 7, 3, 9, 0, 10, 0, 8, 8, 2, 0, 6, 10, 10, 10, 8, 1,
	))
}

func bowling(rolls ...int) (int, bool) {
	return 0, false
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(bowling(10, 3, 4))
	fmt.Println(bowling(
		10, 7, 3, 9, 0, 10, 0, 8, 8, 2, 0, 6, 10, 10, 10, 8, 1,
	))
}

func bowling(rolls ...int) (int, bool) {
	score := 0
	first := 0 // Where the turn starts.
	for range 10 {
		// Every turn counts at least two rolls, also a strike.
		if first+1 >= len(rolls) {
			return 0, false
		}
		strike := rolls[first] == 10
		points := rolls[first] + rolls[first+1]

		if strike || points == 10 {
			if first+2 >= len(rolls) {
				return 0, false
			}
			points += rolls[first+2]
		}
		score += points

		if strike {
			first++
		} else {
			first += 2
		}
	}
	return score, true
}
`,
    checks: {
      tests: [
        {
          label: "Counts a game without spares or strikes",
          code: `score, ok := bowling(3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3, 4)
	expect(t, ok, "This game is finished, so the second result should be true")
	expectEqual(t, score, 70)`,
        },
        {
          label: "Adds the next roll after a spare",
          code: `score, _ := bowling(6, 4, 5, 0, 0, 10, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)
	expectEqual(t, score, 36)
	score, _ = bowling(5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5)
	expectEqual(t, score, 150)`,
        },
        {
          label: "Adds the next two rolls after a strike",
          code: `score, _ := bowling(10, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)
	expectEqual(t, score, 24)
	score, _ = bowling(10, 7, 3, 9, 0, 10, 0, 8, 8, 2, 0, 6, 10, 10, 10, 8, 1)
	expectEqual(t, score, 167)`,
        },
        {
          label: "Gives 300 points for only strikes",
          code: `score, ok := bowling(10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10)
	expect(t, ok, "This game is finished, so the second result should be true")
	expectEqual(t, score, 300)`,
        },
        {
          label: "Knows when a game isn't finished",
          code: `games := [][]int{
		{},
		{10, 3, 4},
		{3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3, 4, 3},
		{5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5},
		{10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10},
	}
	for _, rolls := range games {
		if score, ok := bowling(rolls...); ok || score != 0 {
			t.Fatalf("bowling%v isn't finished, but gave %d, %t", rolls, score, ok)
		}
	}`,
        },
      ],
    },
  },
]
