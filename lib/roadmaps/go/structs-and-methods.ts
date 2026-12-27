import type { Item } from "@/lib/roadmaps/types"

export const structsAndMethods: Item[] = [
  {
    kind: "lesson",
    slug: "your-own-type",
    title: "Your own type",
    steps: [
      {
        text: "A struct puts values with a name together, like an object type in TypeScript. Those are its fields. You make a value with the name of the type and braces.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Pages int
}

func main() {
	book := Book{Title: "Emma", Pages: 474}
	fmt.Println(book.Title, book.Pages)
}`,
        focus: [5, 6, 7, 8, 11, 12],
        seconds: 12,
      },
      {
        text: "Leave out a field, and it gets its zero value. So `Pages` is 0 here. Go doesn't warn you that you forgot one.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Pages int
}

func main() {
	book := Book{Title: "Emma"}
	fmt.Println(book.Title, book.Pages)
}`,
        focus: [11],
        seconds: 9,
      },
      {
        text: "You can't add a field that isn't in the type, like you can with a JavaScript object. This doesn't compile.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Pages int
}

func main() {
	book := Book{Title: "Emma"}
	book.Author = "Jane Austen"
	fmt.Println(book.Title, book.Pages)
}`,
        focus: [12],
        seconds: 9,
        fails: true,
      },
      {
        text: "Without names, you give all the fields in order. That's short, but if someone adds a field later, it breaks. So most people only do this for tiny structs.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Pages int
}

func main() {
	book := Book{"Emma", 474}
	fmt.Println(book.Title, book.Pages)
}`,
        focus: [11],
        seconds: 11,
      },
      {
        text: "With `%+v` you print a struct with the names of its fields. That's handy if you want to see what's in it.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Pages int
}

func main() {
	book := Book{"Emma", 474}
	fmt.Printf("%+v\\n", book)
}`,
        focus: [12],
        seconds: 9,
      },
      {
        text: "A struct is a value, like a number. `second := book` copies all the fields. In JavaScript both would be the same object. Here, `book` keeps its 474 pages.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Pages int
}

func main() {
	book := Book{"Emma", 474}
	second := book
	second.Pages = 500
	fmt.Printf("%+v %+v\\n", book, second)
}`,
        focus: [12, 13, 14],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "fix-the-recipe",
    title: "Fix the recipe",
    assignment:
      "This program should print:\n\n```\nPancakes: 20 minutes, for 4 people\n```\n\nIt has three mistakes. If you spread a struct over several lines, Go wants a comma after every line with a value, also the last one. Find the other two with the help of the compiler. Leave the type `Recipe` as it is.",
    starter: `package main

import "fmt"

type Recipe struct {
	Name    string
	Minutes int
	People  int
}

func main() {
	recipe := Recipe{
		Name:    "Pancakes",
		minutes: 20,
		People:  "4"
	}
	fmt.Printf("%s: %d minutes, for %d people\\n",
		recipe.Name, recipe.Minutes, recipe.People)
}
`,
    solution: `package main

import "fmt"

type Recipe struct {
	Name    string
	Minutes int
	People  int
}

func main() {
	recipe := Recipe{
		Name:    "Pancakes",
		Minutes: 20,
		People:  4,
	}
	fmt.Printf("%s: %d minutes, for %d people\\n",
		recipe.Name, recipe.Minutes, recipe.People)
}
`,
    checks: { output: "Pancakes: 20 minutes, for 4 people" },
  },
  {
    kind: "lesson",
    slug: "structs-are-copied",
    title: "Structs are copied",
    steps: [
      {
        text: "If you pass a struct to a function, the function gets a copy too. `finish` changes its own book, and the one in `main` still says `false`.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Read  bool
}

func main() {
	book := Book{Title: "Emma"}
	finish(book)
	fmt.Println(book)
}

func finish(book Book) {
	book.Read = true
}`,
        focus: [12, 16, 17],
        seconds: 11,
      },
      {
        text: "One way to solve that is to return the changed copy, just like `append` does.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Read  bool
}

func main() {
	book := Book{Title: "Emma"}
	book = finish(book)
	fmt.Println(book)
}

func finish(book Book) Book {
	book.Read = true
	return book
}`,
        focus: [12, 16, 18],
        seconds: 9,
      },
      {
        text: "In a slice of structs, you don't have to repeat the type for each one. The names of the fields still go before the values.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Read  bool
}

func main() {
	books := []Book{
		{Title: "Emma"},
		{Title: "Dune"},
	}
	fmt.Println(books)
}`,
        focus: [11, 12, 13, 14],
        seconds: 9,
      },
      {
        text: "`range` gives you a copy of each one. So this loop changes two copies and throws them away. It compiles, but `books` stays the same.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Read  bool
}

func main() {
	books := []Book{
		{Title: "Emma"},
		{Title: "Dune"},
	}
	for _, book := range books {
		book.Read = true
	}
	fmt.Println(books)
}`,
        focus: [15, 16],
        seconds: 11,
      },
      {
        text: "With the place, you change the book that's really in the slice.",
        code: `package main

import "fmt"

type Book struct {
	Title string
	Read  bool
}

func main() {
	books := []Book{
		{Title: "Emma"},
		{Title: "Dune"},
	}
	for i := range books {
		books[i].Read = true
	}
	fmt.Println(books)
}`,
        focus: [15, 16],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "clear-the-shelves",
    title: "Clear the shelves",
    assignment:
      "A shop wants to get rid of what it has too much of. Write `discount`. It lowers the price of every product with more than 10 in stock, and returns how many products that were.\n\n- It changes the products in the slice that you pass in.\n- Prices are in whole cents. Calculate the discount first, and drop what comes after the decimal point. So 25 percent off 999 is a discount of 249, and the new price is 750.\n- Products with 10 or fewer keep their price.",
    starter: `package main

import "fmt"

type Product struct {
	Name  string
	Cents int
	Stock int
}

func main() {
	products := []Product{
		{Name: "Umbrella", Cents: 999, Stock: 40},
		{Name: "Scarf", Cents: 1500, Stock: 3},
	}
	fmt.Println(discount(products, 25))
	fmt.Println(products)
}

func discount(products []Product, percent int) int {
	return 0
}
`,
    solution: `package main

import "fmt"

type Product struct {
	Name  string
	Cents int
	Stock int
}

func main() {
	products := []Product{
		{Name: "Umbrella", Cents: 999, Stock: 40},
		{Name: "Scarf", Cents: 1500, Stock: 3},
	}
	fmt.Println(discount(products, 25))
	fmt.Println(products)
}

func discount(products []Product, percent int) int {
	count := 0
	for i, product := range products {
		if product.Stock > 10 {
			products[i].Cents -= product.Cents * percent / 100
			count++
		}
	}
	return count
}
`,
    checks: {
      tests: [
        {
          label: "Lowers the price in the slice itself",
          code: `products := []Product{{"Lamp", 2000, 50}, {"Vase", 800, 11}}
	discount(products, 10)
	expectEqual(t, products, []Product{{"Lamp", 1800, 50}, {"Vase", 720, 11}})`,
        },
        {
          label: "Drops the cents of the discount",
          code: `products := []Product{{"Umbrella", 999, 40}}
	discount(products, 25)
	expectEqual(t, products[0].Cents, 750)`,
        },
        {
          label: "Leaves products with 10 or fewer",
          code: `products := []Product{{"Scarf", 1500, 10}, {"Hat", 1200, 0}}
	discount(products, 50)
	expectEqual(t, products, []Product{{"Scarf", 1500, 10}, {"Hat", 1200, 0}})`,
        },
        {
          label: "Counts the products that changed",
          code: `products := []Product{{"Lamp", 2000, 50}, {"Scarf", 1500, 3}, {"Vase", 800, 11}}
	expectEqual(t, discount(products, 10), 2)
	expectEqual(t, discount(nil, 10), 0)`,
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
        text: "This function says how long a movie is, in hours and minutes. It works, but it only makes sense for a `Movie`.",
        code: `package main

import "fmt"

type Movie struct {
	Title   string
	Minutes int
}

func main() {
	movie := Movie{"Alien", 117}
	fmt.Println(length(movie))
}

func length(m Movie) string {
	return fmt.Sprintf("%dh%02d", m.Minutes/60, m.Minutes%60)
}`,
        focus: [12, 15, 16, 17],
        seconds: 9,
      },
      {
        text: "Put the parameter before the name, and it's a method. You call it with a dot. Go has no classes: this is how a type gets its behavior.",
        code: `package main

import "fmt"

type Movie struct {
	Title   string
	Minutes int
}

func main() {
	movie := Movie{"Alien", 117}
	fmt.Println(movie.Length())
}

func (m Movie) Length() string {
	return fmt.Sprintf("%dh%02d", m.Minutes/60, m.Minutes%60)
}`,
        focus: [12, 15],
        seconds: 11,
      },
      {
        text: "`m` is called the receiver. It does what `this` does in JavaScript, but you choose the name yourself. Most people use the first letter of the type.",
        code: `package main

import "fmt"

type Movie struct {
	Title   string
	Minutes int
}

func main() {
	movie := Movie{"Alien", 117}
	fmt.Println(movie.Length())
}

func (m Movie) Length() string {
	return fmt.Sprintf("%dh%02d", m.Minutes/60, m.Minutes%60)
}`,
        focus: [15, 16],
        seconds: 11,
      },
      {
        text: "A method can call other methods, and it can have parameters and results like any function. `Sprint` puts values together in one text, without verbs.",
        code: `package main

import "fmt"

type Movie struct {
	Title   string
	Minutes int
}

func main() {
	movie := Movie{"Alien", 117}
	fmt.Println(movie.Label(1979))
}

func (m Movie) Label(year int) string {
	return fmt.Sprint(m.Title, " ", year, ", ", m.Length())
}

func (m Movie) Length() string {
	return fmt.Sprintf("%dh%02d", m.Minutes/60, m.Minutes%60)
}`,
        focus: [12, 15, 16],
        seconds: 9,
      },
      {
        text: "The capitals mean something. `Label` starts with one, so other packages can use it. `length` doesn't, so it only works inside this package. That's Go's `private`.",
        code: `package main

import "fmt"

type Movie struct {
	Title   string
	Minutes int
}

func main() {
	movie := Movie{"Alien", 117}
	fmt.Println(movie.Label(1979))
}

func (m Movie) Label(year int) string {
	return fmt.Sprint(m.Title, " ", year, ", ", m.length())
}

func (m Movie) length() string {
	return fmt.Sprintf("%dh%02d", m.Minutes/60, m.Minutes%60)
}`,
        focus: [15, 19],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "catch-the-train",
    title: "Catch the train",
    assignment:
      "A `Train` has the minute it departs, counted from midnight, and how many minutes it takes. So 8:15 is 495. Give it two methods.\n\n`Arrives()` returns the time it arrives, as a text with four digits: `09:05`. A train can arrive after midnight. One that departs at 23:50 and takes 25 minutes arrives at `00:15`.\n\n`Connects(next Train)` says if you can change to another train:\n\n- The next train departs from the station where this one arrives.\n- You have at least 5 minutes to change.\n\nFor `Connects`, all trains arrive before midnight. A train never takes longer than a day.",
    starter: `package main

import "fmt"

type Train struct {
	From, To string
	Departs  int
	Minutes  int
}

func main() {
	first := Train{"Delft", "Leiden", 495, 20}
	second := Train{"Leiden", "Haarlem", 521, 22}
	fmt.Println(first.Arrives(), second.Arrives())
	fmt.Println(first.Connects(second))
}

func (t Train) Arrives() string {
	return ""
}

func (t Train) Connects(next Train) bool {
	return false
}
`,
    solution: `package main

import "fmt"

type Train struct {
	From, To string
	Departs  int
	Minutes  int
}

func main() {
	first := Train{"Delft", "Leiden", 495, 20}
	second := Train{"Leiden", "Haarlem", 521, 22}
	fmt.Println(first.Arrives(), second.Arrives())
	fmt.Println(first.Connects(second))
}

func (t Train) Arrives() string {
	arrives := t.Departs + t.Minutes
	return fmt.Sprintf("%02d:%02d", arrives/60%24, arrives%60)
}

func (t Train) Connects(next Train) bool {
	wait := next.Departs - (t.Departs + t.Minutes)
	return t.To == next.From && wait >= 5
}
`,
    checks: {
      tests: [
        {
          label: "Knows when a train arrives",
          code: `expectEqual(t, Train{"Delft", "Leiden", 495, 20}.Arrives(), "08:35")
	expectEqual(t, Train{"Delft", "Leiden", 530, 15}.Arrives(), "09:05")`,
        },
        {
          label: "Can arrive after midnight",
          code: `expectEqual(t, Train{"Delft", "Leiden", 1430, 25}.Arrives(), "00:15")
	expectEqual(t, Train{"Delft", "Leiden", 1430, 10}.Arrives(), "00:00")`,
        },
        {
          label: "Needs at least 5 minutes to change",
          code: `first := Train{"Delft", "Leiden", 495, 20}
	expect(t, first.Connects(Train{"Leiden", "Haarlem", 520, 22}), "5 minutes should be enough")
	expect(t, !first.Connects(Train{"Leiden", "Haarlem", 519, 22}), "4 minutes shouldn't be enough")
	expect(t, !first.Connects(Train{"Leiden", "Haarlem", 500, 22}), "The next train has already left")`,
        },
        {
          label: "Only connects at the same station",
          code: `first := Train{"Delft", "Leiden", 495, 20}
	expect(t, !first.Connects(Train{"Delft", "Haarlem", 600, 22}), "The next train departs from another station")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "methods-that-change",
    title: "Methods that change",
    steps: [
      {
        text: "The receiver is a copy, like any parameter. So `Add` counts in its own copy, and this prints 0.",
        code: `package main

import "fmt"

type Counter struct {
	Count int
}

func main() {
	var counter Counter
	counter.Add()
	counter.Add()
	fmt.Println(counter.Count)
}

func (c Counter) Add() {
	c.Count++
}`,
        focus: [16, 17],
        seconds: 9,
      },
      {
        text: "With a star it does work. `*Counter` is a pointer: not the counter itself, but the address where it is in memory. So `Add` changes the original, and you get 2.",
        code: `package main

import "fmt"

type Counter struct {
	Count int
}

func main() {
	var counter Counter
	counter.Add()
	counter.Add()
	fmt.Println(counter.Count)
}

func (c *Counter) Add() {
	c.Count++
}`,
        focus: [16, 17],
        seconds: 12,
      },
      {
        text: "`&` gives you the address of something. `same` is a pointer to `counter`, so there's still only one counter. Calling `Add` on either of them has the same effect.",
        code: `package main

import "fmt"

type Counter struct {
	Count int
}

func main() {
	var counter Counter
	same := &counter
	same.Add()
	counter.Add()
	fmt.Println(counter.Count, same.Count)
}

func (c *Counter) Add() {
	c.Count++
}`,
        focus: [11, 12, 13, 14],
        seconds: 12,
      },
      {
        text: "For `counter.Add()`, Go takes the address for you. And you read a field through a pointer with a normal dot. The next topic is all about pointers.",
        code: `package main

import "fmt"

type Counter struct {
	Count int
}

func main() {
	var counter Counter
	same := &counter
	same.Add()
	counter.Add()
	fmt.Println(counter.Count, same.Count)
}

func (c *Counter) Add() {
	c.Count++
}`,
        focus: [13, 14, 18],
        seconds: 11,
      },
      {
        text: "`IsNew` only reads, so it could do with a copy. But if one method of a type needs a pointer, the habit is to use it for all of them.",
        code: `package main

import "fmt"

type Counter struct {
	Count int
}

func main() {
	var counter Counter
	fmt.Println(counter.IsNew())
	counter.Add()
	fmt.Println(counter.IsNew())
}

func (c *Counter) Add() {
	c.Count++
}

func (c *Counter) IsNew() bool {
	return c.Count == 0
}`,
        focus: [16, 20],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "turn-it-down",
    title: "Turn it down",
    assignment:
      "Finish the methods of this speaker. Its volume goes from 0 to 100, and starts at 0.\n\n- `Up(by)` and `Down(by)` change the volume. It never goes above 100 or below 0. `by` is never negative.\n- `Mute()` turns the sound off, and calling it again turns it back on, as loud as it was.\n- `Up` and `Down` also turn the sound back on. They count from how loud it was before.\n- `Volume()` returns how loud it is now. That's 0 if the sound is off.\n\nThe receivers aren't right yet. You also need another field.",
    starter: `package main

import "fmt"

type Speaker struct {
	level int
}

func main() {
	var speaker Speaker
	speaker.Up(30)
	fmt.Println("Up:", speaker.Volume())
	speaker.Mute()
	fmt.Println("Mute:", speaker.Volume())
	speaker.Down(10)
	fmt.Println("Down:", speaker.Volume())
}

func (s Speaker) Up(by int) {
	s.level += by
}

func (s Speaker) Down(by int) {
	s.level -= by
}

func (s Speaker) Mute() {
}

func (s Speaker) Volume() int {
	return s.level
}
`,
    solution: `package main

import "fmt"

type Speaker struct {
	level int
	muted bool
}

func main() {
	var speaker Speaker
	speaker.Up(30)
	fmt.Println("Up:", speaker.Volume())
	speaker.Mute()
	fmt.Println("Mute:", speaker.Volume())
	speaker.Down(10)
	fmt.Println("Down:", speaker.Volume())
}

func (s *Speaker) Up(by int) {
	s.level = min(s.level+by, 100)
	s.muted = false
}

func (s *Speaker) Down(by int) {
	s.level = max(s.level-by, 0)
	s.muted = false
}

func (s *Speaker) Mute() {
	s.muted = !s.muted
}

func (s *Speaker) Volume() int {
	if s.muted {
		return 0
	}
	return s.level
}
`,
    checks: {
      tests: [
        {
          label: "Goes up and down",
          code: `var s Speaker
	expectEqual(t, s.Volume(), 0)
	s.Up(30)
	s.Up(5)
	expectEqual(t, s.Volume(), 35)
	s.Down(10)
	expectEqual(t, s.Volume(), 25)`,
        },
        {
          label: "Stays between 0 and 100",
          code: `var s Speaker
	s.Up(250)
	expectEqual(t, s.Volume(), 100)
	s.Down(10)
	expectEqual(t, s.Volume(), 90)
	s.Down(500)
	s.Up(5)
	expectEqual(t, s.Volume(), 5)`,
        },
        {
          label: "Turns the sound off and on again",
          code: `var s Speaker
	s.Up(40)
	s.Mute()
	expectEqual(t, s.Volume(), 0)
	s.Mute()
	expectEqual(t, s.Volume(), 40)`,
        },
        {
          label: "Comes back on with up and down",
          code: `var s Speaker
	s.Up(40)
	s.Mute()
	s.Up(10)
	expectEqual(t, s.Volume(), 50)
	s.Mute()
	s.Down(20)
	expectEqual(t, s.Volume(), 30)
	s.Mute()
	expectEqual(t, s.Volume(), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "constructors",
    title: "Constructors",
    steps: [
      {
        text: "This diary has a map in it. The zero value of a map is `nil`, and adding a key to that stops the program. So whoever makes a `Diary` has to remember the map.",
        code: `package main

import "fmt"

type Diary struct {
	pages map[string]string
}

func main() {
	diary := Diary{pages: map[string]string{}}
	diary.Write("Monday", "Rain")
	fmt.Println(diary.pages["Monday"])
}

func (d *Diary) Write(day, text string) {
	d.pages[day] = text
}`,
        focus: [6, 10, 16],
        seconds: 12,
      },
      {
        text: "Go has no constructors, but it does have a habit: a normal function that's called `New`, followed by the name of the type. That one takes care of the map.",
        code: `package main

import "fmt"

type Diary struct {
	pages map[string]string
}

func main() {
	diary := NewDiary()
	diary.Write("Monday", "Rain")
	fmt.Println(diary.pages["Monday"])
}

func NewDiary() *Diary {
	return &Diary{pages: map[string]string{}}
}

func (d *Diary) Write(day, text string) {
	d.pages[day] = text
}`,
        focus: [10, 15, 16],
        seconds: 12,
      },
      {
        text: "It returns a pointer, with `&`. So everyone who gets this diary writes in the same one, and nobody has a copy by accident. Go keeps it for as long as someone uses it.",
        code: `package main

import "fmt"

type Diary struct {
	pages map[string]string
}

func main() {
	diary := NewDiary()
	diary.Write("Monday", "Rain")
	fmt.Println(diary.pages["Monday"])
}

func NewDiary() *Diary {
	return &Diary{pages: map[string]string{}}
}

func (d *Diary) Write(day, text string) {
	d.pages[day] = text
}`,
        focus: [15, 16],
        seconds: 12,
      },
      {
        text: "`pages` starts with a small letter, so other packages can't reach it. They have to use `NewDiary` and the methods. That way, a diary is always right.",
        code: `package main

import "fmt"

type Diary struct {
	pages map[string]string
}

func main() {
	diary := NewDiary()
	diary.Write("Monday", "Rain")
	fmt.Println(diary.pages["Monday"])
}

func NewDiary() *Diary {
	return &Diary{pages: map[string]string{}}
}

func (d *Diary) Write(day, text string) {
	d.pages[day] = text
}`,
        focus: [6, 15, 19],
        seconds: 11,
      },
      {
        text: "You don't always need one. `append` works on a `nil` slice, so if the zero value is ready to use, you can leave out the constructor.",
        code: `package main

import "fmt"

type Diary struct {
	pages []string
}

func main() {
	var diary Diary
	diary.Write("Monday", "Rain")
	fmt.Println(diary.pages[0])
}

func (d *Diary) Write(day, text string) {
	d.pages = append(d.pages, day+": "+text)
}`,
        focus: [6, 10, 16],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "lockers-at-the-pool",
    title: "Lockers at the pool",
    assignment:
      "A swimming pool has a row of lockers, with numbers that start at 1. Now you choose the fields yourself. The checks only use these functions:\n\n- `NewLockers(count)` makes a row of lockers that are all free.\n- `Rent()` gives you the free locker with the lowest number, and `true`. If everything is taken, it returns `0, false`.\n- `Return(number)` makes a locker free again, and returns `true`. If that locker wasn't rented, or doesn't exist, it returns `false`.\n- `Free()` says how many lockers are free.\n\nThere can be more than one row, and they don't know about each other.",
    starter: `package main

import "fmt"

type Lockers struct {
}

func main() {
	lockers := NewLockers(2)
	fmt.Println(lockers.Rent())
	fmt.Println(lockers.Rent())
	fmt.Println(lockers.Rent())
	fmt.Println(lockers.Return(1), lockers.Free())
	fmt.Println(lockers.Rent())
}

func NewLockers(count int) *Lockers {
	return &Lockers{}
}

func (l *Lockers) Rent() (int, bool) {
	return 0, false
}

func (l *Lockers) Return(number int) bool {
	return false
}

func (l *Lockers) Free() int {
	return 0
}
`,
    solution: `package main

import "fmt"

type Lockers struct {
	// Locker 1 is at place 0.
	taken []bool
}

func main() {
	lockers := NewLockers(2)
	fmt.Println(lockers.Rent())
	fmt.Println(lockers.Rent())
	fmt.Println(lockers.Rent())
	fmt.Println(lockers.Return(1), lockers.Free())
	fmt.Println(lockers.Rent())
}

func NewLockers(count int) *Lockers {
	return &Lockers{taken: make([]bool, count)}
}

func (l *Lockers) Rent() (int, bool) {
	for i, taken := range l.taken {
		if !taken {
			l.taken[i] = true
			return i + 1, true
		}
	}
	return 0, false
}

func (l *Lockers) Return(number int) bool {
	if number < 1 || number > len(l.taken) || !l.taken[number-1] {
		return false
	}
	l.taken[number-1] = false
	return true
}

func (l *Lockers) Free() int {
	free := 0
	for _, taken := range l.taken {
		if !taken {
			free++
		}
	}
	return free
}
`,
    checks: {
      tests: [
        {
          label: "Rents lockers until they're all taken",
          code: `lockers := NewLockers(2)
	for _, want := range []int{1, 2, 0} {
		number, ok := lockers.Rent()
		expectEqual(t, number, want)
		expectEqual(t, ok, want != 0)
	}`,
        },
        {
          label: "Rents the lowest number that's free",
          code: `lockers := NewLockers(5)
	for range 4 {
		lockers.Rent()
	}
	expect(t, lockers.Return(3), "Return(3) should be true")
	expect(t, lockers.Return(2), "Return(2) should be true")
	for _, want := range []int{2, 3, 5} {
		number, _ := lockers.Rent()
		expectEqual(t, number, want)
	}`,
        },
        {
          label: "Only takes back lockers that are rented",
          code: `lockers := NewLockers(3)
	lockers.Rent()
	expect(t, lockers.Return(1), "Return(1) should be true")
	for _, number := range []int{1, 2, 0, 4, -1} {
		if lockers.Return(number) {
			t.Fatalf("Return(%d) should be false", number)
		}
	}`,
        },
        {
          label: "Counts the free lockers",
          code: `lockers := NewLockers(3)
	expectEqual(t, lockers.Free(), 3)
	lockers.Rent()
	lockers.Rent()
	expectEqual(t, lockers.Free(), 1)
	lockers.Return(1)
	lockers.Return(1)
	expectEqual(t, lockers.Free(), 2)`,
        },
        {
          label: "Keeps two rows apart",
          code: `first, second := NewLockers(2), NewLockers(4)
	first.Rent()
	expectEqual(t, first.Free(), 1)
	expectEqual(t, second.Free(), 4)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "comparing-structs",
    title: "Comparing structs",
    steps: [
      {
        text: "Two structs are equal if all their fields are equal. So this prints `true`. In JavaScript, two objects are only equal if they're the very same one.",
        code: `package main

import "fmt"

type Point struct {
	X, Y int
}

func main() {
	home := Point{2, 3}
	here := Point{2, 3}
	fmt.Println(home == here)
}`,
        focus: [10, 11, 12],
        seconds: 10,
      },
      {
        text: "In an `if`, a struct that you make on the spot needs parentheses around it. Otherwise Go thinks that its brace is the start of the `if` itself.",
        code: `package main

import "fmt"

type Point struct {
	X, Y int
}

func main() {
	here := Point{2, 3}
	if here == (Point{2, 3}) {
		fmt.Println("Home again")
	}
}`,
        focus: [11],
        seconds: 11,
      },
      {
        text: "What you can compare, can also be the key of a map. So you don't have to make a text like `2,3` out of it first.",
        code: `package main

import "fmt"

type Point struct {
	X, Y int
}

func main() {
	places := map[Point]string{
		{2, 3}: "home",
		{5, 1}: "work",
	}
	here := Point{2, 3}
	fmt.Println(places[here])
}`,
        focus: [10, 11, 12, 13, 15],
        seconds: 10,
      },
      {
        text: "This is great for a board or a map of a city. You only store the points that matter, and every other point gives the zero value.",
        code: `package main

import "fmt"

type Point struct {
	X, Y int
}

func main() {
	visits := map[Point]int{}
	here := Point{2, 3}
	visits[here]++
	here.X++
	visits[here]++
	fmt.Println(visits[Point{3, 3}], visits[Point{9, 9}])
}`,
        focus: [10, 12, 13, 14, 15],
        seconds: 11,
      },
      {
        text: "Slices and maps can't be compared with `==`, so a struct with one of those in it can't either. This doesn't compile. It couldn't be a key for the same reason.",
        code: `package main

import "fmt"

type Route struct {
	Stops []string
}

func main() {
	first := Route{[]string{"home", "work"}}
	second := Route{[]string{"home", "work"}}
	fmt.Println(first == second)
}`,
        focus: [6, 12],
        seconds: 12,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "mind-the-mines",
    title: "Mind the mines",
    assignment:
      "In the game Minesweeper, a square shows how many mines are around it. Write `hints`. It gets the places of all the mines, and returns a map with that number for every square that touches at least one mine.\n\nEvery square has 8 neighbors: left, right, above, below, and the four corners. So one mine gives 8 hints of 1. With two mines next to each other, the squares above and below them touch both.\n\n- A square with a mine on it is never in the map.\n- Squares that don't touch a mine aren't in the map either.\n- The board has no edges, so `X` and `Y` can be negative.\n- No mine is in the list twice.",
    starter: `package main

import "fmt"

type Point struct {
	X, Y int
}

func main() {
	result := hints([]Point{{1, 1}, {2, 1}})
	fmt.Println("Above:", result[Point{1, 0}])
	fmt.Println("Left:", result[Point{0, 1}])
	fmt.Println("Squares:", len(result))
}

func hints(mines []Point) map[Point]int {
	return nil
}
`,
    solution: `package main

import "fmt"

type Point struct {
	X, Y int
}

func main() {
	result := hints([]Point{{1, 1}, {2, 1}})
	fmt.Println("Above:", result[Point{1, 0}])
	fmt.Println("Left:", result[Point{0, 1}])
	fmt.Println("Squares:", len(result))
}

func hints(mines []Point) map[Point]int {
	result := map[Point]int{}
	for _, mine := range mines {
		for x := mine.X - 1; x <= mine.X+1; x++ {
			for y := mine.Y - 1; y <= mine.Y+1; y++ {
				result[Point{x, y}]++
			}
		}
	}
	// This includes the mines themselves, so take those out.
	for _, mine := range mines {
		delete(result, mine)
	}
	return result
}
`,
    checks: {
      tests: [
        {
          label: "Gives one mine 8 hints",
          code: `expectEqual(t, hints([]Point{{0, 0}}), map[Point]int{
		{-1, -1}: 1, {0, -1}: 1, {1, -1}: 1, {-1, 0}: 1, {1, 0}: 1, {-1, 1}: 1, {0, 1}: 1, {1, 1}: 1,
	})`,
        },
        {
          label: "Adds up mines that are close together",
          code: `got := hints([]Point{{1, 1}, {3, 1}, {2, 3}})
	expectEqual(t, got[Point{2, 1}], 2)
	expectEqual(t, got[Point{2, 2}], 3)
	expectEqual(t, got[Point{0, 0}], 1)`,
        },
        {
          label: "Has no hints on the mines",
          code: `got := hints([]Point{{1, 1}, {2, 1}})
	expectEqual(t, len(got), 10)
	_, ok := got[Point{1, 1}]
	expect(t, !ok, "There is a mine at 1, 1, so it shouldn't be in the map")
	_, ok = got[Point{2, 1}]
	expect(t, !ok, "There is a mine at 2, 1, so it shouldn't be in the map")`,
        },
        {
          label: "Works without mines",
          code: `expectEqual(t, len(hints(nil)), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-new-name-for-a-type",
    title: "Types with a new name",
    steps: [
      {
        text: "You can also make a type from one that already exists. A `Celsius` is stored like a `float64`, but for Go it's a type of its own.",
        code: `package main

import "fmt"

type Celsius float64

func main() {
	outside := Celsius(21.5)
	fmt.Println(outside)
}`,
        focus: [5, 8],
        seconds: 10,
      },
      {
        text: "So you can't mix them up by accident. An alias in TypeScript would let this pass. Here, it doesn't compile.",
        code: `package main

import "fmt"

type Celsius float64
type Euro float64

func main() {
	outside := Celsius(21.5)
	price := Euro(3.5)
	fmt.Println(outside + price)
}`,
        focus: [5, 6, 11],
        seconds: 10,
        fails: true,
      },
      {
        text: "You can still calculate with numbers that you type yourself, and convert if you mean it. Here, `float64(outside)` makes it a normal number again.",
        code: `package main

import (
	"fmt"
	"math"
)

type Celsius float64

func main() {
	outside := Celsius(21.5)
	fmt.Println(outside+2, math.Floor(float64(outside)))
}`,
        focus: [12],
        seconds: 11,
      },
      {
        text: "These types can have methods too, not only structs. `String` is a special one: `Println` uses it if a value has it. How that works comes with interfaces.",
        code: `package main

import "fmt"

type Celsius float64

func main() {
	outside := Celsius(21.5)
	fmt.Println(outside)
}

func (c Celsius) String() string {
	return fmt.Sprintf("%.1f °C", c)
}`,
        focus: [9, 12, 13],
        seconds: 12,
      },
      {
        text: "It also works for slices and maps. A `Week` has a method now, but you can still use `len` and `range` on it.",
        code: `package main

import "fmt"

type Celsius float64
type Week []Celsius

func main() {
	week := Week{18.5, 21.5, 16}
	fmt.Println(len(week), week.Warmest())
}

func (w Week) Warmest() Celsius {
	warmest := w[0]
	for _, day := range w {
		warmest = max(warmest, day)
	}
	return warmest
}`,
        focus: [6, 10, 13, 15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "to-the-cent",
    title: "To the cent",
    assignment:
      "Amounts of money are safer in whole cents than as a `float64`. Give the type `Cents` two methods.\n\n`String()` returns it as euros: `€12.50`, or `€0.05` for 5 cents. For a negative amount, the minus sign goes in front: `-€3.20`.\n\n`Split(people)` divides the amount over a number of people. It returns a list with what each of them pays.\n\n- Together they pay exactly the whole amount. So with 1000 cents for 3 people, it's 334, 333 and 333.\n- Nobody pays more than one cent more than someone else. The people who pay a cent more come first.\n- There's always at least one person, and you only split amounts that aren't negative.\n\n`Cents` and `int` are different types, so sometimes you have to convert.",
    starter: `package main

import "fmt"

type Cents int

func main() {
	fmt.Println(Cents(1250), Cents(-320))
	fmt.Println(Cents(1000).Split(3))
}

func (c Cents) String() string {
	return fmt.Sprintf("%d cents", c)
}

func (c Cents) Split(people int) []Cents {
	return nil
}
`,
    solution: `package main

import "fmt"

type Cents int

func main() {
	fmt.Println(Cents(1250), Cents(-320))
	fmt.Println(Cents(1000).Split(3))
}

func (c Cents) String() string {
	sign := ""
	if c < 0 {
		sign = "-"
		c = -c
	}
	return fmt.Sprintf("%s€%d.%02d", sign, c/100, c%100)
}

func (c Cents) Split(people int) []Cents {
	each := int(c) / people
	extra := int(c) % people

	parts := make([]Cents, people)
	for i := range parts {
		parts[i] = Cents(each)
		if i < extra {
			parts[i]++
		}
	}
	return parts
}
`,
    checks: {
      tests: [
        {
          label: "Writes euros and cents",
          code: `expectEqual(t, Cents(1250).String(), "€12.50")
	expectEqual(t, Cents(5).String(), "€0.05")
	expectEqual(t, Cents(0).String(), "€0.00")`,
        },
        {
          label: "Puts the minus sign in front",
          code: `expectEqual(t, Cents(-320).String(), "-€3.20")
	expectEqual(t, Cents(-5).String(), "-€0.05")
	expectEqual(t, Cents(-1234).String(), "-€12.34")`,
        },
        {
          label: "Splits without losing a cent",
          code: `expectEqual(t, Cents(1000).Split(3), []Cents{334, 333, 333})
	expectEqual(t, Cents(1007).Split(4), []Cents{252, 252, 252, 251})`,
        },
        {
          label: "Splits an amount that comes out even",
          code: `expectEqual(t, Cents(900).Split(3), []Cents{300, 300, 300})
	expectEqual(t, Cents(75).Split(1), []Cents{75})`,
        },
        {
          label: "Works with more people than cents",
          code: `expectEqual(t, Cents(2).Split(4), []Cents{1, 1, 0, 0})
	expectEqual(t, Cents(0).Split(2), []Cents{0, 0})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "embedding",
    title: "Embedding",
    steps: [
      {
        text: "`Phone` has `Device` in it without a name for the field. That's called embedding. You can use the fields of `Device` as if they belong to `Phone`.",
        code: `package main

import "fmt"

type Device struct{ Name string }

type Phone struct {
	Device
	Battery int
}

func main() {
	phone := Phone{Device{"Pixel"}, 80}
	fmt.Println(phone.Name, phone.Battery)
}`,
        focus: [5, 7, 8, 9, 10, 14],
        seconds: 12,
      },
      {
        text: "You get the methods as well. `Hello` belongs to `Device`, but you can call it on a phone.",
        code: `package main

import "fmt"

type Device struct{ Name string }

type Phone struct {
	Device
	Battery int
}

func main() {
	phone := Phone{Device{"Pixel"}, 80}
	fmt.Println(phone.Hello())
}

func (d Device) Hello() string { return "I am " + d.Name }`,
        focus: [14, 17],
        seconds: 9,
      },
      {
        text: "It looks like `extends`, but it isn't. A phone has a device in it, it isn't one. A function that wants a `Device` doesn't take a `Phone`, so this doesn't compile.",
        code: `package main

import "fmt"

type Device struct{ Name string }

type Phone struct {
	Device
	Battery int
}

func main() {
	phone := Phone{Device{"Pixel"}, 80}
	show(phone)
}

func (d Device) Hello() string { return "I am " + d.Name }

func show(d Device) { fmt.Println(d.Hello()) }`,
        focus: [14, 19],
        seconds: 12,
        fails: true,
      },
      {
        text: "The type is also the name of the field. So with `phone.Device` you get the device itself, and you can pass that on.",
        code: `package main

import "fmt"

type Device struct{ Name string }

type Phone struct {
	Device
	Battery int
}

func main() {
	phone := Phone{Device{"Pixel"}, 80}
	show(phone.Device)
}

func (d Device) Hello() string { return "I am " + d.Name }

func show(d Device) { fmt.Println(d.Hello()) }`,
        focus: [8, 14],
        seconds: 10,
      },
      {
        text: "If `Phone` has its own `Hello`, `phone.Hello()` uses that one. It can still call the one from `Device`, by its full name.",
        code: `package main

import "fmt"

type Device struct{ Name string }

type Phone struct {
	Device
	Battery int
}

func main() {
	phone := Phone{Device{"Pixel"}, 80}
	fmt.Println(phone.Hello())
}

func (d Device) Hello() string { return "I am " + d.Name }

func (p Phone) Hello() string {
	return fmt.Sprint(p.Device.Hello(), ", ", p.Battery, "%")
}`,
        focus: [14, 19, 20],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "three-wrong-codes",
    title: "Three wrong codes",
    assignment:
      "This `Lock` works, but you can try as many codes as you like. Build a `SmartLock` on top of it. It already has the methods of `Lock`, because that's embedded. Leave `Lock` itself as it is.\n\nGive `SmartLock` its own `Unlock`, and finish the other two:\n\n- `NewSmartLock(code)` makes a lock that's closed.\n- After three wrong codes in a row, the lock is blocked. From then on, `Unlock` always returns `false` and doesn't open anything, not even with the right code.\n- The right code starts the counting again. So wrong, wrong, right, wrong doesn't block it.\n- `Blocked()` says if the lock is blocked.\n\n`Close` and `IsOpen` have to keep working on a `SmartLock`.",
    starter: `package main

import "fmt"

type Lock struct {
	code string
	open bool
}

func (l *Lock) Unlock(code string) bool {
	if code == l.code {
		l.open = true
		return true
	}
	return false
}

func (l *Lock) Close()       { l.open = false }
func (l *Lock) IsOpen() bool { return l.open }

type SmartLock struct {
	Lock
}

func main() {
	lock := NewSmartLock("1234")
	for _, code := range []string{"1", "2", "3", "1234"} {
		fmt.Println(code, lock.Unlock(code), lock.Blocked())
	}
}

func NewSmartLock(code string) *SmartLock {
	return &SmartLock{}
}

func (s *SmartLock) Blocked() bool {
	return false
}
`,
    solution: `package main

import "fmt"

type Lock struct {
	code string
	open bool
}

func (l *Lock) Unlock(code string) bool {
	if code == l.code {
		l.open = true
		return true
	}
	return false
}

func (l *Lock) Close()       { l.open = false }
func (l *Lock) IsOpen() bool { return l.open }

type SmartLock struct {
	Lock
	mistakes int
}

func main() {
	lock := NewSmartLock("1234")
	for _, code := range []string{"1", "2", "3", "1234"} {
		fmt.Println(code, lock.Unlock(code), lock.Blocked())
	}
}

func NewSmartLock(code string) *SmartLock {
	return &SmartLock{Lock: Lock{code: code}}
}

func (s *SmartLock) Unlock(code string) bool {
	if s.Blocked() {
		return false
	}
	if s.Lock.Unlock(code) {
		s.mistakes = 0
		return true
	}
	s.mistakes++
	return false
}

func (s *SmartLock) Blocked() bool {
	return s.mistakes == 3
}
`,
    checks: {
      tests: [
        {
          label: "Opens with the right code, and closes again",
          code: `lock := NewSmartLock("1234")
	expect(t, !lock.IsOpen(), "A new lock should be closed")
	expect(t, !lock.Unlock("9999"), "A wrong code shouldn't work")
	expect(t, !lock.IsOpen(), "A wrong code shouldn't open the lock")
	expect(t, lock.Unlock("1234"), "The right code should work")
	expect(t, lock.IsOpen(), "The lock should be open now")
	lock.Close()
	expect(t, !lock.IsOpen(), "The lock should be closed after Close")`,
        },
        {
          label: "Blocks after three wrong codes",
          code: `lock := NewSmartLock("1234")
	lock.Unlock("1")
	lock.Unlock("2")
	expect(t, !lock.Blocked(), "Two wrong codes shouldn't block the lock")
	lock.Unlock("3")
	expect(t, lock.Blocked(), "Three wrong codes should block the lock")`,
        },
        {
          label: "Stays blocked, also with the right code",
          code: `lock := NewSmartLock("1234")
	for range 5 {
		lock.Unlock("0")
	}
	expect(t, !lock.Unlock("1234"), "Unlock should return false if the lock is blocked")
	expect(t, !lock.IsOpen(), "A blocked lock shouldn't open")
	expect(t, lock.Blocked(), "The lock should still be blocked")`,
        },
        {
          label: "Counts again after the right code",
          code: `lock := NewSmartLock("1234")
	for _, code := range []string{"1", "2", "1234", "3", "4"} {
		lock.Unlock(code)
	}
	expect(t, !lock.Blocked(), "Wrong, wrong, right, wrong, wrong shouldn't block the lock")
	lock.Unlock("5")
	expect(t, lock.Blocked(), "Three wrong codes in a row should block the lock")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "rooms-in-the-office",
    title: "Rooms in the office",
    assignment:
      "The last one, and you need almost everything from this topic. An office has a few rooms, and people book them by the hour. A `Slot` goes from `Start` up to `End`, so 9 to 11 and 11 to 12 fit after each other.\n\n- `NewOffice(names...)` makes an office with those rooms. There's always at least one.\n- `Book(who, slot)` books the first room that's free for the whole slot, in the order of the names. It returns the name of the room, and `true`.\n- Nobody can be in two rooms at the same time. If `who` already has a booking that overlaps, or no room is free, return an empty text and `false`.\n- `Cancel(who, slot)` removes the booking of that person for exactly that slot. It returns `false` if there isn't one.\n- `NextFree(from, length)` returns the earliest slot of that many hours that starts at `from` or later, and that fits in at least one room.\n\nSlots are always valid, and hours simply count on after 24. You choose the fields of `Office` yourself, and you can add types and methods. Which small question do you keep asking about two slots? Start with that one.",
    starter: `package main

import "fmt"

type Slot struct {
	Start, End int
}

type Office struct {
}

func main() {
	office := NewOffice("Attic", "Garden")
	fmt.Println(office.Book("Ada", Slot{9, 12}))
	fmt.Println(office.Book("Linus", Slot{10, 11}))
	fmt.Println(office.Book("Grace", Slot{10, 12}))
	fmt.Println(office.NextFree(9, 2))
	fmt.Println(office.Cancel("Ada", Slot{9, 12}))
	fmt.Println(office.Book("Grace", Slot{10, 12}))
}

func NewOffice(names ...string) *Office {
	return &Office{}
}

func (o *Office) Book(who string, slot Slot) (string, bool) {
	return "", false
}

func (o *Office) Cancel(who string, slot Slot) bool {
	return false
}

func (o *Office) NextFree(from, length int) Slot {
	return Slot{}
}
`,
    solution: `package main

import "fmt"

type Slot struct {
	Start, End int
}

type Booking struct {
	Slot
	Who, Room string
}

type Office struct {
	rooms    []string
	bookings []Booking
}

func main() {
	office := NewOffice("Attic", "Garden")
	fmt.Println(office.Book("Ada", Slot{9, 12}))
	fmt.Println(office.Book("Linus", Slot{10, 11}))
	fmt.Println(office.Book("Grace", Slot{10, 12}))
	fmt.Println(office.NextFree(9, 2))
	fmt.Println(office.Cancel("Ada", Slot{9, 12}))
	fmt.Println(office.Book("Grace", Slot{10, 12}))
}

func (s Slot) Overlaps(other Slot) bool {
	return s.Start < other.End && other.Start < s.End
}

func NewOffice(names ...string) *Office {
	return &Office{rooms: names}
}

// freeRoom returns the first room that's free for the whole slot.
func (o *Office) freeRoom(slot Slot) (string, bool) {
	taken := map[string]bool{}
	for _, booking := range o.bookings {
		if booking.Overlaps(slot) {
			taken[booking.Room] = true
		}
	}
	for _, room := range o.rooms {
		if !taken[room] {
			return room, true
		}
	}
	return "", false
}

func (o *Office) Book(who string, slot Slot) (string, bool) {
	for _, booking := range o.bookings {
		if booking.Who == who && booking.Overlaps(slot) {
			return "", false
		}
	}
	room, ok := o.freeRoom(slot)
	if ok {
		o.bookings = append(o.bookings, Booking{slot, who, room})
	}
	return room, ok
}

func (o *Office) Cancel(who string, slot Slot) bool {
	for i, booking := range o.bookings {
		if booking.Who == who && booking.Slot == slot {
			o.bookings = append(o.bookings[:i], o.bookings[i+1:]...)
			return true
		}
	}
	return false
}

func (o *Office) NextFree(from, length int) Slot {
	slot := Slot{from, from + length}
	for {
		if _, ok := o.freeRoom(slot); ok {
			return slot
		}
		slot.Start++
		slot.End++
	}
}
`,
    checks: {
      tests: [
        {
          label: "Books the first room that's free",
          code: `office := NewOffice("Attic", "Garden")
	for _, step := range []struct {
		who, want string
		slot      Slot
	}{
		{"Ada", "Attic", Slot{9, 12}},
		{"Linus", "Garden", Slot{10, 11}},
		{"Grace", "", Slot{8, 13}},
		{"Grace", "", Slot{10, 11}},
		{"Grace", "Garden", Slot{11, 13}},
		{"Tim", "Attic", Slot{12, 14}},
	} {
		room, ok := office.Book(step.who, step.slot)
		if room != step.want || ok != (step.want != "") {
			t.Fatalf("Book(%q, %v) gave %q, %t, but expected %q", step.who, step.slot, room, ok, step.want)
		}
	}`,
        },
        {
          label: "Doesn't put anyone in two rooms",
          code: `office := NewOffice("Attic", "Garden")
	office.Book("Ada", Slot{9, 12})
	room, ok := office.Book("Ada", Slot{11, 13})
	expect(t, room == "" && !ok, "Ada already has a room from 9 to 12, so 11 to 13 shouldn't work")
	room, ok = office.Book("Ada", Slot{12, 13})
	expect(t, room == "Attic" && ok, "Ada should be able to book the Attic from 12 to 13")`,
        },
        {
          label: "Cancels exactly one booking",
          code: `office := NewOffice("Attic")
	office.Book("Ada", Slot{9, 11})
	office.Book("Linus", Slot{11, 12})
	office.Book("Ada", Slot{13, 15})
	expect(t, !office.Cancel("Linus", Slot{9, 11}), "Linus has no booking from 9 to 11")
	expect(t, !office.Cancel("Ada", Slot{9, 10}), "Ada has no booking from 9 to 10")
	expect(t, office.Cancel("Ada", Slot{9, 11}), "Ada has a booking from 9 to 11")
	expect(t, !office.Cancel("Ada", Slot{9, 11}), "That booking was already canceled")
	_, ok := office.Book("Tim", Slot{8, 11})
	expect(t, ok, "The room should be free again from 8 to 11")
	_, ok = office.Book("Tim", Slot{11, 12})
	expect(t, !ok, "The booking of Linus should still be there")
	_, ok = office.Book("Tim", Slot{13, 14})
	expect(t, !ok, "The other booking of Ada should still be there")`,
        },
        {
          label: "Finds the next slot that's long enough",
          code: `office := NewOffice("Attic")
	expectEqual(t, office.NextFree(9, 2), Slot{9, 11})
	office.Book("Ada", Slot{13, 15})
	office.Book("Linus", Slot{10, 12})
	expectEqual(t, office.NextFree(9, 1), Slot{9, 10})
	expectEqual(t, office.NextFree(9, 2), Slot{15, 17})
	expectEqual(t, office.NextFree(11, 1), Slot{12, 13})
	expectEqual(t, office.NextFree(20, 8), Slot{20, 28})`,
        },
        {
          label: "Needs one room for the whole slot",
          code: `office := NewOffice("Attic", "Garden")
	office.Book("Ada", Slot{9, 11})
	office.Book("Linus", Slot{10, 12})
	office.Book("Grace", Slot{12, 14})
	office.Book("Tim", Slot{12, 13})
	expectEqual(t, office.NextFree(9, 1), Slot{9, 10})
	expectEqual(t, office.NextFree(9, 2), Slot{13, 15})`,
        },
      ],
    },
  },
]
