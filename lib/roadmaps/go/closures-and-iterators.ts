import type { Item } from "@/lib/roadmaps/types"

export const closuresAndIterators: Item[] = [
  {
    kind: "lesson",
    slug: "functions-are-values",
    title: "Functions are values",
    steps: [
      {
        text: "Without parentheses, `double` is the function itself. You can put it in a variable, just like in JavaScript, and call it later. This prints 42.",
        code: `package main

import "fmt"

func double(n int) int {
	return n * 2
}

func main() {
	change := double
	fmt.Println(change(21))
}`,
        focus: [10, 11],
        seconds: 10,
      },
      {
        text: "A function has a type, made of what goes in and what comes out. Every function that takes an `int` and returns an `int` fits in here.",
        code: `package main

import "fmt"

func double(n int) int {
	return n * 2
}

func main() {
	var change func(int) int = double
	fmt.Println(change(21))
}`,
        focus: [10],
        seconds: 10,
      },
      {
        text: "So a parameter can be a function too. `twice` doesn't know what `change` does. It only knows how to call it. This prints 20.",
        code: `package main

import "fmt"

func double(n int) int {
	return n * 2
}

func twice(n int, change func(int) int) int {
	return change(change(n))
}

func main() {
	fmt.Println(twice(5, double))
}`,
        focus: [9, 10, 11, 14],
        seconds: 10,
      },
      {
        text: "You don't need a name for a small function. Write it where you use it. Go has no short `=>` form, so you always write `func`, the types and `return`.",
        code: `package main

import "fmt"

func twice(n int, change func(int) int) int {
	return change(change(n))
}

func main() {
	fmt.Println(twice(5, func(n int) int { return n + 10 }))
}`,
        focus: [10],
        seconds: 11,
      },
      {
        text: "If you use such a type often, give it a name. Any function with the right parameters and result is still welcome.",
        code: `package main

import "fmt"

type Change func(int) int

func twice(n int, change Change) int {
	return change(change(n))
}

func main() {
	fmt.Println(twice(5, func(n int) int { return n + 10 }))
}`,
        focus: [5, 7],
        seconds: 9,
      },
      {
        text: "The zero value of a function is `nil`. Calling it stops the program with a panic, so check it first if it can be missing. This prints 5.",
        code: `package main

import "fmt"

type Change func(int) int

func twice(n int, change Change) int {
	if change == nil {
		return n
	}
	return change(change(n))
}

func main() {
	fmt.Println(twice(5, nil))
}`,
        focus: [8, 9, 10, 15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "price-rules",
    title: "Price rules",
    assignment:
      "A shop changes a price with a list of rules. `applyAll` gives the price to the first rule, the result of that to the second, and so on. With the two rules in `main`, a price of 100 becomes 50, and then 55.\n\nIt doesn't compile. There are two mistakes, and both are about the difference between a function and calling a function. Read the errors, and fix them.\n\nThen add one thing: a rule in the list can be `nil`. Skip those.",
    starter: `package main

import "fmt"

func halfPrice(price int) int {
	return price / 2
}

func addShipping(price int) int {
	return price + 5
}

func applyAll(price int, rules []func(int) int) int {
	for _, rule := range rules {
		price = rule
	}
	return price
}

func main() {
	rules := []func(int) int{halfPrice(100), addShipping}
	fmt.Println(applyAll(100, rules))
}
`,
    solution: `package main

import "fmt"

func halfPrice(price int) int {
	return price / 2
}

func addShipping(price int) int {
	return price + 5
}

func applyAll(price int, rules []func(int) int) int {
	for _, rule := range rules {
		if rule != nil {
			price = rule(price)
		}
	}
	return price
}

func main() {
	rules := []func(int) int{halfPrice, addShipping}
	fmt.Println(applyAll(100, rules))
}
`,
    checks: {
      tests: [
        {
          label: "Applies the rules one after another",
          code: `expectEqual(t, applyAll(100, []func(int) int{halfPrice, addShipping}), 55)
	expectEqual(t, applyAll(100, []func(int) int{addShipping, halfPrice}), 52)`,
        },
        {
          label: "Works with other rules",
          code: `free := func(int) int { return 0 }
	expectEqual(t, applyAll(80, []func(int) int{halfPrice, halfPrice, halfPrice}), 10)
	expectEqual(t, applyAll(80, []func(int) int{free, addShipping}), 5)`,
        },
        {
          label: "Skips rules that are nil",
          code: `expectEqual(t, applyAll(100, []func(int) int{nil, halfPrice, nil, addShipping}), 55)`,
        },
        {
          label: "Keeps the price if there are no rules",
          code: `expectEqual(t, applyAll(100, nil), 100)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "closures-remember",
    title: "Closures remember",
    steps: [
      {
        text: "This function makes a function and returns it. The type of the result says so: `func() int`.",
        code: `package main

import "fmt"

func newCounter() func() int {
	count := 0
	return func() int {
		count++
		return count
	}
}

func main() {
	next := newCounter()
	fmt.Println(next())
}`,
        focus: [5, 7, 8, 9, 10],
        seconds: 9,
      },
      {
        text: "The inner function uses `count`, which is outside of it. A function that does that is called a closure, just like in JavaScript.",
        code: `package main

import "fmt"

func newCounter() func() int {
	count := 0
	return func() int {
		count++
		return count
	}
}

func main() {
	next := newCounter()
	fmt.Println(next())
}`,
        focus: [6, 8, 9],
        seconds: 10,
      },
      {
        text: "`newCounter` is done after the first line of `main`, but `count` stays alive as long as `next` can use it. So it keeps counting: 1, 2, 3.",
        code: `package main

import "fmt"

func newCounter() func() int {
	count := 0
	return func() int {
		count++
		return count
	}
}

func main() {
	next := newCounter()
	fmt.Println(next())
	fmt.Println(next())
	fmt.Println(next())
}`,
        focus: [14, 15, 16, 17],
        seconds: 11,
      },
      {
        text: "Each call of `newCounter` makes a new `count`. These two don't know about each other, so this prints 1, 2 and then 1 again.",
        code: `package main

import "fmt"

func newCounter() func() int {
	count := 0
	return func() int {
		count++
		return count
	}
}

func main() {
	next := newCounter()
	other := newCounter()
	fmt.Println(next())
	fmt.Println(next())
	fmt.Println(other())
}`,
        focus: [14, 15, 18],
        seconds: 10,
      },
      {
        text: "Nobody else can touch `count`. That makes a closure a small object with private data and one method. For more methods, a struct is clearer.",
        code: `package main

import "fmt"

func newCounter() func() int {
	count := 0
	return func() int {
		count++
		return count
	}
}

func main() {
	next := newCounter()
	other := newCounter()
	fmt.Println(next())
	fmt.Println(next())
	fmt.Println(other())
}`,
        focus: [6, 7, 8, 9, 10],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "take-a-number",
    title: "Take a number",
    assignment:
      'At the bakery you take a number from a machine. Write `ticketMachine`. It returns a function that gives the next ticket each time you call it.\n\n`ticketMachine("A", 3)` gives `A1`, `A2`, `A3`, and then starts again at `A1`. The second value is the last number on the roll, and it\'s always at least 1.\n\nThere can be several machines, and each one counts for itself.',
    starter: `package main

import "fmt"

func ticketMachine(letter string, last int) func() string {
	panic("todo")
}

func main() {
	next := ticketMachine("A", 3)
	for range 4 {
		fmt.Println(next())
	}
}
`,
    solution: `package main

import "fmt"

func ticketMachine(letter string, last int) func() string {
	number := 0
	return func() string {
		number++
		if number > last {
			number = 1
		}
		return fmt.Sprintf("%s%d", letter, number)
	}
}

func main() {
	next := ticketMachine("A", 3)
	for range 4 {
		fmt.Println(next())
	}
}
`,
    checks: {
      tests: [
        {
          label: "Counts up from 1",
          code: `next := ticketMachine("A", 99)
	expectEqual(t, []string{next(), next(), next()}, []string{"A1", "A2", "A3"})`,
        },
        {
          label: "Starts again after the last number",
          code: `next := ticketMachine("B", 2)
	expectEqual(t, []string{next(), next(), next(), next(), next()}, []string{"B1", "B2", "B1", "B2", "B1"})`,
        },
        {
          label: "Works for a roll with one number",
          code: `next := ticketMachine("C", 1)
	expectEqual(t, []string{next(), next()}, []string{"C1", "C1"})`,
        },
        {
          label: "Every machine counts for itself",
          code: `a, b := ticketMachine("A", 9), ticketMachine("B", 9)
	expectEqual(t, []string{a(), a(), b(), a()}, []string{"A1", "A2", "B1", "A3"})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "closures-in-a-loop",
    title: "Closures in a loop",
    steps: [
      {
        text: "A closure doesn't copy a variable, it uses the variable itself. `price` changes after the function is made, and `show` sees that. This prints 20.",
        code: `package main

import "fmt"

func main() {
	price := 10
	show := func() { fmt.Println(price) }
	price = 20
	show()
}`,
        focus: [6, 7, 8],
        seconds: 10,
      },
      {
        text: "That matters in a loop. Here we make three functions, and call them after the loop is done. This prints 0, 1 and 2.",
        code: `package main

import "fmt"

func main() {
	var shows []func()
	for i := 0; i < 3; i++ {
		shows = append(shows, func() { fmt.Println(i) })
	}
	for _, show := range shows {
		show()
	}
}`,
        focus: [7, 8, 9],
        seconds: 10,
      },
      {
        text: "That works because every round of the loop has its own `i`, like with `let` in JavaScript. It also goes for a loop with `range`.",
        code: `package main

import "fmt"

func main() {
	var shows []func()
	for i := range 3 {
		shows = append(shows, func() { fmt.Println(i) })
	}
	for _, show := range shows {
		show()
	}
}`,
        focus: [7, 8],
        seconds: 10,
      },
      {
        text: "But here `i` is made before the loop, so there is only one. All three functions share it, and after the loop it's 3. This prints 3 three times.",
        code: `package main

import "fmt"

func main() {
	var shows []func()
	var i int
	for i = 0; i < 3; i++ {
		shows = append(shows, func() { fmt.Println(i) })
	}
	for _, show := range shows {
		show()
	}
}`,
        focus: [7, 8, 9],
        seconds: 11,
      },
      {
        text: "Before Go 1.22, every loop worked like that. So in older code you often see a line like `i := i`. It makes a new variable for each round, with the same name.",
        code: `package main

import "fmt"

func main() {
	var shows []func()
	var i int
	for i = 0; i < 3; i++ {
		i := i
		shows = append(shows, func() { fmt.Println(i) })
	}
	for _, show := range shows {
		show()
	}
}`,
        focus: [9, 10],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "light-switches",
    title: "Light switches",
    assignment:
      "`switches` makes a light switch for every room. A switch is a function: each time you call it, it turns its own light on or off, and says what happened. All lights start off.\n\nFor the rooms `kitchen` and `hall`, pressing the first switch twice and then the second one should give:\n\n```\nkitchen: on\nkitchen: off\nhall: on\n```\n\nRun it and see what it does now. Find out which variables the switches share, and fix it.",
    starter: `package main

import "fmt"

func switches(rooms []string) []func() string {
	var list []func() string
	var room string
	on := false
	for _, room = range rooms {
		list = append(list, func() string {
			on = !on
			if on {
				return room + ": on"
			}
			return room + ": off"
		})
	}
	return list
}

func main() {
	list := switches([]string{"kitchen", "hall"})
	fmt.Println(list[0]())
	fmt.Println(list[0]())
	fmt.Println(list[1]())
}
`,
    solution: `package main

import "fmt"

func switches(rooms []string) []func() string {
	var list []func() string
	for _, room := range rooms {
		on := false
		list = append(list, func() string {
			on = !on
			if on {
				return room + ": on"
			}
			return room + ": off"
		})
	}
	return list
}

func main() {
	list := switches([]string{"kitchen", "hall"})
	fmt.Println(list[0]())
	fmt.Println(list[0]())
	fmt.Println(list[1]())
}
`,
    checks: {
      tests: [
        {
          label: "Every switch has its own room",
          code: `list := switches([]string{"kitchen", "hall", "attic"})
	var rooms []string
	for _, press := range list {
		room, _, _ := strings.Cut(press(), ":")
		rooms = append(rooms, room)
	}
	expectEqual(t, rooms, []string{"kitchen", "hall", "attic"})`,
        },
        {
          label: "A switch turns its light on and off",
          code: `press := switches([]string{"hall"})[0]
	expectEqual(t, []string{press(), press(), press()}, []string{"hall: on", "hall: off", "hall: on"})`,
        },
        {
          label: "A switch doesn't change the other lights",
          code: `list := switches([]string{"kitchen", "hall"})
	expectEqual(t, []string{list[0](), list[1](), list[0](), list[1]()},
		[]string{"kitchen: on", "hall: on", "kitchen: off", "hall: off"})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "remember-the-answer",
    title: "Remember the answer",
    assignment:
      "Some functions are slow, but always give the same answer to the same question. Then you only have to ask once.\n\nWrite `remember`. It gets a function, and returns a function that does the same. But if you ask something for the second time, it gives the answer from before, without calling the original function again.\n\nIt's generic, so it works with every type of question that can be the key of a map, and with every type of answer. Some answers are 0 or an empty text. Those have to be remembered too.",
    starter: `package main

import "fmt"

func remember[K comparable, V any](ask func(K) V) func(K) V {
	return ask
}

func main() {
	square := remember(func(n int) int {
		fmt.Println("Thinking...")
		return n * n
	})
	fmt.Println(square(12))
	fmt.Println(square(12))
}
`,
    solution: `package main

import "fmt"

func remember[K comparable, V any](ask func(K) V) func(K) V {
	answers := map[K]V{}
	return func(question K) V {
		answer, known := answers[question]
		if !known {
			answer = ask(question)
			answers[question] = answer
		}
		return answer
	}
}

func main() {
	square := remember(func(n int) int {
		fmt.Println("Thinking...")
		return n * n
	})
	fmt.Println(square(12))
	fmt.Println(square(12))
}
`,
    checks: {
      tests: [
        {
          label: "Asks the same thing only once",
          code: `var asked []int
	square := remember(func(n int) int { asked = append(asked, n); return n * n })
	expectEqual(t, []int{square(3), square(4), square(3), square(4)}, []int{9, 16, 9, 16})
	expectEqual(t, asked, []int{3, 4})`,
        },
        {
          label: "Waits with asking until you do",
          code: `calls := 0
	remember(func(n int) int { calls++; return n })
	expectEqual(t, calls, 0)`,
        },
        {
          label: "Also remembers 0 and empty texts",
          code: `calls := 0
	size := remember(func(s string) int { calls++; return len(s) })
	size("")
	size("")
	expectEqual(t, calls, 1)
	name := remember(func(id int) string { calls++; return "" })
	name(1)
	name(1)
	expectEqual(t, calls, 2)`,
        },
        {
          label: "Keeps two functions apart",
          code: `double := remember(func(n int) int { return n * 2 })
	triple := remember(func(n int) int { return n * 3 })
	expectEqual(t, []int{double(5), triple(5), double(5)}, []int{10, 15, 10})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "wrapping-a-function",
    title: "Wrapping a function",
    steps: [
      {
        text: "`greet` is a simple function, and `Handler` is the name of its type. We want to change what it does, without changing its code.",
        code: `package main

import "fmt"

type Handler func(name string) string

func greet(name string) string {
	return "Hello, " + name
}

func main() {
	fmt.Println(greet("Ada"))
}`,
        focus: [5, 7, 8, 9],
        seconds: 9,
      },
      {
        text: "`loud` gets a handler and returns a new one. The new one calls the old one, and adds something to the result. Now it prints “Hello, Ada!”.",
        code: `package main

import "fmt"

type Handler func(name string) string

func greet(name string) string {
	return "Hello, " + name
}

func loud(next Handler) Handler {
	return func(name string) string {
		return next(name) + "!"
	}
}

func main() {
	handle := loud(greet)
	fmt.Println(handle("Ada"))
}`,
        focus: [11, 12, 13, 14, 15, 18],
        seconds: 11,
      },
      {
        text: "A function that wraps another one is called a decorator. In web servers it's called middleware: one layer checks the login, another one writes a log.",
        code: `package main

import "fmt"

type Handler func(name string) string

func greet(name string) string {
	return "Hello, " + name
}

func loud(next Handler) Handler {
	return func(name string) string {
		return next(name) + "!"
	}
}

func main() {
	handle := loud(greet)
	fmt.Println(handle("Ada"))
}`,
        focus: [11, 12, 13],
        seconds: 11,
      },
      {
        text: "You can wrap as often as you like, because the result is a handler again. The layer on the outside starts first, and finishes last. This adds two marks.",
        code: `package main

import "fmt"

type Handler func(name string) string

func greet(name string) string {
	return "Hello, " + name
}

func loud(next Handler) Handler {
	return func(name string) string {
		return next(name) + "!"
	}
}

func main() {
	handle := loud(loud(greet))
	fmt.Println(handle("Ada"))
}`,
        focus: [18],
        seconds: 11,
      },
      {
        text: "A layer doesn't have to call `next`. Without a name, this one answers by itself, and `greet` never runs. That's how a login check stops a request.",
        code: `package main

import "fmt"

type Handler func(name string) string

func greet(name string) string {
	return "Hello, " + name
}

func named(next Handler) Handler {
	return func(name string) string {
		if name == "" {
			return "Who are you?"
		}
		return next(name)
	}
}

func main() {
	handle := named(greet)
	fmt.Println(handle(""))
}`,
        focus: [13, 14, 15, 16],
        seconds: 11,
      },
      {
        text: "Such a layer has a type as well: it takes a `Handler` and returns a `Handler`. With a name for it, you can put layers in a list.",
        code: `package main

import "fmt"

type Handler func(name string) string
type Middleware func(next Handler) Handler

func greet(name string) string {
	return "Hello, " + name
}

func named(next Handler) Handler {
	return func(name string) string {
		if name == "" {
			return "Who are you?"
		}
		return next(name)
	}
}

func main() {
	layers := []Middleware{named}
	handle := layers[0](greet)
	fmt.Println(handle("Ada"))
}`,
        focus: [6, 22, 23],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "layers-at-the-door",
    title: "Layers at the door",
    assignment:
      "A club has a few people at the door. Write two functions.\n\n`chain(handle, layers...)` wraps a handler in all the layers. The **first** layer is on the outside, so it's the first one to see the name. `chain(greet, a, b)` does the same as `a(b(greet))`. Without layers, you get a handler that does the same as `handle`.\n\n`onlyFor(names...)` makes a layer. If the name is on the list, it passes it on to the next layer. If not, it answers `Not on the list`, and nothing behind it runs.\n\n`slices.Contains(list, item)` can help you. It's already imported.",
    starter: `package main

import (
	"fmt"
	"slices"
)

type Handler func(name string) string
type Middleware func(next Handler) Handler

func chain(handle Handler, layers ...Middleware) Handler {
	return handle
}

func onlyFor(names ...string) Middleware {
	fmt.Println("Is Ada on the list?", slices.Contains(names, "Ada"))
	panic("todo")
}

func welcome(name string) string {
	return "Welcome, " + name
}

func main() {
	door := chain(welcome, onlyFor("Ada", "Grace"))
	fmt.Println(door("Ada"))
	fmt.Println(door("Linus"))
}
`,
    solution: `package main

import (
	"fmt"
	"slices"
)

type Handler func(name string) string
type Middleware func(next Handler) Handler

func chain(handle Handler, layers ...Middleware) Handler {
	// The last layer goes on first, so the first one ends up outside.
	for i := len(layers) - 1; i >= 0; i-- {
		handle = layers[i](handle)
	}
	return handle
}

func onlyFor(names ...string) Middleware {
	return func(next Handler) Handler {
		return func(name string) string {
			if !slices.Contains(names, name) {
				return "Not on the list"
			}
			return next(name)
		}
	}
}

func welcome(name string) string {
	return "Welcome, " + name
}

func main() {
	door := chain(welcome, onlyFor("Ada", "Grace"))
	fmt.Println(door("Ada"))
	fmt.Println(door("Linus"))
}
`,
    checks: {
      tests: [
        {
          label: "Puts the first layer on the outside",
          code: `layer := func(mark string) Middleware {
		return func(next Handler) Handler {
			return func(name string) string { return mark + next(name+mark) + mark }
		}
	}
	echo := func(name string) string { return "(" + name + ")" }
	expectEqual(t, chain(echo, layer("a"), layer("b"), layer("c"))("-"), "abc(-abc)cba")`,
        },
        {
          label: "Works without layers",
          code: `expectEqual(t, chain(welcome)("Ada"), "Welcome, Ada")`,
        },
        {
          label: "Lets in who is on the list",
          code: `door := chain(welcome, onlyFor("Ada", "Grace"))
	expectEqual(t, door("Grace"), "Welcome, Grace")
	expectEqual(t, door("Linus"), "Not on the list")
	expectEqual(t, chain(welcome, onlyFor())("Ada"), "Not on the list")`,
        },
        {
          label: "Runs nothing behind a closed door",
          code: `calls := 0
	count := func(name string) string { calls++; return name }
	door := chain(count, onlyFor("Ada", "Grace"), onlyFor("Grace"))
	expectEqual(t, []string{door("Linus"), door("Ada"), door("Grace")},
		[]string{"Not on the list", "Not on the list", "Grace"})
	expectEqual(t, calls, 1)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "functional-options",
    title: "Functional options",
    steps: [
      {
        text: "What does `true` mean in this call? You can't see it. Go has no default values for parameters, and no names in a call.",
        code: `package main

import "fmt"

type Coffee struct {
	Size string
	Milk bool
}

func newCoffee(size string, milk bool) Coffee {
	return Coffee{size, milk}
}

func main() {
	fmt.Println(newCoffee("small", true))
}`,
        focus: [10, 15],
        seconds: 9,
      },
      {
        text: "Many Go packages solve that with functions. An `Option` is a function that changes one thing about the coffee. It gets a pointer, so it changes the real one.",
        code: `package main

import "fmt"

type Coffee struct {
	Size string
	Milk bool
}

type Option func(*Coffee)

func withMilk(c *Coffee) { c.Milk = true }

func newCoffee(size string, milk bool) Coffee {
	return Coffee{size, milk}
}

func main() {
	fmt.Println(newCoffee("small", true))
}`,
        focus: [10, 12],
        seconds: 12,
      },
      {
        text: "Now `newCoffee` takes any number of options. It starts with the default values, and then lets every option change them.",
        code: `package main

import "fmt"

type Coffee struct {
	Size string
	Milk bool
}

type Option func(*Coffee)

func withMilk(c *Coffee) { c.Milk = true }

func newCoffee(options ...Option) Coffee {
	coffee := Coffee{Size: "small"}
	for _, option := range options {
		option(&coffee)
	}
	return coffee
}

func main() {
	fmt.Println(newCoffee(withMilk))
}`,
        focus: [14, 15, 16, 17, 18, 19, 23],
        seconds: 11,
      },
      {
        text: "An option with a value is a function that makes the option. The closure remembers `size` until `newCoffee` calls it.",
        code: `package main

import "fmt"

type Coffee struct {
	Size string
	Milk bool
}

type Option func(*Coffee)

func withMilk(c *Coffee) { c.Milk = true }
func withSize(size string) Option {
	return func(c *Coffee) { c.Size = size }
}

func newCoffee(options ...Option) Coffee {
	coffee := Coffee{Size: "small"}
	for _, option := range options {
		option(&coffee)
	}
	return coffee
}

func main() {
	fmt.Println(newCoffee(withMilk, withSize("large")))
}`,
        focus: [13, 14, 15, 26],
        seconds: 10,
      },
      {
        text: "The call reads like a sentence now, and without options you get the defaults. You can add a new option later, and all the calls you already have still work.",
        code: `package main

import "fmt"

type Coffee struct {
	Size string
	Milk bool
}

type Option func(*Coffee)

func withMilk(c *Coffee) { c.Milk = true }
func withSize(size string) Option {
	return func(c *Coffee) { c.Size = size }
}

func newCoffee(options ...Option) Coffee {
	coffee := Coffee{Size: "small"}
	for _, option := range options {
		option(&coffee)
	}
	return coffee
}

func main() {
	fmt.Println(newCoffee())
}`,
        focus: [18, 26],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "set-the-alarm",
    title: "Set the alarm",
    assignment:
      'Write the options for an alarm clock. This time an option can go wrong, so an `Option` returns an error.\n\n`newAlarm("07:00")` makes an alarm that snoozes for 5 minutes, with the sound `bell` and no days. The options change that:\n\n- `snooze(minutes)` sets the minutes. Below 1 is an error.\n- `silent()` makes the sound an empty text.\n- `onDays(days...)` adds days. If you use it twice, you get the days of both, in that order.\n\nOptions are applied from left to right. At the first error, `newAlarm` stops, and returns an empty `Alarm{}` with that error. The text of the error is up to you.\n\nYou can keep an option in a variable, and use it for several alarms. Those alarms must not share their list of days.',
    starter: `package main

import "fmt"

type Alarm struct {
	Time   string
	Snooze int
	Sound  string
	Days   []string
}

type Option func(*Alarm) error

func snooze(minutes int) Option {
	panic("todo")
}

func silent() Option {
	panic("todo")
}

func onDays(days ...string) Option {
	panic("todo")
}

func newAlarm(time string, options ...Option) (Alarm, error) {
	return Alarm{Time: time}, nil
}

func main() {
	alarm, err := newAlarm("07:00")
	fmt.Printf("%+v %v\\n", alarm, err)
	alarm, err = newAlarm("09:30", snooze(10), onDays("Sat", "Sun"))
	fmt.Printf("%+v %v\\n", alarm, err)
}
`,
    solution: `package main

import "fmt"

type Alarm struct {
	Time   string
	Snooze int
	Sound  string
	Days   []string
}

type Option func(*Alarm) error

func snooze(minutes int) Option {
	return func(a *Alarm) error {
		if minutes < 1 {
			return fmt.Errorf("can't snooze for %d minutes", minutes)
		}
		a.Snooze = minutes
		return nil
	}
}

func silent() Option {
	return func(a *Alarm) error {
		a.Sound = ""
		return nil
	}
}

func onDays(days ...string) Option {
	return func(a *Alarm) error {
		a.Days = append(a.Days, days...)
		return nil
	}
}

func newAlarm(time string, options ...Option) (Alarm, error) {
	alarm := Alarm{Time: time, Snooze: 5, Sound: "bell"}
	for _, option := range options {
		if err := option(&alarm); err != nil {
			return Alarm{}, err
		}
	}
	return alarm, nil
}

func main() {
	alarm, err := newAlarm("07:00")
	fmt.Printf("%+v %v\\n", alarm, err)
	alarm, err = newAlarm("09:30", snooze(10), onDays("Sat", "Sun"))
	fmt.Printf("%+v %v\\n", alarm, err)
}
`,
    checks: {
      tests: [
        {
          label: "Has the right defaults",
          code: `got, err := newAlarm("07:00")
	expect(t, err == nil, "Without options there should be no error")
	expect(t, len(got.Days) == 0, "Without onDays there should be no days")
	got.Days = nil
	expectEqual(t, got, Alarm{Time: "07:00", Snooze: 5, Sound: "bell"})`,
        },
        {
          label: "Applies all the options",
          code: `got, err := newAlarm("09:30", onDays("Sat"), snooze(1), silent(), onDays("Sun", "Mon"))
	expect(t, err == nil, "These options are all right, so there should be no error")
	expectEqual(t, got, Alarm{"09:30", 1, "", []string{"Sat", "Sun", "Mon"}})
	got, _ = newAlarm("09:30", snooze(10), snooze(3))
	expectEqual(t, got.Snooze, 3)`,
        },
        {
          label: "Stops at the first error",
          code: `later := false
	option := func(*Alarm) error { later = true; return nil }
	got, err := newAlarm("07:00", silent(), snooze(0), option)
	expect(t, err != nil, "Snoozing for 0 minutes should give an error")
	expectEqual(t, got, Alarm{})
	expect(t, !later, "An option after the error still ran")
	_, err = newAlarm("07:00", snooze(-5), snooze(5))
	expect(t, err != nil, "A good option after a wrong one shouldn't hide the error")`,
        },
        {
          label: "Can use an option for several alarms",
          code: `weekend := onDays("Sat", "Sun")
	one, _ := newAlarm("09:00", weekend)
	one.Days[0] = "Tue"
	two, _ := newAlarm("10:00", weekend)
	expectEqual(t, two.Days, []string{"Sat", "Sun"})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "your-own-range-loop",
    title: "Your own range loop",
    steps: [
      {
        text: "You can `range` over a slice, a map or a number, but also over a function. This one gives you 3, 2 and 1. It's called an iterator.",
        code: `package main

import "fmt"

func countdown(yield func(int) bool) {
	yield(3)
	yield(2)
	yield(1)
}

func main() {
	for n := range countdown {
		fmt.Println(n)
	}
}`,
        focus: [5, 6, 7, 8, 12],
        seconds: 10,
      },
      {
        text: "Go turns the body of your loop into a function, and passes it as `yield`. So each time `countdown` calls `yield`, the loop does one round.",
        code: `package main

import "fmt"

func countdown(yield func(int) bool) {
	yield(3)
	yield(2)
	yield(1)
}

func main() {
	for n := range countdown {
		fmt.Println(n)
	}
}`,
        focus: [6, 12, 13, 14],
        seconds: 10,
      },
      {
        text: "To start at any number, we write a function that returns the iterator. It's a closure, so it remembers `from`. JavaScript has `function*` for this.",
        code: `package main

import "fmt"

func countdown(from int) func(yield func(int) bool) {
	return func(yield func(int) bool) {
		for n := from; n > 0; n-- {
			yield(n)
		}
	}
}

func main() {
	for n := range countdown(5) {
		fmt.Println(n)
	}
}`,
        focus: [5, 6, 7, 8, 14],
        seconds: 11,
      },
      {
        text: "That type is long, so the `iter` package has a name for it: `iter.Seq[int]`, a sequence of `int`. It's exactly the same type.",
        code: `package main

import (
	"fmt"
	"iter"
)

func countdown(from int) iter.Seq[int] {
	return func(yield func(int) bool) {
		for n := from; n > 0; n-- {
			yield(n)
		}
	}
}

func main() {
	for n := range countdown(5) {
		fmt.Println(n)
	}
}`,
        focus: [5, 8],
        seconds: 9,
      },
      {
        text: "The loop can stop early, with `break` or `return`. Then `yield` returns false, and the iterator has to stop too. If it calls `yield` again, the program panics.",
        code: `package main

import (
	"fmt"
	"iter"
)

func countdown(from int) iter.Seq[int] {
	return func(yield func(int) bool) {
		for n := from; n > 0; n-- {
			if !yield(n) {
				return
			}
		}
	}
}

func main() {
	for n := range countdown(5) {
		fmt.Println(n)
	}
}`,
        focus: [11, 12, 13],
        seconds: 12,
      },
      {
        text: "Now you can safely stop halfway. This prints 5 and 4. So always check what `yield` returns, also if your own loop never stops early.",
        code: `package main

import (
	"fmt"
	"iter"
)

func countdown(from int) iter.Seq[int] {
	return func(yield func(int) bool) {
		for n := from; n > 0; n-- {
			if !yield(n) {
				return
			}
		}
	}
}

func main() {
	for n := range countdown(5) {
		if n == 3 {
			break
		}
		fmt.Println(n)
	}
}`,
        focus: [11, 20, 21, 22],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "on-repeat",
    title: "On repeat",
    assignment:
      "Write `onRepeat`. It returns an iterator over a playlist that never ends: after the last song, it starts again with the first.\n\nFor the songs `a` and `b`, a loop gets `a`, `b`, `a`, `b`, `a` and so on, until the loop itself stops.\n\n- It works for a list of any type.\n- An empty list gives no values at all. The loop just ends.\n- When the loop stops, the iterator has to stop as well.",
    starter: `package main

import (
	"fmt"
	"iter"
)

func onRepeat[T any](list []T) iter.Seq[T] {
	return func(yield func(T) bool) {
		// Your code here.
	}
}

func main() {
	played := 0
	for song := range onRepeat([]string{"a", "b"}) {
		fmt.Println(song)
		played++
		if played == 5 {
			break
		}
	}
}
`,
    solution: `package main

import (
	"fmt"
	"iter"
)

func onRepeat[T any](list []T) iter.Seq[T] {
	return func(yield func(T) bool) {
		for len(list) > 0 {
			for _, item := range list {
				if !yield(item) {
					return
				}
			}
		}
	}
}

func main() {
	played := 0
	for song := range onRepeat([]string{"a", "b"}) {
		fmt.Println(song)
		played++
		if played == 5 {
			break
		}
	}
}
`,
    checks: {
      tests: [
        {
          label: "Starts again after the last one",
          code: `var got []int
	for n := range onRepeat([]int{1, 2, 3}) {
		got = append(got, n)
		if len(got) == 7 {
			break
		}
	}
	expectEqual(t, got, []int{1, 2, 3, 1, 2, 3, 1})`,
        },
        {
          label: "Stops when the loop stops",
          code: `for stop := 1; stop <= 4; stop++ {
		count := 0
		for range onRepeat([]string{"a", "b"}) {
			count++
			if count == stop {
				break
			}
		}
		expectEqual(t, count, stop)
	}`,
        },
        {
          label: "Gives nothing for an empty list",
          code: `done := make(chan bool, 1)
	go func() {
		for range onRepeat([]int{}) {
		}
		done <- true
	}()
	select {
	case <-done:
	case <-time.After(time.Second):
		t.Fatal("The loop never ends for an empty list")
	}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "pairs-and-collecting",
    title: "Pairs and collecting",
    steps: [
      {
        text: "The standard library is full of iterators. `maps.Keys` doesn't return a slice, but an `iter.Seq`. `slices.Collect` makes a slice of it. This prints 2.",
        code: `package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	menu := map[string]int{"tea": 2, "cake": 4}
	names := slices.Collect(maps.Keys(menu))
	fmt.Println(len(names))
}`,
        focus: [11],
        seconds: 11,
      },
      {
        text: "The order of a map is different every time. `slices.Sorted` collects the values and sorts them, so this always prints cake first.",
        code: `package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	menu := map[string]int{"tea": 2, "cake": 4}
	names := slices.Sorted(maps.Keys(menu))
	fmt.Println(names)
}`,
        focus: [11, 12],
        seconds: 10,
      },
      {
        text: "An iterator can also give two values per round, like `range` over a map does. That's an `iter.Seq2`, and its `yield` takes two values.",
        code: `package main

import (
	"fmt"
	"iter"
	"maps"
	"slices"
)

func sorted(menu map[string]int) iter.Seq2[string, int] {
	return func(yield func(string, int) bool) {
		for _, name := range slices.Sorted(maps.Keys(menu)) {
			if !yield(name, menu[name]) {
				return
			}
		}
	}
}

func main() {
	menu := map[string]int{"tea": 2, "cake": 4}
	fmt.Println(slices.Sorted(maps.Keys(menu)))
}`,
        focus: [10, 11, 13],
        seconds: 12,
      },
      {
        text: "Now a loop goes through the map in alphabetical order. The one who writes the loop doesn't see how, and that's the point of an iterator.",
        code: `package main

import (
	"fmt"
	"iter"
	"maps"
	"slices"
)

func sorted(menu map[string]int) iter.Seq2[string, int] {
	return func(yield func(string, int) bool) {
		for _, name := range slices.Sorted(maps.Keys(menu)) {
			if !yield(name, menu[name]) {
				return
			}
		}
	}
}

func main() {
	menu := map[string]int{"tea": 2, "cake": 4}
	for name, price := range sorted(menu) {
		fmt.Println(name, price)
	}
}`,
        focus: [22, 23, 24],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "new-prices",
    title: "New prices",
    assignment:
      'A shop compares its price list with the one from last week. Write `changes`, which returns an iterator over everything that is different.\n\nEach round gives the name of a product, and how much its price went up. If it went down, that number is negative. The names are in alphabetical order.\n\n- A product with the same price is skipped.\n- For a product that is new, the old price counts as 0.\n- For a product that is gone, the new price counts as 0.\n\nFrom `{"tea": 2, "cake": 4, "milk": 1}` to `{"tea": 3, "cake": 4, "soup": 5}` you get `milk -1`, `soup 5` and `tea 1`.\n\nThe maps must not change. You need `maps` and `slices`, so import those as well.',
    starter: `package main

import (
	"fmt"
	"iter"
)

func changes(before, after map[string]int) iter.Seq2[string, int] {
	return func(yield func(string, int) bool) {
		// Your code here.
	}
}

func main() {
	before := map[string]int{"tea": 2, "cake": 4, "milk": 1}
	after := map[string]int{"tea": 3, "cake": 4, "soup": 5}
	for name, change := range changes(before, after) {
		fmt.Println(name, change)
	}
}
`,
    solution: `package main

import (
	"fmt"
	"iter"
	"maps"
	"slices"
)

func changes(before, after map[string]int) iter.Seq2[string, int] {
	return func(yield func(string, int) bool) {
		difference := map[string]int{}
		for name, price := range after {
			difference[name] += price
		}
		for name, price := range before {
			difference[name] -= price
		}
		for _, name := range slices.Sorted(maps.Keys(difference)) {
			change := difference[name]
			if change != 0 && !yield(name, change) {
				return
			}
		}
	}
}

func main() {
	before := map[string]int{"tea": 2, "cake": 4, "milk": 1}
	after := map[string]int{"tea": 3, "cake": 4, "soup": 5}
	for name, change := range changes(before, after) {
		fmt.Println(name, change)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Finds the changes, in alphabetical order",
          code: `before := map[string]int{"tea": 2, "cake": 4, "milk": 1, "bread": 3}
	after := map[string]int{"tea": 3, "cake": 4, "soup": 5, "bread": 1}
	for range 20 {
		var got []string
		for name, change := range changes(before, after) {
			got = append(got, fmt.Sprint(name, " ", change))
		}
		expectEqual(t, got, []string{"bread -2", "milk -1", "soup 5", "tea 1"})
	}`,
        },
        {
          label: "Gives nothing if nothing changed",
          code: `list := map[string]int{"tea": 2, "cake": 4}
	for name := range changes(list, maps.Clone(list)) {
		t.Fatalf("Got %s, but that didn't change", name)
	}`,
        },
        {
          label: "Stops when the loop stops",
          code: `rounds := 0
	for range changes(nil, map[string]int{"a": 1, "b": 2, "c": 3}) {
		rounds++
		break
	}
	expectEqual(t, rounds, 1)`,
        },
        {
          label: "Leaves the maps as they are",
          code: `before, after := map[string]int{"a": 1, "b": 1}, map[string]int{"b": 2, "c": 3}
	for range changes(before, after) {
	}
	expectEqual(t, before, map[string]int{"a": 1, "b": 1})
	expectEqual(t, after, map[string]int{"b": 2, "c": 3})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "lazy-chains",
    title: "Lazy chains",
    steps: [
      {
        text: "This iterator never ends by itself. That's fine, because it only makes the next number when the loop asks for it. This prints 1, 2 and 3.",
        code: `package main

import "fmt"

func count(yield func(int) bool) {
	for n := 1; yield(n); n++ {
	}
}

func main() {
	for n := range count {
		if n > 3 {
			break
		}
		fmt.Println(n)
	}
}`,
        focus: [5, 6, 7, 12],
        seconds: 11,
      },
      {
        text: "An iterator can also use another iterator. `keep` loops over `in`, and only passes on what is `ok`. It works like `filter`, but without making a list.",
        code: `package main

import (
	"fmt"
	"iter"
)

func count(yield func(int) bool) {
	for n := 1; yield(n); n++ {
	}
}

func keep(in iter.Seq[int], ok func(int) bool) iter.Seq[int] {
	return func(yield func(int) bool) {
		for n := range in {
			if ok(n) && !yield(n) {
				return
			}
		}
	}
}

func main() {
	fmt.Println("Nothing yet")
}`,
        focus: [13, 14, 15, 16, 17],
        seconds: 12,
      },
      {
        text: "This line does no work at all. `evens` is only a function that knows what to do. That's called lazy: nothing runs until someone loops over it.",
        code: `package main

import (
	"fmt"
	"iter"
)

func count(yield func(int) bool) {
	for n := 1; yield(n); n++ {
	}
}

func keep(in iter.Seq[int], ok func(int) bool) iter.Seq[int] {
	return func(yield func(int) bool) {
		for n := range in {
			if ok(n) && !yield(n) {
				return
			}
		}
	}
}

func main() {
	evens := keep(count, func(n int) bool { return n%2 == 0 })
	fmt.Println(evens != nil)
}`,
        focus: [24],
        seconds: 11,
      },
      {
        text: "The loop asks `evens` for a number, and `evens` asks `count`. After the `break`, `yield` returns false in both, so everything stops. This prints 2 and 4.",
        code: `package main

import (
	"fmt"
	"iter"
)

func count(yield func(int) bool) {
	for n := 1; yield(n); n++ {
	}
}

func keep(in iter.Seq[int], ok func(int) bool) iter.Seq[int] {
	return func(yield func(int) bool) {
		for n := range in {
			if ok(n) && !yield(n) {
				return
			}
		}
	}
}

func main() {
	evens := keep(count, func(n int) bool { return n%2 == 0 })
	for n := range evens {
		if n > 4 {
			break
		}
		fmt.Println(n)
	}
}`,
        focus: [25, 26, 27],
        seconds: 12,
      },
      {
        text: "Never give an endless iterator to `slices.Collect`. It would keep adding numbers until the memory is full. Something in the chain has to stop.",
        code: `package main

import (
	"fmt"
	"iter"
)

func count(yield func(int) bool) {
	for n := 1; yield(n); n++ {
	}
}

func keep(in iter.Seq[int], ok func(int) bool) iter.Seq[int] {
	return func(yield func(int) bool) {
		for n := range in {
			if ok(n) && !yield(n) {
				return
			}
		}
	}
}

func main() {
	evens := keep(count, func(n int) bool { return n%2 == 0 })
	for n := range evens {
		if n > 4 {
			break
		}
		fmt.Println(n)
	}
}`,
        focus: [26, 27, 28],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "just-enough",
    title: "Just enough",
    assignment:
      "Write `take`. It returns an iterator with only the first `count` values of another one. With that, you can safely collect a part of something endless.\n\n`take(numbers, 3)` gives 1, 2 and 3. If there are fewer values, you get them all. If `count` is 0, you get nothing.\n\n- Getting a value can be slow. So never ask for more values than you need: after the last one, stop right away.\n- You can loop over the same iterator twice. If the source starts again, so does yours.",
    starter: `package main

import (
	"fmt"
	"iter"
	"slices"
)

func numbers(yield func(int) bool) {
	for n := 1; yield(n); n++ {
	}
}

func take[T any](seq iter.Seq[T], count int) iter.Seq[T] {
	return func(yield func(T) bool) {
		// Your code here.
	}
}

func main() {
	fmt.Println(slices.Collect(take(numbers, 3)))
}
`,
    solution: `package main

import (
	"fmt"
	"iter"
	"slices"
)

func numbers(yield func(int) bool) {
	for n := 1; yield(n); n++ {
	}
}

func take[T any](seq iter.Seq[T], count int) iter.Seq[T] {
	return func(yield func(T) bool) {
		if count == 0 {
			return
		}
		taken := 0
		for item := range seq {
			taken++
			if !yield(item) || taken == count {
				return
			}
		}
	}
}

func main() {
	fmt.Println(slices.Collect(take(numbers, 3)))
}
`,
    checks: {
      tests: [
        {
          label: "Takes the first values",
          code: `expectEqual(t, slices.Collect(take(numbers, 3)), []int{1, 2, 3})
	expectEqual(t, slices.Collect(take(slices.Values([]string{"a", "b"}), 1)), []string{"a"})`,
        },
        {
          label: "Works if there are fewer values",
          code: `expectEqual(t, slices.Collect(take(slices.Values([]int{4, 5}), 9)), []int{4, 5})`,
        },
        {
          label: "Never asks for too many",
          code: `asked := 0
	source := func(yield func(int) bool) {
		for {
			asked++
			if !yield(asked) {
				return
			}
		}
	}
	slices.Collect(take(source, 3))
	expectEqual(t, asked, 3)
	asked = 0
	got := slices.Collect(take(source, 0))
	expect(t, len(got) == 0 && asked == 0, "Taking 0 values should not ask for any")`,
        },
        {
          label: "Works twice, and stops when the loop stops",
          code: `first := take(numbers, 3)
	for n := range first {
		if n == 2 {
			break
		}
	}
	expectEqual(t, slices.Collect(first), []int{1, 2, 3})
	expectEqual(t, slices.Collect(first), []int{1, 2, 3})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "search-the-log",
    title: "Search the log",
    assignment:
      "The last one, with options and iterators together. Log files can be huge, so you want to read only the lines that you need.\n\nWrite `search`. It gets an iterator over lines, and returns an iterator over the lines that match, each with its number. The first line of the log is number 1, and lines that don't match count too.\n\nWrite these options:\n\n- `containing(word)`: only lines with that word in it.\n- `without(word)`: only lines without it.\n- `atMost(count)`: stop after that many results. `count` is at least 1.\n\nYou can use `containing` and `without` more than once, and then a line has to match **all** of them. Without options, every line matches.\n\n- Calling `search` reads nothing. Reading starts with the loop.\n- After the last result of `atMost`, no more lines are read.\n- You can loop over the result again, and get the same answer.\n\n`Option` is a function that changes `settings`. You decide what is in there. `strings.Contains(line, word)` looks for a word, so import `strings`.",
    starter: `package main

import (
	"fmt"
	"iter"
	"slices"
)

type settings struct {
}

type Option func(*settings)

func containing(word string) Option {
	panic("todo")
}

func without(word string) Option {
	panic("todo")
}

func atMost(count int) Option {
	panic("todo")
}

func search(lines iter.Seq[string], options ...Option) iter.Seq2[int, string] {
	panic("todo")
}

func main() {
	log := slices.Values([]string{
		"start", "error: disk", "error: test", "saved", "error: net",
	})
	found := search(log, containing("error"), without("test"), atMost(2))
	for number, line := range found {
		fmt.Println(number, line)
	}
}
`,
    solution: `package main

import (
	"fmt"
	"iter"
	"slices"
	"strings"
)

type settings struct {
	// A line has to pass all of these.
	tests []func(string) bool
	// 0 means no limit.
	limit int
}

func (s settings) match(line string) bool {
	for _, test := range s.tests {
		if !test(line) {
			return false
		}
	}
	return true
}

type Option func(*settings)

func containing(word string) Option {
	return func(s *settings) {
		s.tests = append(s.tests, func(line string) bool {
			return strings.Contains(line, word)
		})
	}
}

func without(word string) Option {
	return func(s *settings) {
		s.tests = append(s.tests, func(line string) bool {
			return !strings.Contains(line, word)
		})
	}
}

func atMost(count int) Option {
	return func(s *settings) { s.limit = count }
}

func search(lines iter.Seq[string], options ...Option) iter.Seq2[int, string] {
	var s settings
	for _, option := range options {
		option(&s)
	}
	return func(yield func(int, string) bool) {
		number, found := 0, 0
		for line := range lines {
			number++
			if !s.match(line) {
				continue
			}
			found++
			if !yield(number, line) || found == s.limit {
				return
			}
		}
	}
}

func main() {
	log := slices.Values([]string{
		"start", "error: disk", "error: test", "saved", "error: net",
	})
	found := search(log, containing("error"), without("test"), atMost(2))
	for number, line := range found {
		fmt.Println(number, line)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Gives every line a number",
          code: `log := slices.Values([]string{"start", "saved", "stop"})
	expectEqual(t, maps.Collect(search(log)), map[int]string{1: "start", 2: "saved", 3: "stop"})`,
        },
        {
          label: "Matches all the words",
          code: `log := slices.Values([]string{"red car", "red bike", "blue car", "old red car", "red car sold"})
	expectEqual(t, maps.Collect(search(log, containing("red"), containing("car"))),
		map[int]string{1: "red car", 4: "old red car", 5: "red car sold"})
	expectEqual(t, maps.Collect(search(log, without("old"), containing("red"), without("bike"))),
		map[int]string{1: "red car"})`,
        },
        {
          label: "Reads no more lines than it needs",
          code: `read := 0
	log := func(yield func(string) bool) {
		for {
			read++
			if !yield(fmt.Sprint("line ", read)) {
				return
			}
		}
	}
	found := search(log, containing("2"), atMost(2))
	expect(t, read == 0, "Only calling search already read some lines")
	expectEqual(t, maps.Collect(found), map[int]string{2: "line 2", 12: "line 12"})
	expectEqual(t, read, 12)`,
        },
        {
          label: "Stops when the loop stops",
          code: `var got []int
	for number := range search(slices.Values([]string{"a", "b", "ab", "a"}), containing("a")) {
		got = append(got, number)
		if number == 3 {
			break
		}
	}
	expectEqual(t, got, []int{1, 3})`,
        },
        {
          label: "Gives the same answer twice",
          code: `found := search(slices.Values([]string{"a", "b", "a", "a"}), containing("a"), atMost(2))
	want := map[int]string{1: "a", 3: "a"}
	expectEqual(t, maps.Collect(found), want)
	expectEqual(t, maps.Collect(found), want)`,
        },
      ],
    },
  },
]
