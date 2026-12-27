import type { Item } from "@/lib/roadmaps/types"

export const slicesAndMaps: Item[] = [
  {
    kind: "lesson",
    slug: "arrays-and-slices",
    title: "Arrays and slices",
    steps: [
      {
        text: "An array has a fixed length, and that's part of its type. This is a `[3]string`: three texts, never more and never less.",
        code: `package main

import "fmt"

func main() {
	days := [3]string{"Mon", "Tue", "Wed"}
	fmt.Println(days[0], len(days))
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "An array is a value, like a number. `copied := days` copies all of it. In JavaScript, both names would point to the same list. Here, `days` stays as it was.",
        code: `package main

import "fmt"

func main() {
	days := [3]string{"Mon", "Tue", "Wed"}
	copied := days
	copied[0] = "Sun"
	fmt.Println(days, copied)
}`,
        focus: [7, 8, 9],
        seconds: 12,
      },
      {
        text: "Leave out the 3, and it's a slice. A slice doesn't hold the values itself. It's a small window on an array behind it, so now both names see the change.",
        code: `package main

import "fmt"

func main() {
	days := []string{"Mon", "Tue", "Wed"}
	copied := days
	copied[0] = "Sun"
	fmt.Println(days, copied)
}`,
        focus: [6, 7, 8, 9],
        seconds: 12,
      },
      {
        text: "A slice can grow, so you'll almost always use slices. `append` gives you a slice with the new values at the end. You put that back in the same variable.",
        code: `package main

import "fmt"

func main() {
	days := []string{"Mon", "Tue", "Wed"}
	days = append(days, "Thu", "Fri")
	fmt.Println(days, len(days))
}`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "Forget that, and it doesn't compile. `append` isn't like `push` in JavaScript: it doesn't change the length of `days`, it returns a new slice.",
        code: `package main

import "fmt"

func main() {
	days := []string{"Mon", "Tue", "Wed"}
	append(days, "Thu", "Fri")
	fmt.Println(days, len(days))
}`,
        focus: [7],
        seconds: 10,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "shopping-list",
    title: "Shopping list",
    assignment:
      "This program should print:\n\n```\n[milk bread eggs coffee]\n4 things to buy\n```\n\nIt doesn't compile, and fixing one mistake shows you the next. Change as little as possible: keep the list and the two lines that add to it.",
    starter: `package main

import "fmt"

func main() {
	list := [2]string{"milk", "bread"}
	append(list, "eggs")
	append(list, "coffee")
	fmt.Println(list)
	fmt.Println(len(list), "things to buy")
}
`,
    solution: `package main

import "fmt"

func main() {
	list := []string{"milk", "bread"}
	list = append(list, "eggs")
	list = append(list, "coffee")
	fmt.Println(list)
	fmt.Println(len(list), "things to buy")
}
`,
    checks: { output: "[milk bread eggs coffee]\n4 things to buy" },
  },
  {
    kind: "lesson",
    slug: "filling-a-slice",
    title: "Filling a slice",
    steps: [
      {
        text: "You know `range` from the last topic: first the place, then the value. Be careful with one name, because then you only get the place. This prints 0, 1 and 2.",
        code: `package main

import "fmt"

func main() {
	scores := []int{4, 7, 9}
	for score := range scores {
		fmt.Println(score)
	}
}`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "`score` is a copy of what's in the slice. To change the slice itself, use the place. This doubles every score.",
        code: `package main

import "fmt"

func main() {
	scores := []int{4, 7, 9}
	for i, score := range scores {
		scores[i] = score * 2
	}
	fmt.Println(scores)
}`,
        focus: [7, 8],
        seconds: 10,
      },
      {
        text: "To keep the old one, fill a new slice. `var` without a value gives you `nil`: a slice without anything behind it. Its length is 0, and `append` works right away.",
        code: `package main

import "fmt"

func main() {
	scores := []int{4, 7, 9}
	var doubled []int
	for _, score := range scores {
		doubled = append(doubled, score*2)
	}
	fmt.Println(scores, doubled)
}`,
        focus: [7, 8, 9],
        seconds: 12,
      },
      {
        text: "If you know the length, `make` creates a slice of that size, filled with zeros. Then you put every value in its place.",
        code: `package main

import "fmt"

func main() {
	scores := []int{4, 7, 9}
	doubled := make([]int, len(scores))
	for i, score := range scores {
		doubled[i] = score * 2
	}
	fmt.Println(scores, doubled)
}`,
        focus: [7, 8, 9],
        seconds: 10,
      },
      {
        text: "Don't mix the two. `append` adds behind the zeros that are already there, so you get `[0 0 0 8 14 18]`.",
        code: `package main

import "fmt"

func main() {
	scores := []int{4, 7, 9}
	doubled := make([]int, len(scores))
	for _, score := range scores {
		doubled = append(doubled, score*2)
	}
	fmt.Println(scores, doubled)
}`,
        focus: [7, 9],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "what-is-in-the-jar",
    title: "What's in the jar",
    assignment:
      "You write down every coin that goes into a jar, and what you take out. Write `balances`. It returns how much was in the jar after each change.\n\n`balances([]int{10, 5, -3})` is `[10 15 12]`.\n\n- The jar starts empty.\n- The list you get has to stay as it is.\n- Without changes, you return an empty slice.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(balances([]int{10, 5, -3}))
}

func balances(changes []int) []int {
	return changes
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(balances([]int{10, 5, -3}))
}

func balances(changes []int) []int {
	result := make([]int, len(changes))
	total := 0
	for i, change := range changes {
		total += change
		result[i] = total
	}
	return result
}
`,
    checks: {
      tests: [
        {
          label: "Adds up the changes",
          code: `expectEqual(t, balances([]int{10, 5, -3}), []int{10, 15, 12})
	expectEqual(t, balances([]int{1, 1, 1, 1}), []int{1, 2, 3, 4})`,
        },
        {
          label: "Can go below zero",
          code: `expectEqual(t, balances([]int{5, -9, 4}), []int{5, -4, 0})`,
        },
        {
          label: "Leaves the list as it is",
          code: `changes := []int{10, 5, -3}
	balances(changes)
	expectEqual(t, changes, []int{10, 5, -3})`,
        },
        {
          label: "Works without changes",
          code: `expectEqual(t, len(balances(nil)), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "part-of-a-slice",
    title: "Part of a slice",
    steps: [
      {
        text: "With a colon you take a part. `queue[1:3]` starts at place 1 and stops before place 3, so that's Linus and Grace.",
        code: `package main

import "fmt"

func main() {
	queue := []string{"Ada", "Linus", "Grace", "Alan"}
	fmt.Println(queue[1:3])
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "Leave out the first number to begin at the start, or the last one to go on until the end.",
        code: `package main

import "fmt"

func main() {
	queue := []string{"Ada", "Linus", "Grace", "Alan"}
	fmt.Println(queue[:2])
	fmt.Println(queue[2:])
}`,
        focus: [7, 8],
        seconds: 9,
      },
      {
        text: "Negative numbers don't work like in PHP, so you calculate the last place yourself. In an empty slice there is no last place. Then this stops the program, so check `len` first.",
        code: `package main

import "fmt"

func main() {
	queue := []string{"Ada", "Linus", "Grace", "Alan"}
	last := queue[len(queue)-1]
	fmt.Println(last, "is last")
}`,
        focus: [7],
        seconds: 12,
      },
      {
        text: "The numbers have to fit. `queue[4:]` is still fine and gives an empty slice, but `queue[5:]` stops the program. `slice` in JavaScript never complains, Go does.",
        code: `package main

import "fmt"

func main() {
	queue := []string{"Ada", "Linus", "Grace", "Alan"}
	fmt.Println(queue[4:], len(queue[4:]))
}`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "A part isn't a copy. It's another window on the same array. So if you change `front`, the queue changes too.",
        code: `package main

import "fmt"

func main() {
	queue := []string{"Ada", "Linus", "Grace", "Alan"}
	front := queue[:2]
	front[0] = "Zoe"
	fmt.Println(queue)
}`,
        focus: [7, 8, 9],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "page-by-page",
    title: "Page by page",
    assignment:
      "A web shop shows its products on pages. Write `page`, which returns what's on one of them.\n\n`number` is the page, counting from 1, and `size` is how many products fit on it. With 5 products and a size of 2, page 1 has the first two and page 3 has only the last one.\n\n- A page after the last one is empty.\n- `number` and `size` are always at least 1.\n\nYou don't need a loop.",
    starter: `package main

import "fmt"

func main() {
	products := []string{"pen", "cup", "lamp", "book", "bag"}
	fmt.Println(page(products, 1, 2))
	fmt.Println(page(products, 3, 2))
}

func page(products []string, number, size int) []string {
	return products
}
`,
    solution: `package main

import "fmt"

func main() {
	products := []string{"pen", "cup", "lamp", "book", "bag"}
	fmt.Println(page(products, 1, 2))
	fmt.Println(page(products, 3, 2))
}

func page(products []string, number, size int) []string {
	start := (number - 1) * size
	if start >= len(products) {
		return nil
	}
	end := min(start+size, len(products))
	return products[start:end]
}
`,
    checks: {
      tests: [
        {
          label: "Shows full pages",
          code: `products := []string{"pen", "cup", "lamp", "book", "bag"}
	expectEqual(t, page(products, 1, 2), []string{"pen", "cup"})
	expectEqual(t, page(products, 2, 2), []string{"lamp", "book"})`,
        },
        {
          label: "Shows a last page that isn't full",
          code: `products := []string{"pen", "cup", "lamp", "book", "bag"}
	expectEqual(t, page(products, 3, 2), []string{"bag"})
	expectEqual(t, page(products, 1, 50), products)`,
        },
        {
          label: "Is empty after the last page",
          code: `products := []string{"pen", "cup", "lamp", "book"}
	expectEqual(t, len(page(products, 3, 2)), 0)
	expectEqual(t, len(page(products, 9, 2)), 0)`,
        },
        {
          label: "Works without products",
          code: `expectEqual(t, len(page(nil, 1, 10)), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "room-to-grow",
    title: "Room to grow",
    steps: [
      {
        text: "A slice has a length and a capacity. `len` is how many values you see. `cap` is how many there's room for in the array behind it, from where your slice starts.",
        code: `package main

import "fmt"

func main() {
	scores := []int{10, 20, 30, 40}
	top := scores[:2]
	fmt.Println(len(top), cap(top))
}`,
        focus: [7, 8],
        seconds: 12,
      },
      {
        text: "`append` uses that room if there is any. So 99 goes right where the 30 was, and `scores` is now `[10 20 99 40]`. This is the best known surprise in Go.",
        code: `package main

import "fmt"

func main() {
	scores := []int{10, 20, 30, 40}
	top := scores[:2]
	top = append(top, 99)
	fmt.Println(scores, top)
}`,
        focus: [8, 9],
        seconds: 12,
      },
      {
        text: "If the room is full, `append` makes a larger array and copies everything to it. These three don't fit, so `top` moves away and `scores` doesn't change.",
        code: `package main

import "fmt"

func main() {
	scores := []int{10, 20, 30, 40}
	top := scores[:2]
	top = append(top, 97, 98, 99)
	fmt.Println(scores, top)
}`,
        focus: [8, 9],
        seconds: 12,
      },
      {
        text: "You don't want to depend on that. If you're going to change a part, make a copy first. `slices.Clone` does that, from the package `slices`.",
        code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	scores := []int{10, 20, 30, 40}
	top := slices.Clone(scores[:2])
	top = append(top, 99)
	fmt.Println(scores, top)
}`,
        focus: [5, 10, 11, 12],
        seconds: 11,
      },
      {
        text: "`copy` puts values from one slice over those in another: first where they go, then where they come from. It stops when one of them is full, and never makes it longer.",
        code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	scores := []int{10, 20, 30, 40}
	top := slices.Clone(scores[:2])
	copy(scores, []int{1, 2, 3})
	fmt.Println(scores, top)
}`,
        focus: [11, 12],
        seconds: 12,
      },
      {
        text: "A function gets a copy of the window, but looks at the same array. So it can change your values. If it uses `append`, you only see that if it returns the result.",
        code: `package main

import "fmt"

func main() {
	scores := []int{10, 20, 30, 40}
	reset(scores)
	fmt.Println(scores)
}

func reset(list []int) {
	list[0] = 0
	list = append(list, 50)
}`,
        focus: [7, 11, 12, 13],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-double-guest",
    title: "The double guest",
    assignment:
      "`without` returns a guest list without the guest at a certain place. The three dots after a slice pass all its values one by one, so `append` can add them.\n\nThe result is right, but something happens to the original list. Run it: Alan is suddenly on it twice, and Linus is gone.\n\nFind out why, and fix `without`. The original list has to stay the same. `index` is always a place in the list.",
    starter: `package main

import "fmt"

func main() {
	guests := []string{"Ada", "Linus", "Grace", "Alan"}
	fmt.Println(without(guests, 1))
	fmt.Println(guests)
}

func without(guests []string, index int) []string {
	return append(guests[:index], guests[index+1:]...)
}
`,
    solution: `package main

import (
	"fmt"
	"slices"
)

func main() {
	guests := []string{"Ada", "Linus", "Grace", "Alan"}
	fmt.Println(without(guests, 1))
	fmt.Println(guests)
}

func without(guests []string, index int) []string {
	before := slices.Clone(guests[:index])
	return append(before, guests[index+1:]...)
}
`,
    checks: {
      tests: [
        {
          label: "Leaves out one guest",
          code: `expectEqual(t, without([]string{"Ada", "Linus", "Grace", "Alan"}, 1), []string{"Ada", "Grace", "Alan"})`,
        },
        {
          label: "Leaves the original list as it is",
          code: `guests := []string{"Ada", "Linus", "Grace", "Alan"}
	without(guests, 1)
	without(guests, 2)
	expectEqual(t, guests, []string{"Ada", "Linus", "Grace", "Alan"})`,
        },
        {
          label: "Works for the first and the last guest",
          code: `expectEqual(t, without([]string{"Ada", "Linus", "Grace"}, 0), []string{"Linus", "Grace"})
	expectEqual(t, without([]string{"Ada", "Linus", "Grace"}, 2), []string{"Ada", "Linus"})`,
        },
        {
          label: "Works if there's only one",
          code: `expectEqual(t, len(without([]string{"Ada"}, 0)), 0)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "turn-the-playlist",
    title: "Turn the playlist",
    assignment:
      "Write `rotate`. It moves the first songs of a playlist to the end, in the same order. With `by` 2, `A B C D E` becomes `C D E A B`.\n\nThe function returns nothing. It changes the playlist that you pass in.\n\n- `by` is never negative, but it can be larger than the playlist. After 5 steps, a list of 5 songs is back where it began, so 7 steps is the same as 2.\n- The playlist can be empty. Remember that you can't divide by 0, and that goes for `%` too.",
    starter: `package main

import "fmt"

func main() {
	songs := []string{"A", "B", "C", "D", "E"}
	rotate(songs, 2)
	fmt.Println(songs)
}

func rotate(songs []string, by int) {
	songs = append(songs[by:], songs[:by]...)
}
`,
    solution: `package main

import (
	"fmt"
	"slices"
)

func main() {
	songs := []string{"A", "B", "C", "D", "E"}
	rotate(songs, 2)
	fmt.Println(songs)
}

func rotate(songs []string, by int) {
	if len(songs) == 0 {
		return
	}
	by %= len(songs)
	first := slices.Clone(songs[:by])
	copy(songs, songs[by:])
	copy(songs[len(songs)-by:], first)
}
`,
    checks: {
      tests: [
        {
          label: "Moves the first songs to the end",
          code: `songs := []string{"A", "B", "C", "D", "E"}
	rotate(songs, 2)
	expectEqual(t, songs, []string{"C", "D", "E", "A", "B"})
	songs = []string{"A", "B", "C", "D", "E"}
	rotate(songs, 4)
	expectEqual(t, songs, []string{"E", "A", "B", "C", "D"})`,
        },
        {
          label: "Changes nothing after 0 steps, or a whole round",
          code: `songs := []string{"A", "B", "C"}
	rotate(songs, 0)
	expectEqual(t, songs, []string{"A", "B", "C"})
	rotate(songs, 3)
	expectEqual(t, songs, []string{"A", "B", "C"})`,
        },
        {
          label: "Works if by is larger than the playlist",
          code: `songs := []string{"A", "B", "C", "D", "E"}
	rotate(songs, 7)
	expectEqual(t, songs, []string{"C", "D", "E", "A", "B"})
	songs = []string{"A", "B", "C"}
	rotate(songs, 100)
	expectEqual(t, songs, []string{"B", "C", "A"})`,
        },
        {
          label: "Works with an empty playlist",
          code: `rotate([]string{}, 3)
	rotate(nil, 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "maps",
    title: "Maps",
    steps: [
      {
        text: "A map finds a value by its key, like a plain object in JavaScript. The type of the keys is between the brackets, and the type of the values comes after it.",
        code: `package main

import "fmt"

func main() {
	stock := map[string]int{"tea": 5, "cake": 0}
	fmt.Println(stock["tea"])
}`,
        focus: [6, 7],
        seconds: 11,
      },
      {
        text: "A key that isn't there gives you the zero value, not an error. So this prints 0 twice. But cake is sold out, and coffee was never for sale.",
        code: `package main

import "fmt"

func main() {
	stock := map[string]int{"tea": 5, "cake": 0}
	fmt.Println(stock["cake"], stock["coffee"])
}`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "To see the difference, ask for a second value. It's `true` if the key exists. Go programmers call this “comma ok”, and it's often in an `if`.",
        code: `package main

import "fmt"

func main() {
	stock := map[string]int{"tea": 5, "cake": 0}
	if count, ok := stock["cake"]; ok {
		fmt.Println("We sell cake. Left:", count)
	}
}`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "You add and change values with the key. `delete` takes a key out, and does nothing if it isn't there. `len` tells you how many keys there are.",
        code: `package main

import "fmt"

func main() {
	stock := map[string]int{"tea": 5, "cake": 0}
	stock["coffee"] = 8
	delete(stock, "cake")
	fmt.Println(stock, len(stock))
}`,
        focus: [7, 8, 9],
        seconds: 11,
      },
      {
        text: 'The zero value is handy for counting. The first time, `votes["tea"]` is 0, so `++` makes it 1. You don\'t have to check if the key exists.',
        code: `package main

import "fmt"

func main() {
	votes := map[string]int{}
	for _, drink := range []string{"tea", "coffee", "tea"} {
		votes[drink]++
	}
	fmt.Println(votes)
}`,
        focus: [6, 7, 8],
        seconds: 11,
      },
      {
        text: "`make` creates an empty map too. You need one of the two: with only `var votes map[string]int` the map is `nil`. Reading from that works, but adding a key stops the program.",
        code: `package main

import "fmt"

func main() {
	votes := make(map[string]int)
	for _, drink := range []string{"tea", "coffee", "tea"} {
		votes[drink]++
	}
	fmt.Println(votes)
}`,
        focus: [6],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "from-the-shelf",
    title: "From the shelf",
    assignment:
      "Write `take`. Someone takes a number of the same product from the shelf. `shelf` has how many there are of each product.\n\n- If there are enough, lower the number and return `true`.\n- If that was the last one, remove the product from the map.\n- If there aren't enough, or the shelf doesn't have it, return `false` and change nothing.\n\n`amount` is always at least 1. A map works like a slice here: a function that gets one can change it.",
    starter: `package main

import "fmt"

func main() {
	shelf := map[string]int{"soap": 3, "rice": 1}
	fmt.Println(take(shelf, "soap", 2), shelf)
	fmt.Println(take(shelf, "rice", 1), shelf)
	fmt.Println(take(shelf, "milk", 1), shelf)
}

func take(shelf map[string]int, product string, amount int) bool {
	return true
}
`,
    solution: `package main

import "fmt"

func main() {
	shelf := map[string]int{"soap": 3, "rice": 1}
	fmt.Println(take(shelf, "soap", 2), shelf)
	fmt.Println(take(shelf, "rice", 1), shelf)
	fmt.Println(take(shelf, "milk", 1), shelf)
}

func take(shelf map[string]int, product string, amount int) bool {
	// A product that isn't there counts as 0.
	if shelf[product] < amount {
		return false
	}
	shelf[product] -= amount
	if shelf[product] == 0 {
		delete(shelf, product)
	}
	return true
}
`,
    checks: {
      tests: [
        {
          label: "Lowers the number",
          code: `shelf := map[string]int{"soap": 3, "rice": 1}
	expectEqual(t, take(shelf, "soap", 2), true)
	expectEqual(t, shelf, map[string]int{"soap": 1, "rice": 1})`,
        },
        {
          label: "Removes a product if it's gone",
          code: `shelf := map[string]int{"soap": 3, "rice": 1}
	expectEqual(t, take(shelf, "soap", 3), true)
	expectEqual(t, shelf, map[string]int{"rice": 1})`,
        },
        {
          label: "Changes nothing if there aren't enough",
          code: `shelf := map[string]int{"soap": 3}
	expectEqual(t, take(shelf, "soap", 4), false)
	expectEqual(t, shelf, map[string]int{"soap": 3})`,
        },
        {
          label: "Doesn't add products it doesn't know",
          code: `shelf := map[string]int{"soap": 3}
	expectEqual(t, take(shelf, "milk", 1), false)
	expectEqual(t, shelf, map[string]int{"soap": 3})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "order-and-sets",
    title: "Order and sets",
    steps: [
      {
        text: "A loop over a map gives you the key and the value, but the order can be different every time. Go mixes it up on purpose, so nobody starts to count on it.",
        code: `package main

import "fmt"

func main() {
	ages := map[string]int{"Linus": 57, "Ada": 36, "Tim": 9}
	for name, age := range ages {
		fmt.Println(name, age)
	}
}`,
        focus: [7, 8],
        seconds: 12,
      },
      {
        text: "If the order matters, sort the keys first. `maps.Keys` goes through all the keys, and `slices.Sorted` makes a sorted slice of them.",
        code: `package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	ages := map[string]int{"Linus": 57, "Ada": 36, "Tim": 9}
	names := slices.Sorted(maps.Keys(ages))
	for _, name := range names {
		fmt.Println(name, ages[name])
	}
}`,
        focus: [5, 6, 11, 12, 13],
        seconds: 12,
      },
      {
        text: "`slices` has much more. `Sort` and `Reverse` change the slice itself, so you don't get anything back. `Contains`, `Index` and `Max` only look.",
        code: `package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	ages := map[string]int{"Linus": 57, "Ada": 36, "Tim": 9}
	names := slices.Sorted(maps.Keys(ages))
	slices.Reverse(names)
	fmt.Println(names, slices.Contains(names, "Ada"))
}`,
        focus: [12, 13],
        seconds: 11,
      },
      {
        text: "Go has no `Set`. You use a map with a `bool` instead. A key that isn't there gives `false`, so you can put it straight in an `if`.",
        code: `package main

import "fmt"

func main() {
	seen := map[string]bool{}
	for _, name := range []string{"Ada", "Linus", "Ada"} {
		if seen[name] {
			fmt.Println(name, "was here before")
		}
		seen[name] = true
	}
}`,
        focus: [6, 8, 11],
        seconds: 11,
      },
      {
        text: "You'll also see `struct{}` as the type of the values. That's an empty value that takes no memory. Then you need the comma ok form to look something up.",
        code: `package main

import "fmt"

func main() {
	seen := map[string]struct{}{}
	for _, name := range []string{"Ada", "Linus", "Ada"} {
		if _, ok := seen[name]; ok {
			fmt.Println(name, "was here before")
		}
		seen[name] = struct{}{}
	}
}`,
        focus: [6, 8, 11],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "seen-twice",
    title: "Seen twice",
    assignment:
      "A camera at a gate writes down every car that drives by. Write `repeated`. It returns the cars that came by more than once.\n\n- Each car is in the result only once, also if it came by ten times.\n- The order is that of the second visit. With `A B B A`, the result is `B A`.\n- If there are none, return an empty slice.\n\nThe list can have 300,000 cars, so don't search through all of it again for each one.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(repeated([]string{"A", "B", "B", "A", "C", "B"}))
}

func repeated(cars []string) []string {
	return cars
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(repeated([]string{"A", "B", "B", "A", "C", "B"}))
}

func repeated(cars []string) []string {
	visits := map[string]int{}
	var result []string
	for _, car := range cars {
		visits[car]++
		if visits[car] == 2 {
			result = append(result, car)
		}
	}
	return result
}
`,
    checks: {
      tests: [
        {
          label: "Finds cars that came back",
          code: `expectEqual(t, repeated([]string{"X1", "Y2", "X1", "Z3"}), []string{"X1"})`,
        },
        {
          label: "Uses the order of the second visit",
          code: `expectEqual(t, repeated([]string{"A", "B", "B", "A"}), []string{"B", "A"})
	expectEqual(t, repeated([]string{"A", "B", "C", "C", "A", "B"}), []string{"C", "A", "B"})`,
        },
        {
          label: "Has every car only once",
          code: `expectEqual(t, repeated([]string{"A", "A", "A", "B", "A", "B", "B"}), []string{"A", "B"})`,
        },
        {
          label: "Is empty if nobody came back",
          code: `expectEqual(t, len(repeated([]string{"A", "B", "C"})), 0)
	expectEqual(t, len(repeated(nil)), 0)`,
        },
        {
          label: "Is fast with a long list",
          code: `cars := make([]string, 300_000)
	for i := range cars {
		cars[i] = fmt.Sprintf("car-%06d", i)
	}
	cars = append(cars, "car-000007")
	expectEqual(t, repeated(cars), []string{"car-000007"})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "pick-a-destination",
    title: "Pick a destination",
    assignment:
      "A group of friends votes on where to go. Write `destination`. It gets all the votes and returns the place with the most of them, and how many votes that is.\n\n- If places have the same number of votes, the one that's first in the alphabet wins. You can compare texts with `<`.\n- The result has to be the same every time.\n- Without votes, return an empty text and 0.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(destination([]string{
		"Rome", "Oslo", "Paris", "Rome", "Oslo",
	}))
}

func destination(votes []string) (string, int) {
	return "", 0
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(destination([]string{
		"Rome", "Oslo", "Paris", "Rome", "Oslo",
	}))
}

func destination(votes []string) (string, int) {
	counts := map[string]int{}
	for _, place := range votes {
		counts[place]++
	}

	winner, most := "", 0
	for place, count := range counts {
		if count > most || count == most && place < winner {
			winner, most = place, count
		}
	}
	return winner, most
}
`,
    checks: {
      tests: [
        {
          label: "Finds the place with the most votes",
          code: `place, count := destination([]string{"Rome", "Oslo", "Rome", "Athens", "Rome", "Oslo"})
	expectEqual(t, place, "Rome")
	expectEqual(t, count, 3)`,
        },
        {
          label: "Uses the alphabet if it's a tie, every time",
          code: `for range 200 {
		place, count := destination([]string{"Rome", "Paris", "Oslo", "Paris", "Rome", "Oslo", "Bern"})
		expectEqual(t, place, "Oslo")
		expectEqual(t, count, 2)
	}`,
        },
        {
          label: "Works with one vote",
          code: `place, count := destination([]string{"Bern"})
	expectEqual(t, place, "Bern")
	expectEqual(t, count, 1)`,
        },
        {
          label: "Works without votes",
          code: `place, count := destination(nil)
	expectEqual(t, place, "")
	expectEqual(t, count, 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "grouping",
    title: "Grouping",
    steps: [
      {
        text: "The values of a map can be slices. That's how you make groups. Here, every length gets a list of the words that are that long.",
        code: `package main

import "fmt"

func main() {
	words := []string{"sun", "rain", "fog", "hail", "sun"}
	groups := map[int][]string{}
	for _, word := range words {
		groups[len(word)] = append(groups[len(word)], word)
	}
	fmt.Println(groups)
}`,
        focus: [7, 8, 9],
        seconds: 11,
      },
      {
        text: "You don't have to create a group first. A length that isn't there yet gives a `nil` slice, and `append` works on that. Do put the result back in the map.",
        code: `package main

import "fmt"

func main() {
	words := []string{"sun", "rain", "fog", "hail", "sun"}
	groups := map[int][]string{}
	for _, word := range words {
		groups[len(word)] = append(groups[len(word)], word)
	}
	fmt.Println(groups)
}`,
        focus: [9],
        seconds: 11,
      },
      {
        text: "To have every word only once, each group can be a set. A map in a map does need to be created first, because you can't add a key to a `nil` map.",
        code: `package main

import "fmt"

func main() {
	words := []string{"sun", "rain", "fog", "hail", "sun"}
	groups := map[int]map[string]bool{}
	for _, word := range words {
		if groups[len(word)] == nil {
			groups[len(word)] = map[string]bool{}
		}
		groups[len(word)][word] = true
	}
	fmt.Println(groups)
}`,
        focus: [7, 9, 10, 12],
        seconds: 12,
      },
      {
        text: "`Println` shows the keys of a map in order, which is nice for a quick look. In your own loops, you still have to sort them.",
        code: `package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	words := []string{"sun", "rain", "fog", "hail", "sun"}
	groups := map[int][]string{}
	for _, word := range words {
		groups[len(word)] = append(groups[len(word)], word)
	}
	for _, length := range slices.Sorted(maps.Keys(groups)) {
		fmt.Println(length, groups[length])
	}
}`,
        focus: [15, 16],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "turn-it-around",
    title: "Turn it around",
    assignment:
      "For a party, you know what each person wants to eat. The cook wants to know it the other way around: who wants each dish? Write `byDish`.\n\n```\nAda:   soup, pie        soup: Ada, Linus\nLinus: soup        →    pie:  Ada\n```\n\n- The names of each dish are in alphabetical order, every time.\n- If someone has the same dish on their list twice, their name is there only once.\n- A dish that nobody wants isn't in the result. Someone who wants nothing isn't either.\n\nIf there are no wishes, return an empty map.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(byDish(map[string][]string{
		"Ada":   {"soup", "pie"},
		"Linus": {"soup"},
	}))
}

func byDish(wishes map[string][]string) map[string][]string {
	return wishes
}
`,
    solution: `package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	fmt.Println(byDish(map[string][]string{
		"Ada":   {"soup", "pie"},
		"Linus": {"soup"},
	}))
}

func byDish(wishes map[string][]string) map[string][]string {
	result := map[string][]string{}
	for _, name := range slices.Sorted(maps.Keys(wishes)) {
		for _, dish := range wishes[name] {
			if !slices.Contains(result[dish], name) {
				result[dish] = append(result[dish], name)
			}
		}
	}
	return result
}
`,
    checks: {
      tests: [
        {
          label: "Lists who wants each dish",
          code: `expectEqual(t, byDish(map[string][]string{"Ada": {"soup", "pie"}, "Linus": {"soup"}}),
		map[string][]string{"soup": {"Ada", "Linus"}, "pie": {"Ada"}})`,
        },
        {
          label: "Keeps the names in order, every time",
          code: `for range 50 {
		got := byDish(map[string][]string{"Tim": {"pie"}, "Ada": {"pie"}, "Mia": {"pie"}, "Bob": {"pie"}, "Zoe": {"pie"}})
		expectEqual(t, got, map[string][]string{"pie": {"Ada", "Bob", "Mia", "Tim", "Zoe"}})
	}`,
        },
        {
          label: "Has every name only once",
          code: `expectEqual(t, byDish(map[string][]string{"Ada": {"pie", "soup", "pie"}, "Bob": {"pie"}}),
		map[string][]string{"pie": {"Ada", "Bob"}, "soup": {"Ada"}})`,
        },
        {
          label: "Skips people without wishes",
          code: `expectEqual(t, byDish(map[string][]string{"Ada": {}, "Bob": {"pie"}}), map[string][]string{"pie": {"Bob"}})
	expectEqual(t, len(byDish(nil)), 0)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "people-you-may-know",
    title: "People you may know",
    assignment:
      "The last one, and you need almost everything from this topic. A social app suggests new friends: the friends of your friends. Write `suggest`.\n\n`friends` has a list of friends for every person. Friendship always goes both ways, and nobody is on the same list twice.\n\n```\nAda:   Linus, Grace\nLinus: Ada, Alan, Tim\nGrace: Ada, Alan\nAlan:  Linus, Grace\nTim:   Linus\n```\n\nFor Ada the result is `Alan, Tim`. She shares two friends with Alan, and one with Tim.\n\n- Who shares the most friends with you comes first. If that's the same, use the alphabet.\n- Don't suggest people who are already a friend, and don't suggest the person themselves.\n- If there's nobody to suggest, or the person isn't in the map, return an empty slice.\n- `friends` has to stay as it is, also the order of the lists.",
    starter: `package main

import "fmt"

func main() {
	friends := map[string][]string{
		"Ada":   {"Linus", "Grace"},
		"Linus": {"Ada", "Alan", "Tim"},
		"Grace": {"Ada", "Alan"},
		"Alan":  {"Linus", "Grace"},
		"Tim":   {"Linus"},
	}
	fmt.Println(suggest(friends, "Ada"))
}

func suggest(friends map[string][]string, person string) []string {
	return friends[person]
}
`,
    solution: `package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	friends := map[string][]string{
		"Ada":   {"Linus", "Grace"},
		"Linus": {"Ada", "Alan", "Tim"},
		"Grace": {"Ada", "Alan"},
		"Alan":  {"Linus", "Grace"},
		"Tim":   {"Linus"},
	}
	fmt.Println(suggest(friends, "Ada"))
}

func suggest(friends map[string][]string, person string) []string {
	known := map[string]bool{person: true}
	for _, friend := range friends[person] {
		known[friend] = true
	}

	shared := map[string]int{}
	for _, friend := range friends[person] {
		for _, other := range friends[friend] {
			if !known[other] {
				shared[other]++
			}
		}
	}

	// Everyone with the same number goes in one group.
	groups := map[int][]string{}
	for _, name := range slices.Sorted(maps.Keys(shared)) {
		count := shared[name]
		groups[count] = append(groups[count], name)
	}

	counts := slices.Sorted(maps.Keys(groups))
	slices.Reverse(counts)
	var result []string
	for _, count := range counts {
		result = append(result, groups[count]...)
	}
	return result
}
`,
    checks: {
      tests: [
        {
          label: "Puts who shares the most friends first",
          code: `friends := map[string][]string{
		"Ada": {"Linus", "Grace"}, "Linus": {"Ada", "Bob", "Tim"}, "Grace": {"Ada", "Tim"},
		"Bob": {"Linus"}, "Tim": {"Linus", "Grace"},
	}
	expectEqual(t, suggest(friends, "Ada"), []string{"Tim", "Bob"})`,
        },
        {
          label: "Uses the alphabet if it's the same, every time",
          code: `friends := map[string][]string{
		"Ada": {"Linus"}, "Linus": {"Zoe", "Ada", "Mia", "Bob", "Tim"},
		"Zoe": {"Linus"}, "Mia": {"Linus"}, "Bob": {"Linus"}, "Tim": {"Linus"},
	}
	for range 50 {
		expectEqual(t, suggest(friends, "Ada"), []string{"Bob", "Mia", "Tim", "Zoe"})
	}`,
        },
        {
          label: "Skips friends and the person themselves",
          code: `friends := map[string][]string{
		"Ada": {"Linus", "Grace"}, "Linus": {"Ada", "Grace", "Bob"}, "Grace": {"Ada", "Linus"}, "Bob": {"Linus"},
	}
	expectEqual(t, suggest(friends, "Ada"), []string{"Bob"})
	expectEqual(t, len(suggest(friends, "Linus")), 0)`,
        },
        {
          label: "Is empty for someone without friends",
          code: `friends := map[string][]string{"Ada": {"Bob"}, "Bob": {"Ada"}, "Tim": {}}
	expectEqual(t, len(suggest(friends, "Tim")), 0)
	expectEqual(t, len(suggest(friends, "Nobody")), 0)`,
        },
        {
          label: "Leaves the lists as they are",
          code: `friends := map[string][]string{
		"Ada": {"Linus", "Grace"}, "Linus": {"Tim", "Ada", "Bob"}, "Grace": {"Tim", "Ada"},
		"Bob": {"Linus"}, "Tim": {"Linus", "Grace"},
	}
	suggest(friends, "Ada")
	suggest(friends, "Nobody")
	expectEqual(t, friends, map[string][]string{
		"Ada": {"Linus", "Grace"}, "Linus": {"Tim", "Ada", "Bob"}, "Grace": {"Tim", "Ada"},
		"Bob": {"Linus"}, "Tim": {"Linus", "Grace"},
	})`,
        },
      ],
    },
  },
]
