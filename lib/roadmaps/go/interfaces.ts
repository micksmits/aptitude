import type { Item } from "@/lib/roadmaps/types"

export const interfaces: Item[] = [
  {
    kind: "lesson",
    slug: "a-list-of-methods",
    title: "A list of methods",
    steps: [
      {
        text: "A book has a method that tells you its price, in cents. That's nothing new yet.",
        code: `package main

import "fmt"

type Book struct{ Pages int }

func (b Book) Price() int { return b.Pages * 5 }

func main() {
	fmt.Println(Book{200}.Price())
}`,
        focus: [5, 7, 10],
        seconds: 8,
      },
      {
        text: "An interface is a list of methods. Every type that has a `Price` method like this one is a `Priced`.",
        code: `package main

import "fmt"

type Priced interface {
	Price() int
}

type Book struct{ Pages int }

func (b Book) Price() int { return b.Pages * 5 }

func main() {
	var item Priced = Book{200}
	fmt.Println(item.Price())
}`,
        focus: [5, 6, 7, 14],
        seconds: 9,
      },
      {
        text: "`Book` doesn't say that it's a `Priced`. There is no `implements`, as in PHP. It has the right method, so it fits. TypeScript works like that too.",
        code: `package main

import "fmt"

type Priced interface {
	Price() int
}

type Book struct{ Pages int }

func (b Book) Price() int { return b.Pages * 5 }

func main() {
	var item Priced = Book{200}
	fmt.Println(item.Price())
}`,
        focus: [9, 11, 14],
        seconds: 11,
      },
      {
        text: "Now one function can work with books, coffee, and types that don't exist yet. It only knows that there is a price.",
        code: `package main

import "fmt"

type Priced interface {
	Price() int
}

type Book struct{ Pages int }
type Coffee struct{}

func (b Book) Price() int   { return b.Pages * 5 }
func (c Coffee) Price() int { return 350 }

func show(item Priced) {
	fmt.Println(item.Price(), "cents")
}

func main() {
	show(Book{200})
	show(Coffee{})
}`,
        focus: [10, 13, 15, 16, 20, 21],
        seconds: 10,
      },
      {
        text: "But that's also all it knows. Not every `Priced` has pages, so this doesn't compile.",
        code: `package main

import "fmt"

type Priced interface {
	Price() int
}

type Book struct{ Pages int }
type Coffee struct{}

func (b Book) Price() int   { return b.Pages * 5 }
func (c Coffee) Price() int { return 350 }

func show(item Priced) {
	fmt.Println(item.Pages, "pages")
}

func main() {
	show(Book{200})
	show(Coffee{})
}`,
        focus: [15, 16],
        seconds: 8,
        fails: true,
      },
      {
        text: "Different types also fit in one slice, if they have an interface in common. Together, this is 1350.",
        code: `package main

import "fmt"

type Priced interface {
	Price() int
}

type Book struct{ Pages int }
type Coffee struct{}

func (b Book) Price() int   { return b.Pages * 5 }
func (c Coffee) Price() int { return 350 }

func main() {
	total := 0
	for _, item := range []Priced{Book{200}, Coffee{}} {
		total += item.Price()
	}
	fmt.Println(total)
}`,
        focus: [17, 18],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "it-almost-fits",
    title: "It almost fits",
    assignment:
      "A gardener wants to know how much ground there is to cover, in square meters. Lawns and ponds should both be an `Area`, but this doesn't compile.\n\nRun it, and read why each type doesn't fit. Fix the two types. Leave the interface and `total` as they are.\n\nThe lawn of 4 by 5 and the pond of 3 by 3 are 29 square meters together.",
    starter: `package main

import "fmt"

type Area interface {
	Area() float64
}

type Lawn struct{ Width, Length float64 }

func (l Lawn) Area() int {
	return int(l.Width * l.Length)
}

type Pond struct{ Side float64 }

func (p Pond) area() float64 {
	return p.Side * p.Side
}

func main() {
	fmt.Println(total([]Area{Lawn{4, 5}, Pond{3}}))
}

func total(garden []Area) float64 {
	sum := 0.0
	for _, part := range garden {
		sum += part.Area()
	}
	return sum
}
`,
    solution: `package main

import "fmt"

type Area interface {
	Area() float64
}

type Lawn struct{ Width, Length float64 }

func (l Lawn) Area() float64 {
	return l.Width * l.Length
}

type Pond struct{ Side float64 }

func (p Pond) Area() float64 {
	return p.Side * p.Side
}

func main() {
	fmt.Println(total([]Area{Lawn{4, 5}, Pond{3}}))
}

func total(garden []Area) float64 {
	sum := 0.0
	for _, part := range garden {
		sum += part.Area()
	}
	return sum
}
`,
    checks: {
      tests: [
        {
          label: "Adds a lawn and a pond",
          code: `expectEqual(t, total([]Area{Lawn{4, 5}, Pond{3}}), 29.0)`,
        },
        {
          label: "Keeps what comes after the decimal point",
          code: `expectEqual(t, Lawn{2.5, 1.5}.Area(), 3.75)
	expectEqual(t, Pond{1.5}.Area(), 2.25)`,
        },
        {
          label: "Works without a garden",
          code: `expectEqual(t, total(nil), 0.0)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-biggest-package",
    title: "The biggest package",
    assignment:
      "A courier wants to load the biggest package first, but a `Tube` isn't an `Item` yet. Make it fit. Its volume is `3 * Radius * Radius * Length`, which is close enough for a courier.\n\nThen write `biggest`. It returns the item with the largest `Volume()`.\n\n- If two are equally big, return the first of them.\n- If there are no items, return `nil`. An interface can be `nil` too: then there is nothing in it.\n\nA volume is never negative, but it can be 0, for a letter.",
    starter: `package main

import "fmt"

type Item interface {
	Volume() int
}

type Box struct{ Width, Height, Depth int }

func (b Box) Volume() int { return b.Width * b.Height * b.Depth }

type Letter struct{ To string }

func (l Letter) Volume() int { return 0 }

type Tube struct{ Radius, Length int }

func main() {
	fmt.Println(biggest([]Item{Letter{"Ada"}, Box{2, 3, 4}, Tube{2, 5}}))
}

func biggest(items []Item) Item {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Item interface {
	Volume() int
}

type Box struct{ Width, Height, Depth int }

func (b Box) Volume() int { return b.Width * b.Height * b.Depth }

type Letter struct{ To string }

func (l Letter) Volume() int { return 0 }

type Tube struct{ Radius, Length int }

func (t Tube) Volume() int { return 3 * t.Radius * t.Radius * t.Length }

func main() {
	fmt.Println(biggest([]Item{Letter{"Ada"}, Box{2, 3, 4}, Tube{2, 5}}))
}

func biggest(items []Item) Item {
	var winner Item
	for _, item := range items {
		if winner == nil || item.Volume() > winner.Volume() {
			winner = item
		}
	}
	return winner
}
`,
    checks: {
      tests: [
        {
          label: "Finds the biggest item",
          code: `expectEqual(t, biggest([]Item{Letter{"Ada"}, Box{2, 3, 4}, Box{1, 1, 1}}), Item(Box{2, 3, 4}))`,
        },
        {
          label: "Works with tubes",
          code: `expectEqual(t, biggest([]Item{Box{2, 3, 4}, Tube{2, 5}}), Item(Tube{2, 5}))
	expectEqual(t, Item(Tube{1, 10}).Volume(), 30)`,
        },
        {
          label: "Picks the first if two are equally big",
          code: `expectEqual(t, biggest([]Item{Box{1, 2, 3}, Box{3, 2, 1}}), Item(Box{1, 2, 3}))`,
        },
        {
          label: "Finds a letter if there is nothing else",
          code: `expectEqual(t, biggest([]Item{Letter{"Ada"}, Letter{"Linus"}}), Item(Letter{"Ada"}))`,
        },
        {
          label: "Returns nil without items",
          code: `expect(t, biggest(nil) == nil, "There are no items, so it should be nil")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "printing-your-types",
    title: "Printing your types",
    steps: [
      {
        text: "This prints 21, and nobody knows what that means. `Println` only sees a number.",
        code: `package main

import "fmt"

type Celsius int

func main() {
	var outside Celsius = 21
	fmt.Println(outside)
}`,
        focus: [5, 8, 9],
        seconds: 7,
      },
      {
        text: "The package `fmt` has an interface called `Stringer`, with one method: `String() string`. If your type has it, `Println` uses it.",
        code: `package main

import "fmt"

type Celsius int

func (c Celsius) String() string {
	return fmt.Sprintf("%d °C", int(c))
}

func main() {
	var outside Celsius = 21
	fmt.Println(outside)
}`,
        focus: [7, 8, 9, 13],
        seconds: 10,
      },
      {
        text: "You didn't have to tell `fmt` about your type, and `fmt` didn't have to know it. This is why interfaces in Go are so useful.",
        code: `package main

import "fmt"

type Celsius int

func (c Celsius) String() string {
	return fmt.Sprintf("%d °C", int(c))
}

func main() {
	var outside fmt.Stringer = Celsius(21)
	fmt.Println(outside)
}`,
        focus: [7, 12],
        seconds: 10,
      },
      {
        text: "It also works inside a slice, and with `%v` and `%s`. With `%d` you still get the plain number.",
        code: `package main

import "fmt"

type Celsius int

func (c Celsius) String() string {
	return fmt.Sprintf("%d °C", int(c))
}

func main() {
	week := []Celsius{21, 19, 24}
	fmt.Println(week)
	fmt.Printf("%v or %d\\n", week[0], week[0])
}`,
        focus: [12, 13, 14],
        seconds: 9,
      },
      {
        text: "One trap: don't print `c` with `%v` inside its own `String`. That calls `String` again, and again, until the program crashes. So turn it into an `int` first.",
        code: `package main

import "fmt"

type Celsius int

func (c Celsius) String() string {
	return fmt.Sprintf("%v °C", int(c))
}

func main() {
	week := []Celsius{21, 19, 24}
	fmt.Println(week)
	fmt.Printf("%v or %d\\n", week[0], week[0])
}`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "Most interfaces in Go are this small. With one method, the name often ends in `er`. The fewer methods you ask for, the more types fit.",
        code: `package main

import "fmt"

type Celsius int

func (c Celsius) String() string {
	return fmt.Sprintf("%v °C", int(c))
}

func main() {
	var outside fmt.Stringer = Celsius(21)
	fmt.Println(outside)
}`,
        focus: [12],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "show-your-cards",
    title: "Show your cards",
    assignment:
      "In a card game, `fmt.Println(hand)` shows numbers and letters that nobody understands. Give both types a `String` method.\n\nA `Card` shows its value and its suit, like `7♥`. Four values are shown as a letter: 1 is `A`, 11 is `J`, 12 is `Q` and 13 is `K`. The value is always from 1 to 13.\n\nA `Hand` shows its cards with a space in between, like `A♠ 10♥ K♣`. An empty hand is `(no cards)`.",
    starter: `package main

import "fmt"

type Card struct {
	Value int
	Suit  string
}

type Hand []Card

func main() {
	hand := Hand{{1, "♠"}, {10, "♥"}, {13, "♣"}}
	fmt.Println(hand[0])
	fmt.Println(hand)
	fmt.Println(Hand{})
}
`,
    solution: `package main

import "fmt"

type Card struct {
	Value int
	Suit  string
}

type Hand []Card

func (c Card) String() string {
	switch c.Value {
	case 1:
		return "A" + c.Suit
	case 11:
		return "J" + c.Suit
	case 12:
		return "Q" + c.Suit
	case 13:
		return "K" + c.Suit
	}
	return fmt.Sprintf("%d%s", c.Value, c.Suit)
}

func (h Hand) String() string {
	if len(h) == 0 {
		return "(no cards)"
	}
	text := h[0].String()
	for _, card := range h[1:] {
		text += " " + card.String()
	}
	return text
}

func main() {
	hand := Hand{{1, "♠"}, {10, "♥"}, {13, "♣"}}
	fmt.Println(hand[0])
	fmt.Println(hand)
	fmt.Println(Hand{})
}
`,
    checks: {
      tests: [
        {
          label: "Shows cards with a number",
          code: `expectEqual(t, fmt.Sprint(Card{7, "♥"}), "7♥")
	expectEqual(t, fmt.Sprint(Card{2, "♠"}), "2♠")
	expectEqual(t, fmt.Sprint(Card{10, "♦"}), "10♦")`,
        },
        {
          label: "Shows cards with a letter",
          code: `expectEqual(t, fmt.Sprint(Card{1, "♥"}), "A♥")
	expectEqual(t, fmt.Sprint(Card{11, "♠"}), "J♠")
	expectEqual(t, fmt.Sprint(Card{12, "♦"}), "Q♦")
	expectEqual(t, fmt.Sprint(Card{13, "♣"}), "K♣")`,
        },
        {
          label: "Shows a hand",
          code: `expectEqual(t, fmt.Sprint(Hand{{1, "♠"}, {10, "♥"}, {13, "♣"}}), "A♠ 10♥ K♣")
	expectEqual(t, fmt.Sprint(Hand{{7, "♥"}}), "7♥")`,
        },
        {
          label: "Shows an empty hand",
          code: `expectEqual(t, fmt.Sprint(Hand{}), "(no cards)")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "what-is-inside",
    title: "What is inside",
    steps: [
      {
        text: "An interface without methods asks for nothing, so every value fits. It's called `any`. In TypeScript, `unknown` comes closest.",
        code: `package main

import "fmt"

func main() {
	var value any = "hello"
	fmt.Println(value)
	value = 42
	fmt.Println(value)
}`,
        focus: [6, 8],
        seconds: 9,
      },
      {
        text: "But you can't do much with it. Go doesn't know that there's a number inside, so this doesn't compile.",
        code: `package main

import "fmt"

func main() {
	var value any = 42
	fmt.Println(value + 1)
}`,
        focus: [7],
        seconds: 8,
        fails: true,
      },
      {
        text: "With a type assertion you say what's in it. `value.(int)` gives you the `int`, and you can calculate again.",
        code: `package main

import "fmt"

func main() {
	var value any = 42
	number := value.(int)
	fmt.Println(number + 1)
}`,
        focus: [7, 8],
        seconds: 9,
      },
      {
        text: "If you're wrong, the program panics. So ask for a second result: `ok` tells you if it was right. Here it's false, and `number` is 0.",
        code: `package main

import "fmt"

func main() {
	var value any = "hello"
	number, ok := value.(int)
	fmt.Println(number, ok)
}`,
        focus: [6, 7, 8],
        seconds: 10,
      },
      {
        text: "To try a few types, there is the type switch. In each case, `v` has the type of that case. So here it's a string, and `len` works.",
        code: `package main

import "fmt"

func main() {
	var value any = "hello"
	switch v := value.(type) {
	case int:
		fmt.Println("a number:", v+1)
	case string:
		fmt.Println("a text of", len(v))
	}
}`,
        focus: [7, 10, 11],
        seconds: 11,
      },
      {
        text: "`case nil` is for an empty interface value. In `default` and in a case with more than one type, `v` keeps the type it had, which is `any`.",
        code: `package main

import "fmt"

func main() {
	var value any = 2.5
	switch v := value.(type) {
	case nil:
		fmt.Println("nothing")
	case int, float64:
		fmt.Println("some number:", v)
	case string:
		fmt.Println("a text of", len(v))
	default:
		fmt.Println("no idea:", v)
	}
}`,
        focus: [8, 10, 11, 14, 15],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "fill-in-the-form",
    title: "Fill in the form",
    assignment:
      'A form can have all kinds of answers. Write `show`, which turns an answer into a text for people.\n\n| Answer | Text |\n| --- | --- |\n| `nil` | `no answer` |\n| `true` and `false` | `yes` and `no` |\n| a `string` | the text itself, but `no answer` if it\'s empty |\n| an `int` | the number, like `42` |\n| a `[]string` | how many: `3 choices`, but `1 choice` for one |\n| anything else | `unknown` |\n\nAn empty list is `0 choices`. `fmt.Sprint(42)` gives you the text `"42"`.',
    starter: `package main

import "fmt"

func main() {
	answers := []any{nil, true, "Ada", 42, []string{"tea", "cake"}, 2.5}
	for _, answer := range answers {
		fmt.Println(show(answer))
	}
}

func show(answer any) string {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

func main() {
	answers := []any{nil, true, "Ada", 42, []string{"tea", "cake"}, 2.5}
	for _, answer := range answers {
		fmt.Println(show(answer))
	}
}

func show(answer any) string {
	switch a := answer.(type) {
	case nil:
		return "no answer"
	case bool:
		if a {
			return "yes"
		}
		return "no"
	case string:
		if a == "" {
			return "no answer"
		}
		return a
	case int:
		return fmt.Sprint(a)
	case []string:
		if len(a) == 1 {
			return "1 choice"
		}
		return fmt.Sprintf("%d choices", len(a))
	}
	return "unknown"
}
`,
    checks: {
      tests: [
        {
          label: "Shows texts, numbers, yes and no",
          code: `expectEqual(t, show("Ada"), "Ada")
	expectEqual(t, show(42), "42")
	expectEqual(t, show(-1), "-1")
	expectEqual(t, show(true), "yes")
	expectEqual(t, show(false), "no")`,
        },
        {
          label: "Sees when there is no answer",
          code: `expectEqual(t, show(nil), "no answer")
	expectEqual(t, show(""), "no answer")`,
        },
        {
          label: "Counts the choices",
          code: `expectEqual(t, show([]string{"tea", "cake"}), "2 choices")
	expectEqual(t, show([]string{"tea"}), "1 choice")
	expectEqual(t, show([]string{}), "0 choices")`,
        },
        {
          label: "Doesn't know the rest",
          code: `expectEqual(t, show(2.5), "unknown")
	expectEqual(t, show([]int{1}), "unknown")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "lists-in-lists",
    title: "Lists in lists",
    assignment:
      "Someone sends you a list of numbers, but there can be lists in it too, and lists in those. Write `sum`, which adds up all the numbers, however deep they are.\n\n- `[1, [2, 3], [[4]]]` is 10.\n- An `int` counts for its own value, so `sum(5)` is 5.\n- A text, `nil` and everything else counts as 0. Only add an `int`, not a `float64`.\n\nIn Go, such a list is an `[]any`: a slice where every value can have another type.",
    starter: `package main

import "fmt"

func main() {
	list := []any{1, []any{2, 3}, "four", []any{[]any{4}}}
	fmt.Println(sum(list))
}

func sum(value any) int {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

func main() {
	list := []any{1, []any{2, 3}, "four", []any{[]any{4}}}
	fmt.Println(sum(list))
}

func sum(value any) int {
	switch v := value.(type) {
	case int:
		return v
	case []any:
		total := 0
		for _, item := range v {
			total += sum(item)
		}
		return total
	}
	return 0
}
`,
    checks: {
      tests: [
        {
          label: "Adds up a simple list",
          code: `expectEqual(t, sum([]any{1, 2, 3}), 6)
	expectEqual(t, sum(5), 5)`,
        },
        {
          label: "Goes into lists, however deep",
          code: `expectEqual(t, sum([]any{1, []any{2, 3}, []any{[]any{4}}}), 10)
	expectEqual(t, sum([]any{[]any{[]any{[]any{[]any{7}}}}, -2}), 5)`,
        },
        {
          label: "Counts everything else as 0",
          code: `expectEqual(t, sum([]any{1, "2", nil, true, 2.5, []any{"x", 3}}), 4)
	expectEqual(t, sum(nil), 0)`,
        },
        {
          label: "Works with empty lists",
          code: `expectEqual(t, sum([]any{}), 0)
	expectEqual(t, sum([]any{[]any{}, 1}), 1)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "combining-interfaces",
    title: "Combining interfaces",
    steps: [
      {
        text: "Two small interfaces, and a phone with both methods. A type can fit in as many interfaces as it likes.",
        code: `package main

import "fmt"

type Caller interface{ Call() string }
type Camera interface{ Photo() string }

type Phone struct{}

func (p Phone) Call() string  { return "ring" }
func (p Phone) Photo() string { return "click" }

func main() {
	var caller Caller = Phone{}
	fmt.Println(caller.Call())
}`,
        focus: [5, 6, 10, 11],
        seconds: 9,
      },
      {
        text: "If you need both, put one interface inside another. A `SmartPhone` is everything that can call and take photos.",
        code: `package main

import "fmt"

type Caller interface{ Call() string }
type Camera interface{ Photo() string }
type SmartPhone interface {
	Caller
	Camera
}

type Phone struct{}

func (p Phone) Call() string  { return "ring" }
func (p Phone) Photo() string { return "click" }

func main() {
	var phone SmartPhone = Phone{}
	fmt.Println(phone.Call(), phone.Photo())
}`,
        focus: [7, 8, 9, 10, 18],
        seconds: 10,
      },
      {
        text: "A `SmartPhone` is also a `Caller`, because it has all its methods. So this assignment is fine. The other way around doesn't compile.",
        code: `package main

import "fmt"

type Caller interface{ Call() string }
type Camera interface{ Photo() string }
type SmartPhone interface {
	Caller
	Camera
}

type Phone struct{}

func (p Phone) Call() string  { return "ring" }
func (p Phone) Photo() string { return "click" }

func main() {
	var phone SmartPhone = Phone{}
	var caller Caller = phone
	fmt.Println(caller.Call())
}`,
        focus: [19],
        seconds: 10,
      },
      {
        text: "In a type assertion you can also name an interface. Then you ask: does the value in here have these methods too? This phone does.",
        code: `package main

import "fmt"

type Caller interface{ Call() string }
type Camera interface{ Photo() string }

type Phone struct{}

func (p Phone) Call() string  { return "ring" }
func (p Phone) Photo() string { return "click" }

func main() {
	var caller Caller = Phone{}
	if camera, ok := caller.(Camera); ok {
		fmt.Println(camera.Photo())
	}
}`,
        focus: [14, 15, 16],
        seconds: 11,
      },
      {
        text: "So a function can ask for little, and do more with values that can do more. `Println` does this: it takes `any`, and then looks for a `String` method.",
        code: `package main

import "fmt"

type Caller interface{ Call() string }
type Camera interface{ Photo() string }

type Phone struct{}

func (p Phone) Call() string  { return "ring" }
func (p Phone) Photo() string { return "click" }

func main() {
	var caller Caller = Phone{}
	if camera, ok := caller.(Camera); ok {
		fmt.Println(camera.Photo())
	}
}`,
        focus: [15, 16],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "shipping-costs",
    title: "Shipping costs",
    assignment:
      "A webshop sells things you ship, like a mug, and things you download, like an e-book. Everything in the cart has a `Price`. Only some products also have a `Weight`, in grams.\n\nWrite `checkout`. It returns the total price including shipping, in cents.\n\n- Add up all the prices.\n- Add up the weight of everything that has one. Shipping is 500 cents for every kilo you **started**: 1 to 1000 grams cost 500, and 1001 grams cost 1000.\n- With a total weight of 0, shipping is free.\n\nDon't look for `Mug` in your function. The shop will sell other products next week, so the checks have types that you don't know.",
    starter: `package main

import "fmt"

type Product interface{ Price() int }

type Mug struct{}

func (m Mug) Price() int  { return 900 }
func (m Mug) Weight() int { return 400 }

type Ebook struct{}

func (e Ebook) Price() int { return 1200 }

func main() {
	fmt.Println(checkout([]Product{Mug{}, Ebook{}}))
}

func checkout(cart []Product) int {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Product interface{ Price() int }

type Heavy interface{ Weight() int }

type Mug struct{}

func (m Mug) Price() int  { return 900 }
func (m Mug) Weight() int { return 400 }

type Ebook struct{}

func (e Ebook) Price() int { return 1200 }

func main() {
	fmt.Println(checkout([]Product{Mug{}, Ebook{}}))
}

func checkout(cart []Product) int {
	total, grams := 0, 0
	for _, product := range cart {
		total += product.Price()
		if heavy, ok := product.(Heavy); ok {
			grams += heavy.Weight()
		}
	}
	kilos := (grams + 999) / 1000
	return total + kilos*500
}
`,
    checks: {
      tests: [
        {
          label: "Adds shipping for a mug",
          code: `expectEqual(t, checkout([]Product{Mug{}}), 1400)
	expectEqual(t, checkout([]Product{Mug{}, Ebook{}}), 2600)`,
        },
        {
          label: "Ships downloads for free",
          code: `expectEqual(t, checkout([]Product{Ebook{}, Ebook{}}), 2400)
	expectEqual(t, checkout(nil), 0)`,
        },
        {
          label: "Adds the weights before it counts kilos",
          code: `expectEqual(t, checkout([]Product{Mug{}, Mug{}}), 2300)
	expectEqual(t, checkout([]Product{Mug{}, Mug{}, Mug{}}), 3700)
	expectEqual(t, checkout([]Product{Mug{}, Mug{}, Mug{}, Mug{}, Mug{}}), 5500)`,
        },
        {
          label: "Works with products it doesn't know",
          code: `type MugInABox struct {
		Mug
		Color string
	}
	type AudioBook struct{ Ebook }
	expectEqual(t, checkout([]Product{MugInABox{Color: "red"}, AudioBook{}}), 2600)
	expectEqual(t, checkout([]Product{&Mug{}}), 1400)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "pointers-that-fit",
    title: "Pointers that fit",
    steps: [
      {
        text: "`Off` changes the lamp, so it needs a pointer as receiver. Without an interface, you don't notice much of it: Go takes the address of `lamp` for you.",
        code: `package main

import "fmt"

type Lamp struct{ On bool }

func (l *Lamp) Off() { l.On = false }

func main() {
	lamp := Lamp{On: true}
	lamp.Off()
	fmt.Println(lamp.On)
}`,
        focus: [7, 11],
        seconds: 10,
      },
      {
        text: "But a `Lamp` doesn't fit in this interface. It doesn't compile: “method Off has pointer receiver”. Only a `*Lamp` has the method `Off`.",
        code: `package main

import "fmt"

type Switch interface{ Off() }
type Lamp struct{ On bool }

func (l *Lamp) Off() { l.On = false }

func main() {
	lamp := Lamp{On: true}
	var s Switch = lamp
	s.Off()
	fmt.Println(lamp.On)
}`,
        focus: [5, 8, 12],
        seconds: 10,
        fails: true,
      },
      {
        text: "That protects you. An interface holds a copy of what you put in it. `Off` would turn off the copy, and your own lamp would stay on.",
        code: `package main

import "fmt"

type Switch interface{ Off() }
type Lamp struct{ On bool }

func (l *Lamp) Off() { l.On = false }

func main() {
	lamp := Lamp{On: true}
	var s Switch = lamp
	s.Off()
	fmt.Println(lamp.On)
}`,
        focus: [12, 13],
        seconds: 10,
        fails: true,
      },
      {
        text: "With `&lamp`, the interface holds a copy of the address. That leads to your own lamp, so now it goes off and you see false.",
        code: `package main

import "fmt"

type Switch interface{ Off() }
type Lamp struct{ On bool }

func (l *Lamp) Off() { l.On = false }

func main() {
	lamp := Lamp{On: true}
	var s Switch = &lamp
	s.Off()
	fmt.Println(lamp.On)
}`,
        focus: [12, 13, 14],
        seconds: 10,
      },
      {
        text: "The other way around is no problem. `Watts` has a plain receiver, and a `*Lamp` has that method too. Go can always follow a pointer to get the value.",
        code: `package main

import "fmt"

type Meter interface{ Watts() int }
type Lamp struct{ On bool }

func (l *Lamp) Off()      { l.On = false }
func (l Lamp) Watts() int { return 8 }

func main() {
	lamp := Lamp{On: true}
	var byValue, byPointer Meter = lamp, &lamp
	fmt.Println(byValue.Watts(), byPointer.Watts())
}`,
        focus: [9, 13, 14],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "good-night",
    title: "Good night",
    assignment:
      "One button turns everything in the house off. Three things to do:\n\n- Give `Lamp` and `Heater` an `Off` method. For a lamp, `On` becomes `false`. A heater never goes off completely in winter, so its `Degrees` become 15, but only if they were higher.\n- Write `goodNight`. It turns off every device that can be turned off, and returns how many that were. It doesn't matter if a lamp was already off: it counts.\n- In `main`, `house` gets copies of the lamp and the heater. Change that line, so the real ones go off.\n\nA `Device` only has a `Name`. A smoke detector can't be turned off, and has to stay that way. Don't mention `Lamp` or `Heater` inside `goodNight`.",
    starter: `package main

import "fmt"

type Device interface{ Name() string }

type Lamp struct{ On bool }
type Heater struct{ Degrees int }
type SmokeDetector struct{}

func (l Lamp) Name() string          { return "lamp" }
func (h Heater) Name() string        { return "heater" }
func (s SmokeDetector) Name() string { return "smoke detector" }

func main() {
	lamp := Lamp{On: true}
	heater := Heater{Degrees: 21}
	house := []Device{lamp, heater, SmokeDetector{}}
	fmt.Println(goodNight(house), lamp, heater)
}

func goodNight(house []Device) int {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Device interface{ Name() string }

type Switchable interface{ Off() }

type Lamp struct{ On bool }
type Heater struct{ Degrees int }
type SmokeDetector struct{}

func (l Lamp) Name() string          { return "lamp" }
func (h Heater) Name() string        { return "heater" }
func (s SmokeDetector) Name() string { return "smoke detector" }

func (l *Lamp) Off() { l.On = false }

func (h *Heater) Off() { h.Degrees = min(h.Degrees, 15) }

func main() {
	lamp := Lamp{On: true}
	heater := Heater{Degrees: 21}
	house := []Device{&lamp, &heater, SmokeDetector{}}
	fmt.Println(goodNight(house), lamp, heater)
}

func goodNight(house []Device) int {
	count := 0
	for _, device := range house {
		if device, ok := device.(Switchable); ok {
			device.Off()
			count++
		}
	}
	return count
}
`,
    checks: {
      tests: [
        {
          label: "Turns off the real lamp",
          code: `lamp := &Lamp{On: true}
	expectEqual(t, goodNight([]Device{lamp}), 1)
	expect(t, !lamp.On, "The lamp is still on")`,
        },
        {
          label: "Turns the heater down, but never up",
          code: `warm, cold := &Heater{21}, &Heater{12}
	expectEqual(t, goodNight([]Device{warm, cold}), 2)
	expectEqual(t, warm.Degrees, 15)
	expectEqual(t, cold.Degrees, 12)`,
        },
        {
          label: "Counts only what can be turned off",
          code: `house := []Device{SmokeDetector{}, &Lamp{}, &SmokeDetector{}, &Heater{20}}
	expectEqual(t, goodNight(house), 2)
	expectEqual(t, goodNight([]Device{SmokeDetector{}}), 0)
	expectEqual(t, goodNight(nil), 0)`,
        },
        {
          label: "Works with devices it doesn't know",
          code: `type DeskLamp struct{ *Lamp }
	lamp := &Lamp{On: true}
	expectEqual(t, goodNight([]Device{DeskLamp{lamp}}), 1)
	expect(t, !lamp.On, "The desk lamp is still on")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-nil-that-isnt-nil",
    title: "A nil that isn't nil",
    steps: [
      {
        text: "An interface value has two parts inside: a type, and a value of that type. `%T` prints the type. Here it's `*main.Dog`, a pointer to a dog.",
        code: `package main

import "fmt"

type Animal interface{ Sound() string }
type Dog struct{ Name string }

func (d *Dog) Sound() string { return "woof" }

func main() {
	var animal Animal = &Dog{"Rex"}
	fmt.Printf("%T\\n", animal)
}`,
        focus: [11, 12],
        seconds: 10,
      },
      {
        text: "If you put nothing in it, both parts are empty. Only then is the interface itself equal to `nil`. This prints true.",
        code: `package main

import "fmt"

type Animal interface{ Sound() string }
type Dog struct{ Name string }

func (d *Dog) Sound() string { return "woof" }

func main() {
	var animal Animal
	fmt.Println(animal == nil)
}`,
        focus: [11, 12],
        seconds: 9,
      },
      {
        text: "Now we put a `nil` pointer in it. The value is empty, but the type isn't: it's a `*Dog`. So this prints false.",
        code: `package main

import "fmt"

type Animal interface{ Sound() string }
type Dog struct{ Name string }

func (d *Dog) Sound() string { return "woof" }

func main() {
	var dog *Dog
	var animal Animal = dog
	fmt.Println(animal == nil)
}`,
        focus: [11, 12, 13],
        seconds: 10,
      },
      {
        text: "Usually it happens like this. `find` has a `*Dog` that may be `nil`, and returns it as an `Animal`. The caller sees something that isn't `nil`.",
        code: `package main

import "fmt"

type Animal interface{ Sound() string }
type Dog struct{ Name string }

func (d *Dog) Sound() string { return "woof" }

func main() {
	fmt.Println(find() == nil)
}

func find() Animal {
	var dog *Dog
	return dog
}`,
        focus: [11, 14, 15, 16],
        seconds: 11,
      },
      {
        text: "If there's nothing to return, write `return nil`. Then both parts are empty, and the check works. This prints true.",
        code: `package main

import "fmt"

type Animal interface{ Sound() string }
type Dog struct{ Name string }

func (d *Dog) Sound() string { return "woof" }

func main() {
	fmt.Println(find() == nil)
}

func find() Animal {
	var dog *Dog
	if dog == nil {
		return nil
	}
	return dog
}`,
        focus: [11, 16, 17],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-ghost-discount",
    title: "The ghost discount",
    assignment:
      "Customers can type in a discount code. An unknown code should just give the normal price, but the program crashes.\n\n`pay` does check for `nil`, so why does it still call `Off`? Find the mistake, and fix it in `findDiscount`. Leave `pay` and the types as they are.\n\n`SUMMER` takes 500 cents off, and `WELCOME` takes 200 off.",
    starter: `package main

import "fmt"

type Discount interface{ Off() int }

type Coupon struct{ Cents int }

func (c *Coupon) Off() int { return c.Cents }

var coupons = map[string]*Coupon{
	"SUMMER":  {500},
	"WELCOME": {200},
}

func main() {
	fmt.Println(pay(2000, "SUMMER"))
	fmt.Println(pay(2000, "HELLO"))
}

func pay(price int, code string) int {
	discount := findDiscount(code)
	if discount != nil {
		price -= discount.Off()
	}
	return price
}

func findDiscount(code string) Discount {
	coupon := coupons[code]
	return coupon
}
`,
    solution: `package main

import "fmt"

type Discount interface{ Off() int }

type Coupon struct{ Cents int }

func (c *Coupon) Off() int { return c.Cents }

var coupons = map[string]*Coupon{
	"SUMMER":  {500},
	"WELCOME": {200},
}

func main() {
	fmt.Println(pay(2000, "SUMMER"))
	fmt.Println(pay(2000, "HELLO"))
}

func pay(price int, code string) int {
	discount := findDiscount(code)
	if discount != nil {
		price -= discount.Off()
	}
	return price
}

func findDiscount(code string) Discount {
	coupon, ok := coupons[code]
	if !ok {
		return nil
	}
	return coupon
}
`,
    checks: {
      tests: [
        {
          label: "Still gives the real discounts",
          code: `expectEqual(t, pay(2000, "SUMMER"), 1500)
	expectEqual(t, pay(2000, "WELCOME"), 1800)`,
        },
        {
          label: "Asks the normal price for an unknown code",
          code: `expectEqual(t, pay(2000, "HELLO"), 2000)
	expectEqual(t, pay(2000, ""), 2000)`,
        },
        {
          label: "Returns a real nil",
          code: `expect(t, findDiscount("HELLO") == nil, "findDiscount returned something that isn't nil")
	expect(t, findDiscount("SUMMER") != nil, "findDiscount returned nil for a real code")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-stand-in-for-tests",
    title: "A stand-in for tests",
    steps: [
      {
        text: "This greeting depends on the time of day. That's hard to test, because the answer is different in the morning and in the evening.",
        code: `package main

import (
	"fmt"
	"time"
)

func greet() string {
	if time.Now().Hour() < 12 {
		return "Good morning"
	}
	return "Good day"
}

func main() {
	fmt.Println(greet() != "")
}`,
        focus: [8, 9],
        seconds: 9,
      },
      {
        text: "`greet` doesn't need the real clock. It only needs something that knows the hour. So we make an interface with just that, and ask for it.",
        code: `package main

import (
	"fmt"
	"time"
)

type Clock interface{ Hour() int }

func greet(clock Clock) string {
	if clock.Hour() < 12 {
		return "Good morning"
	}
	return "Good day"
}

func main() {
	fmt.Println(greet(time.Now()) != "")
}`,
        focus: [8, 10, 11, 18],
        seconds: 11,
      },
      {
        text: "The type of `time.Now()` already has an `Hour` method, so it fits. The people who wrote it never heard of your `Clock`. You can make an interface for code that isn't yours.",
        code: `package main

import (
	"fmt"
	"time"
)

type Clock interface{ Hour() int }

func greet(clock Clock) string {
	if clock.Hour() < 12 {
		return "Good morning"
	}
	return "Good day"
}

func main() {
	fmt.Println(greet(time.Now()) != "")
}`,
        focus: [8, 18],
        seconds: 12,
      },
      {
        text: "In a test, you pass a stand-in, called a fake. This clock always says what you want, so you always know the answer.",
        code: `package main

import "fmt"

type Clock interface{ Hour() int }

func greet(clock Clock) string {
	if clock.Hour() < 12 {
		return "Good morning"
	}
	return "Good day"
}

type FakeClock int

func (f FakeClock) Hour() int { return int(f) }

func main() {
	fmt.Println(greet(FakeClock(9)))
	fmt.Println(greet(FakeClock(15)))
}`,
        focus: [14, 16, 19, 20],
        seconds: 10,
      },
      {
        text: "That leads to a well-known rule in Go: accept interfaces, return structs. Ask for as little as you need, and give back the real thing.",
        code: `package main

import "fmt"

type Clock interface{ Hour() int }

func greet(clock Clock) string {
	if clock.Hour() < 12 {
		return "Good morning"
	}
	return "Good day"
}

type FakeClock int

func (f FakeClock) Hour() int { return int(f) }

func main() {
	fmt.Println(greet(FakeClock(9)))
	fmt.Println(greet(FakeClock(15)))
}`,
        focus: [5, 7],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-fake-mailbox",
    title: "The fake mailbox",
    assignment:
      "A library emails everyone who is late with a book. You don't want to send real emails while you test that, so you make a fake.\n\n**First the fake.** Give `FakeMailer` a `Send` method, so it fits in `Mailer`. It doesn't send anything:\n\n- If the address is in `Broken`, it returns `false`, and doesn't remember anything.\n- Otherwise it adds `address: text` to `Sent`, and returns `true`.\n\n**Then `remind`.** For every loan that is more than 0 days late, it sends one email, in the order of the list: `Your book is 3 days late`, but `1 day late` for one day. It returns the names of the people whose email could **not** be sent.\n\n`remind` has to work with every `Mailer`, so it can't use the fields of your fake.",
    starter: `package main

import "fmt"

type Mailer interface {
	Send(address, text string) bool
}

type FakeMailer struct {
	Broken map[string]bool
	Sent   []string
}

type Loan struct {
	Name     string
	Address  string
	DaysLate int
}

func main() {
	loans := []Loan{{"Ada", "ada@home", 3}, {"Linus", "linus@home", 0}}
	mailer := &FakeMailer{}
	fmt.Println(remind(mailer, loans))
	fmt.Println(mailer.Sent)
}

func remind(mailer Mailer, loans []Loan) []string {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Mailer interface {
	Send(address, text string) bool
}

type FakeMailer struct {
	Broken map[string]bool
	Sent   []string
}

func (f *FakeMailer) Send(address, text string) bool {
	if f.Broken[address] {
		return false
	}
	f.Sent = append(f.Sent, address+": "+text)
	return true
}

type Loan struct {
	Name     string
	Address  string
	DaysLate int
}

func main() {
	loans := []Loan{{"Ada", "ada@home", 3}, {"Linus", "linus@home", 0}}
	mailer := &FakeMailer{}
	fmt.Println(remind(mailer, loans))
	fmt.Println(mailer.Sent)
}

func remind(mailer Mailer, loans []Loan) []string {
	var failed []string
	for _, loan := range loans {
		if loan.DaysLate <= 0 {
			continue
		}
		days := "days"
		if loan.DaysLate == 1 {
			days = "day"
		}
		text := fmt.Sprintf("Your book is %d %s late", loan.DaysLate, days)
		if !mailer.Send(loan.Address, text) {
			failed = append(failed, loan.Name)
		}
	}
	return failed
}
`,
    checks: {
      tests: [
        {
          label: "The fake remembers what you send",
          code: `fake := &FakeMailer{}
	var mailer Mailer = fake
	expect(t, mailer.Send("a@b", "hi"), "Send returned false for an address that works")
	mailer.Send("c@d", "ho")
	expectEqual(t, fake.Sent, []string{"a@b: hi", "c@d: ho"})`,
        },
        {
          label: "The fake refuses broken addresses",
          code: `fake := &FakeMailer{Broken: map[string]bool{"a@b": true}}
	var mailer Mailer = fake
	expect(t, !mailer.Send("a@b", "hi"), "Send returned true for a broken address")
	expectEqual(t, len(fake.Sent), 0)`,
        },
        {
          label: "Reminds only people who are late",
          code: `fake := &FakeMailer{}
	failed := remind(fake, []Loan{{"Ada", "ada@home", 3}, {"Linus", "linus@home", 0}, {"Grace", "grace@home", 1}, {"Alan", "alan@home", -2}})
	expectEqual(t, fake.Sent, []string{
		"ada@home: Your book is 3 days late",
		"grace@home: Your book is 1 day late",
	})
	expectEqual(t, len(failed), 0)`,
        },
        {
          label: "Returns the names of the emails that failed",
          code: `fake := &FakeMailer{Broken: map[string]bool{"ada@home": true, "alan@home": true}}
	failed := remind(fake, []Loan{{"Ada", "ada@home", 3}, {"Grace", "grace@home", 2}, {"Alan", "alan@home", 9}})
	expectEqual(t, failed, []string{"Ada", "Alan"})
	expectEqual(t, fake.Sent, []string{"grace@home: Your book is 2 days late"})`,
        },
        {
          label: "Works with another kind of mailer",
          code: `type Wrapped struct{ Mailer }
	fake := &FakeMailer{Broken: map[string]bool{"ada@home": true}}
	failed := remind(Wrapped{fake}, []Loan{{"Ada", "ada@home", 1}, {"Grace", "grace@home", 1}})
	expectEqual(t, failed, []string{"Ada"})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "a-suit-of-armor",
    title: "A suit of armor",
    assignment:
      "The last one, and the hardest. In a game, armor makes a hit less bad. Everything with a `Hit` method is `Armor`: it gets the damage, and returns what is left of it.\n\nFinish `Hit` for these four types, and give each a `String` method:\n\n| Type | What is left of the damage | Text |\n| --- | --- | --- |\n| `Shield(10)` | 10% less, rounded down | `shield 10%` |\n| `Vest(5)` | 5 less, but never below 0 | `vest 5` |\n| `Layers{...}` | every piece in turn, each gets what the one before it left | `(shield 10%, then vest 5)` |\n| `Choice{...}` | the lowest damage that any of its pieces leaves | `(shield 10% or vest 5)` |\n\n- `Layers` and `Choice` are lists of armor, and they are armor themselves. So they can be in each other, as deep as you like.\n- Without pieces in them, both leave the damage as it is. Their text is `(nothing)`.\n- A `Shield(10)` against 99 leaves 89.1, so you return 89.\n- `Armor` doesn't ask for a `String` method. A piece that doesn't have one is shown as `something`.\n\n`strings.Join(texts, \" or \")`, from the package `strings`, puts a list of texts together with something in between. For a `%` sign in `Sprintf`, write `%%`.",
    starter: `package main

import "fmt"

type Armor interface {
	Hit(damage int) int
}

type Shield int
type Vest int
type Layers []Armor
type Choice []Armor

func main() {
	armor := Choice{Vest(20), Layers{Shield(10), Vest(15)}}
	fmt.Println(armor, "leaves", armor.Hit(100))
}

func (s Shield) Hit(damage int) int { return damage }
func (v Vest) Hit(damage int) int   { return damage }
func (l Layers) Hit(damage int) int { return damage }
func (c Choice) Hit(damage int) int { return damage }
`,
    solution: `package main

import (
	"fmt"
	"strings"
)

type Armor interface {
	Hit(damage int) int
}

type Shield int
type Vest int
type Layers []Armor
type Choice []Armor

func main() {
	armor := Choice{Vest(20), Layers{Shield(10), Vest(15)}}
	fmt.Println(armor, "leaves", armor.Hit(100))
}

func (s Shield) Hit(damage int) int { return damage * (100 - int(s)) / 100 }

func (s Shield) String() string { return fmt.Sprintf("shield %d%%", int(s)) }

func (v Vest) Hit(damage int) int { return max(damage-int(v), 0) }

func (v Vest) String() string { return fmt.Sprintf("vest %d", int(v)) }

func (l Layers) Hit(damage int) int {
	for _, piece := range l {
		damage = piece.Hit(damage)
	}
	return damage
}

func (l Layers) String() string { return describe(l, ", then ") }

func (c Choice) Hit(damage int) int {
	if len(c) == 0 {
		return damage
	}
	lowest := c[0].Hit(damage)
	for _, piece := range c[1:] {
		lowest = min(lowest, piece.Hit(damage))
	}
	return lowest
}

func (c Choice) String() string { return describe(c, " or ") }

func describe(pieces []Armor, between string) string {
	if len(pieces) == 0 {
		return "(nothing)"
	}
	var texts []string
	for _, piece := range pieces {
		text := "something"
		if s, ok := piece.(fmt.Stringer); ok {
			text = s.String()
		}
		texts = append(texts, text)
	}
	return "(" + strings.Join(texts, between) + ")"
}
`,
    checks: {
      tests: [
        {
          label: "Shield and Vest work",
          code: `expectEqual(t, Shield(10).Hit(200), 180)
	expectEqual(t, Shield(10).Hit(99), 89)
	expectEqual(t, Vest(5).Hit(20), 15)
	expectEqual(t, Vest(5).Hit(3), 0)
	expectEqual(t, fmt.Sprint(Shield(10)), "shield 10%")
	expectEqual(t, fmt.Sprint(Vest(5)), "vest 5")`,
        },
        {
          label: "Layers uses every piece in order",
          code: `expectEqual(t, Layers{Shield(10), Vest(50)}.Hit(200), 130)
	expectEqual(t, Layers{Vest(50), Shield(10)}.Hit(200), 135)
	expectEqual(t, fmt.Sprint(Layers{Shield(10), Vest(50)}), "(shield 10%, then vest 50)")`,
        },
        {
          label: "Choice picks the lowest damage",
          code: `choice := Choice{Shield(10), Vest(50), Shield(20)}
	expectEqual(t, choice.Hit(200), 150)
	expectEqual(t, choice.Hit(1000), 800)
	expectEqual(t, fmt.Sprint(choice), "(shield 10% or vest 50 or shield 20%)")`,
        },
        {
          label: "Armor can be inside armor, or empty",
          code: `armor := Layers{Choice{Shield(50), Layers{Vest(10), Vest(20)}}, Vest(5), Choice{}}
	expectEqual(t, armor.Hit(50), 15)
	expectEqual(t, armor.Hit(100), 45)
	expectEqual(t, fmt.Sprint(armor), "((shield 50% or (vest 10, then vest 20)), then vest 5, then (nothing))")
	expectEqual(t, Layers{}.Hit(70), 70)
	expectEqual(t, Choice{}.Hit(70), 70)
	expectEqual(t, fmt.Sprint(Layers{}), "(nothing)")`,
        },
        {
          label: "Shows a piece without a text as something",
          code: `type secret struct{ Armor }
	armor := Choice{secret{Vest(10)}, Shield(10)}
	expectEqual(t, fmt.Sprint(armor), "(something or shield 10%)")
	expectEqual(t, fmt.Sprint(Layers{secret{nil}}), "(something)")
	expectEqual(t, armor.Hit(50), 40)`,
        },
      ],
    },
  },
]
