import type { Item } from "@/lib/roadmaps/types"

export const pointersAndMemory: Item[] = [
  {
    kind: "lesson",
    slug: "everything-is-copied",
    title: "Everything is copied",
    steps: [
      {
        text: "`ada` is a struct with two fields. We put it in a second variable. In JavaScript, both names would now point to the same object.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := Player{"Ada", 10}
	guest := ada
	fmt.Println(ada, guest)
}`,
        focus: [11, 12],
        seconds: 10,
      },
      {
        text: "In Go, `=` copies the whole struct. We change `guest`, and `ada` still has 10 points. They are two separate values.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := Player{"Ada", 10}
	guest := ada
	guest.Score = 99
	fmt.Println(ada, guest)
}`,
        focus: [12, 13],
        seconds: 9,
      },
      {
        text: "Calling a function does the same. `player` is a copy of what you pass in, so `addPoint` changes its own copy. This still prints 10.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := Player{"Ada", 10}
	addPoint(ada)
	fmt.Println(ada.Score)
}

func addPoint(player Player) {
	player.Score++
}`,
        focus: [12, 16, 17],
        seconds: 10,
      },
      {
        text: "One way out is to return the changed copy, and put it back in the variable. Now it prints 11.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := Player{"Ada", 10}
	ada = addPoint(ada)
	fmt.Println(ada.Score)
}

func addPoint(player Player) Player {
	player.Score++
	return player
}`,
        focus: [12, 16, 18],
        seconds: 9,
      },
      {
        text: "This is the rule for all of Go: `=`, a parameter, a result and the variable of a `range` loop are always copies. An array is copied too, with everything in it.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := Player{"Ada", 10}
	ada = addPoint(ada)
	fmt.Println(ada.Score)
}

func addPoint(player Player) Player {
	player.Score++
	return player
}`,
        focus: [11, 12, 16],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "every-move",
    title: "Every move",
    assignment:
      "You want to watch a game of tic-tac-toe again, move by move. Write `replay`. It starts with an empty board, does all the moves in order, and returns what the board looked like after each one.\n\n`Board` is an array with 9 squares. The first one is number 0. If a square is already taken, that move doesn't count: skip it, and don't add a board for it.\n\nIn JavaScript you would have to copy the board yourself for every move. Think about whether you need that here.",
    starter: `package main

import "fmt"

type Board [9]string

type Move struct {
	Square int
	Mark   string
}

func main() {
	moves := []Move{{4, "X"}, {0, "O"}, {0, "X"}, {8, "X"}}
	for _, board := range replay(moves) {
		fmt.Printf("%q\\n", board)
	}
}

func replay(moves []Move) []Board {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Board [9]string

type Move struct {
	Square int
	Mark   string
}

func main() {
	moves := []Move{{4, "X"}, {0, "O"}, {0, "X"}, {8, "X"}}
	for _, board := range replay(moves) {
		fmt.Printf("%q\\n", board)
	}
}

func replay(moves []Move) []Board {
	var board Board
	var boards []Board
	for _, move := range moves {
		if board[move.Square] != "" {
			continue
		}
		board[move.Square] = move.Mark
		boards = append(boards, board)
	}
	return boards
}
`,
    checks: {
      tests: [
        {
          label: "Shows the board after each move",
          code: `boards := replay([]Move{{4, "X"}, {0, "O"}, {8, "X"}})
	expectEqual(t, boards, []Board{
		{4: "X"},
		{0: "O", 4: "X"},
		{0: "O", 4: "X", 8: "X"},
	})`,
        },
        {
          label: "Skips a move on a square that's taken",
          code: `boards := replay([]Move{{4, "X"}, {4, "O"}, {4, "X"}, {1, "O"}})
	expectEqual(t, boards, []Board{{4: "X"}, {1: "O", 4: "X"}})`,
        },
        {
          label: "Works without moves",
          code: `expectEqual(t, len(replay(nil)), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "addresses",
    title: "Addresses",
    steps: [
      {
        text: "Every variable has a place in memory, and that place has an address. `&` gives you the address of `lives`.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	p := &lives
	fmt.Println(p != nil)
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "A value that holds an address is called a pointer. With `*` in front of it, you go to that address and get what's there. This prints 3.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	p := &lives
	fmt.Println(*p)
}`,
        focus: [7, 8],
        seconds: 10,
      },
      {
        text: "You can also write to that place. `p` points to `lives`, so this changes `lives` itself. It prints 2.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	p := &lives
	*p = 2
	fmt.Println(lives)
}`,
        focus: [8, 9],
        seconds: 8,
      },
      {
        text: "The type of `p` is `*int`, a pointer to an `int`. So `*` has two jobs: in a type it means “pointer to”, and in front of a pointer it means “what's there”.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	var p *int = &lives
	*p = 2
	fmt.Println(lives)
}`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "Now a function can change a variable of its caller. You pass the address, and the function goes there. This prints 2.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	loseLife(&lives)
	fmt.Println(lives)
}

func loseLife(p *int) {
	*p--
}`,
        focus: [7, 11, 12],
        seconds: 10,
      },
      {
        text: "The pointer itself is copied too, like everything. If you put another address in `p`, only the copy changes. So `lives` stays 3 here.",
        code: `package main

import "fmt"

func main() {
	lives := 3
	loseLife(&lives)
	fmt.Println(lives)
}

func loseLife(p *int) {
	other := 2
	p = &other
}`,
        focus: [7, 11, 13],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "trade-lockers",
    title: "Trade lockers",
    assignment:
      "Two people at the gym want to trade lockers. Write `trade`. It gets the addresses of two variables, and swaps what's in them.\n\nIf `left` is `towel` and `right` is `shoes`, then after `trade(&left, &right)` it's the other way around. Both addresses can also be the same, and then nothing changes.",
    starter: `package main

import "fmt"

func main() {
	left, right := "towel", "shoes"
	trade(&left, &right)
	fmt.Println(left, right)
}

func trade(left, right *string) {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

func main() {
	left, right := "towel", "shoes"
	trade(&left, &right)
	fmt.Println(left, right)
}

func trade(left, right *string) {
	*left, *right = *right, *left
}
`,
    checks: {
      tests: [
        {
          label: "Trades two lockers",
          code: `left, right := "towel", "shoes"
	trade(&left, &right)
	expectEqual(t, []string{left, right}, []string{"shoes", "towel"})`,
        },
        {
          label: "Puts them back if you trade twice",
          code: `left, right := "ball", ""
	trade(&left, &right)
	trade(&left, &right)
	expectEqual(t, []string{left, right}, []string{"ball", ""})`,
        },
        {
          label: "Trades places in a list",
          code: `lockers := []string{"towel", "ball", "shoes"}
	trade(&lockers[0], &lockers[2])
	expectEqual(t, lockers, []string{"shoes", "ball", "towel"})`,
        },
        {
          label: "Changes nothing with the same address twice",
          code: `locker := "towel"
	trade(&locker, &locker)
	expectEqual(t, locker, "towel")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "pointers-to-structs",
    title: "Pointers to structs",
    steps: [
      {
        text: "You can put `&` right in front of a new struct. `ada` isn't the struct itself now, but a `*Player` that points to it.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := &Player{"Ada", 10}
	fmt.Println((*ada).Score)
}`,
        focus: [11, 12],
        seconds: 10,
      },
      {
        text: "`(*ada).Score` is clumsy, so you can leave out the `*`. For a field or a method, Go follows the pointer for you.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := &Player{"Ada", 10}
	fmt.Println(ada.Score)
}`,
        focus: [12],
        seconds: 9,
      },
      {
        text: "Copying the pointer copies only the address. Both point to one player, so this prints 99. This is how objects in JavaScript always work.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := &Player{"Ada", 10}
	guest := ada
	guest.Score = 99
	fmt.Println(ada.Score)
}`,
        focus: [12, 13, 14],
        seconds: 10,
      },
      {
        text: "With `*ada` you copy the struct behind the pointer. `guest` is a separate player again, and `ada` keeps 10 points.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := &Player{"Ada", 10}
	guest := *ada
	guest.Score = 99
	fmt.Println(ada.Score)
}`,
        focus: [12, 13, 14],
        seconds: 9,
      },
      {
        text: "`==` on two pointers asks if they have the same address. These are two players that look alike, so it's false. Compare the structs themselves, and it's true.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func main() {
	ada := &Player{"Ada", 10}
	twin := &Player{"Ada", 10}
	fmt.Println(ada == twin, *ada == *twin)
}`,
        focus: [11, 12, 13],
        seconds: 11,
      },
      {
        text: "A method with a `*Player` as receiver gets a pointer too, so it can change the player. Without the `*`, it would change a copy.",
        code: `package main

import "fmt"

type Player struct {
	Name  string
	Score int
}

func (p *Player) Win() {
	p.Score += 5
}

func main() {
	ada := &Player{"Ada", 10}
	ada.Win()
	fmt.Println(ada.Score)
}`,
        focus: [10, 11, 16],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-next-edition",
    title: "The next edition",
    assignment:
      "A publisher brings out a new edition of a book. Write `nextEdition`. It gets a pointer to the old book and the year, and does two things:\n\n- It returns a **new** book, with the same title and writer, the next edition number, and the new year. This one is for sale.\n- It takes the old one out of the shops: `ForSale` becomes `false` for the book that the pointer points to. The rest of it stays the same.\n\nThe old book may already be out of the shops. The new edition is for sale anyway.",
    starter: `package main

import "fmt"

type Book struct {
	Title   string
	Writer  string
	Edition int
	Year    int
	ForSale bool
}

func main() {
	old := Book{"Learning Go", "Ada", 1, 2021, true}
	book := nextEdition(&old, 2026)
	fmt.Println(old)
	fmt.Println(book)
}

func nextEdition(old *Book, year int) Book {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Book struct {
	Title   string
	Writer  string
	Edition int
	Year    int
	ForSale bool
}

func main() {
	old := Book{"Learning Go", "Ada", 1, 2021, true}
	book := nextEdition(&old, 2026)
	fmt.Println(old)
	fmt.Println(book)
}

func nextEdition(old *Book, year int) Book {
	book := *old
	book.Edition++
	book.Year = year
	book.ForSale = true
	old.ForSale = false
	return book
}
`,
    checks: {
      tests: [
        {
          label: "Returns the new edition",
          code: `book := nextEdition(&Book{"Learning Go", "Ada", 1, 2021, true}, 2026)
	expectEqual(t, book, Book{"Learning Go", "Ada", 2, 2026, true})`,
        },
        {
          label: "Takes the old one out of the shops",
          code: `old := Book{"Tea", "Linus", 3, 2019, true}
	nextEdition(&old, 2026)
	expectEqual(t, old, Book{"Tea", "Linus", 3, 2019, false})`,
        },
        {
          label: "Sells the new one if the old one was gone",
          code: `old := Book{"Tea", "Linus", 3, 2019, false}
	book := nextEdition(&old, 2026)
	expectEqual(t, book, Book{"Tea", "Linus", 4, 2026, true})
	expectEqual(t, old.ForSale, false)`,
        },
        {
          label: "Works for one edition after another",
          code: `first := Book{"Tea", "Linus", 1, 2019, true}
	second := nextEdition(&first, 2020)
	third := nextEdition(&second, 2021)
	expectEqual(t, []Book{first, second, third}, []Book{
		{"Tea", "Linus", 1, 2019, false},
		{"Tea", "Linus", 2, 2020, false},
		{"Tea", "Linus", 3, 2021, true},
	})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "pointing-at-nothing",
    title: "Pointing at nothing",
    steps: [
      {
        text: "A pointer that you don't fill in is `nil`. It points at nothing, like `null` in JavaScript. It's the zero value of every pointer.",
        code: `package main

import "fmt"

type Player struct {
	Name    string
	Partner *Player
}

func main() {
	var guest *Player
	fmt.Println(guest)
}`,
        focus: [11, 12],
        seconds: 9,
      },
      {
        text: "There is no player there, so there's no name either. If you ask for it, your program panics: it stops with “invalid memory address or nil pointer dereference”.",
        code: `package main

import "fmt"

type Player struct {
	Name    string
	Partner *Player
}

func main() {
	var guest *Player
	fmt.Println(guest)
	// fmt.Println(guest.Name) would panic
}`,
        focus: [13],
        seconds: 11,
      },
      {
        text: "TypeScript warns you about a possible `null`. The Go compiler doesn't, so you have to check it yourself.",
        code: `package main

import "fmt"

type Player struct {
	Name    string
	Partner *Player
}

func main() {
	var guest *Player
	if guest != nil {
		fmt.Println(guest.Name)
	}
}`,
        focus: [12, 13, 14],
        seconds: 9,
      },
      {
        text: "`nil` is also useful. A `Player` always exists, but a `*Player` can say “nobody”. Here Ada has no partner yet.",
        code: `package main

import "fmt"

type Player struct {
	Name    string
	Partner *Player
}

func main() {
	ada := Player{Name: "Ada"}
	if ada.Partner == nil {
		fmt.Println("Ada plays alone")
	}
}`,
        focus: [7, 11, 12],
        seconds: 9,
      },
      {
        text: "Now there is one. `ada` doesn't have a copy of Linus, but the address. So if `linus` changes, you see it through `ada.Partner` too.",
        code: `package main

import "fmt"

type Player struct {
	Name    string
	Partner *Player
}

func main() {
	linus := Player{Name: "Linus"}
	ada := Player{Name: "Ada", Partner: &linus}
	linus.Name = "Linus T."
	fmt.Println("Ada plays with", ada.Partner.Name)
}`,
        focus: [12, 13, 14],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-cheapest-room",
    title: "The cheapest room",
    assignment:
      "Write `cheapest`. It looks through the rooms of a hotel, and returns a pointer to the cheapest one that isn't taken.\n\n- If two rooms cost the same, return the first of them.\n- If there is no free room, return `nil`.\n\nThe caller uses the pointer to book the room: after `room.Taken = true`, that room has to be taken in the list as well. So it has to point to the room **in the list**.",
    starter: `package main

import "fmt"

type Room struct {
	Number int
	Price  int
	Taken  bool
}

func main() {
	rooms := []Room{{1, 80, false}, {2, 60, false}, {3, 50, true}}
	room := cheapest(rooms)
	if room == nil {
		fmt.Println("We are full")
		return
	}
	room.Taken = true
	fmt.Println(rooms)
}

func cheapest(rooms []Room) *Room {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Room struct {
	Number int
	Price  int
	Taken  bool
}

func main() {
	rooms := []Room{{1, 80, false}, {2, 60, false}, {3, 50, true}}
	room := cheapest(rooms)
	if room == nil {
		fmt.Println("We are full")
		return
	}
	room.Taken = true
	fmt.Println(rooms)
}

func cheapest(rooms []Room) *Room {
	var best *Room
	for i := range rooms {
		room := &rooms[i]
		if room.Taken {
			continue
		}
		if best == nil || room.Price < best.Price {
			best = room
		}
	}
	return best
}
`,
    checks: {
      tests: [
        {
          label: "Finds the cheapest free room",
          code: `room := cheapest([]Room{{1, 80, false}, {2, 60, false}, {3, 50, true}, {4, 70, false}})
	expect(t, room != nil, "Got nil, but there is a free room")
	expectEqual(t, room.Number, 2)`,
        },
        {
          label: "Points to the room in the list",
          code: `rooms := []Room{{1, 80, false}, {2, 60, false}}
	room := cheapest(rooms)
	expect(t, room != nil, "Got nil, but there is a free room")
	room.Taken = true
	expect(t, rooms[1].Taken, "The room in the list isn't taken after room.Taken = true")`,
        },
        {
          label: "Picks the first if two cost the same",
          code: `room := cheapest([]Room{{1, 90, false}, {2, 40, false}, {3, 40, false}})
	expect(t, room != nil, "Got nil, but there is a free room")
	expectEqual(t, room.Number, 2)`,
        },
        {
          label: "Returns nil if there is no free room",
          code: `expect(t, cheapest([]Room{{1, 80, true}}) == nil, "Every room is taken, so it should be nil")
	expect(t, cheapest(nil) == nil, "There are no rooms, so it should be nil")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "stack-and-heap",
    title: "Stack and heap",
    steps: [
      {
        text: "This function makes a player and returns it. The caller gets a copy, and the variable `player` is gone when the function ends.",
        code: `package main

import "fmt"

type Player struct {
	Name string
}

func main() {
	ada := newPlayer("Ada")
	fmt.Println(ada.Name)
}

func newPlayer(name string) Player {
	player := Player{name}
	return player
}`,
        focus: [14, 15, 16],
        seconds: 9,
      },
      {
        text: "Values like that live on the stack. Every call gets a piece of memory there, and gives it back when it ends. That costs almost nothing.",
        code: `package main

import "fmt"

type Player struct {
	Name string
}

func main() {
	ada := newPlayer("Ada")
	fmt.Println(ada.Name)
}

func newPlayer(name string) Player {
	player := Player{name}
	return player
}`,
        focus: [15],
        seconds: 10,
      },
      {
        text: "Now we return a pointer to it. That's safe in Go. The compiler sees that the player is still needed after the call, and puts it on the heap.",
        code: `package main

import "fmt"

type Player struct {
	Name string
}

func main() {
	ada := newPlayer("Ada")
	fmt.Println(ada.Name)
}

func newPlayer(name string) *Player {
	player := Player{name}
	return &player
}`,
        focus: [14, 15, 16],
        seconds: 11,
      },
      {
        text: "The heap is for values that outlive their function. The garbage collector looks for values there that nothing points to anymore, and frees them. JavaScript does that too.",
        code: `package main

import "fmt"

type Player struct {
	Name string
}

func main() {
	ada := newPlayer("Ada")
	fmt.Println(ada.Name)
}

func newPlayer(name string) *Player {
	player := Player{name}
	return &player
}`,
        focus: [10, 16],
        seconds: 12,
      },
      {
        text: "Most people write it in one line. The garbage collector has work to do for every value on the heap, so for small structs a plain copy is often faster.",
        code: `package main

import "fmt"

type Player struct {
	Name string
}

func main() {
	ada := newPlayer("Ada")
	fmt.Println(ada.Name)
}

func newPlayer(name string) *Player {
	return &Player{name}
}`,
        focus: [14, 15],
        seconds: 11,
      },
      {
        text: "`&3` isn't allowed, because 3 isn't a variable. `new(3)` makes a variable with that value, and gives you its address. With a type, like `new(int)`, it starts at zero.",
        code: `package main

import "fmt"

type Player struct {
	Name string
}

func main() {
	ada := newPlayer("Ada")
	lives := new(3)
	points := new(int)
	fmt.Println(ada.Name, *lives, *points)
}

func newPlayer(name string) *Player {
	return &Player{name}
}`,
        focus: [11, 12],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "only-what-changed",
    title: "Only what changed",
    assignment:
      'Someone edits their profile. The app only sends what changed, so every field of `Change` is a pointer. `nil` means: leave this field alone.\n\nWrite `update`. It returns a pointer to a new profile with the changes, and leaves the old one as it is.\n\n- `Change{Age: new(37)}` changes the age, and keeps the rest.\n- An empty text, `0` and `false` are real values. `Change{City: new("")}` clears the city.\n\nWhoever sent the change may use its variables for something else later. That shouldn\'t affect the profile.',
    starter: `package main

import "fmt"

type Profile struct {
	City   string
	Age    int
	Public bool
}

type Change struct {
	City   *string
	Age    *int
	Public *bool
}

func main() {
	old := &Profile{"London", 36, true}
	profile := update(old, Change{Age: new(37), City: new("")})
	fmt.Printf("%+v\\n%+v\\n", *old, *profile)
}

func update(old *Profile, change Change) *Profile {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Profile struct {
	City   string
	Age    int
	Public bool
}

type Change struct {
	City   *string
	Age    *int
	Public *bool
}

func main() {
	old := &Profile{"London", 36, true}
	profile := update(old, Change{Age: new(37), City: new("")})
	fmt.Printf("%+v\\n%+v\\n", *old, *profile)
}

func update(old *Profile, change Change) *Profile {
	profile := *old
	if change.City != nil {
		profile.City = *change.City
	}
	if change.Age != nil {
		profile.Age = *change.Age
	}
	if change.Public != nil {
		profile.Public = *change.Public
	}
	return &profile
}
`,
    checks: {
      tests: [
        {
          label: "Changes only the fields that are filled in",
          code: `got := update(&Profile{"London", 36, true}, Change{Age: new(37)})
	expectEqual(t, *got, Profile{"London", 37, true})
	got = update(&Profile{"London", 36, true}, Change{City: new("Paris")})
	expectEqual(t, *got, Profile{"Paris", 36, true})`,
        },
        {
          label: "Accepts an empty text, 0 and false",
          code: `got := update(&Profile{"London", 36, true}, Change{new(""), new(0), new(false)})
	expectEqual(t, *got, Profile{"", 0, false})`,
        },
        {
          label: "Leaves the old profile as it is",
          code: `old := &Profile{"London", 36, true}
	got := update(old, Change{Age: new(50)})
	expectEqual(t, *old, Profile{"London", 36, true})
	expect(t, got != old, "It returned the old profile, not a new one")`,
        },
        {
          label: "Returns a new profile without changes too",
          code: `old := &Profile{"London", 36, true}
	got := update(old, Change{})
	expectEqual(t, *got, *old)
	expect(t, got != old, "It returned the old profile, not a new one")`,
        },
        {
          label: "Doesn't share memory with the change",
          code: `age := 37
	got := update(&Profile{"London", 36, true}, Change{Age: &age})
	age = 99
	expectEqual(t, got.Age, 37)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "hidden-pointers",
    title: "Hidden pointers",
    steps: [
      {
        text: "We copy a slice, and change the copy. Both change. That looks like an exception to the rule, but it isn't.",
        code: `package main

import "fmt"

func main() {
	a := []int{10, 20}
	b := a
	b[0] = 99
	fmt.Println(a, b)
}`,
        focus: [7, 8, 9],
        seconds: 9,
      },
      {
        text: "A slice is a small struct with three things: a pointer to an array, a length and a capacity. `=` copies those three, but not the numbers.",
        code: `package main

import "fmt"

func main() {
	a := []int{10, 20}
	b := a
	b[0] = 99
	fmt.Println(a, b)
}`,
        focus: [6, 7],
        seconds: 11,
      },
      {
        text: "So the numbers are shared, but the length isn't. After `append`, `b` has three numbers, and `a` still has two.",
        code: `package main

import "fmt"

func main() {
	a := []int{10, 20}
	b := a
	b[0] = 99
	b = append(b, 30)
	fmt.Println(a, b)
}`,
        focus: [9, 10],
        seconds: 9,
      },
      {
        text: "`slices.Clone` makes a slice with its own array. Now nothing is shared, and `a` keeps its 10.",
        code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	a := []int{10, 20}
	b := slices.Clone(a)
	b[0] = 99
	b = append(b, 30)
	fmt.Println(a, b)
}`,
        focus: [10, 13],
        seconds: 9,
      },
      {
        text: "A slice inside a struct works the same. Copying the team copies the pointer in it, so both teams share their scores. That's called a shallow copy.",
        code: `package main

import "fmt"

type Team struct {
	Scores []int
}

func main() {
	a := Team{[]int{10, 20}}
	b := a
	b.Scores[0] = 99
	fmt.Println(a, b)
}`,
        focus: [6, 11, 12],
        seconds: 11,
      },
      {
        text: "For a deep copy, you also clone what's inside. Think of every slice, map and pointer you find, because Go doesn't do it for you.",
        code: `package main

import (
	"fmt"
	"slices"
)

type Team struct {
	Scores []int
}

func main() {
	a := Team{[]int{10, 20}}
	b := a
	b.Scores = slices.Clone(a.Scores)
	b.Scores[0] = 99
	fmt.Println(a, b)
}`,
        focus: [14, 15],
        seconds: 11,
      },
      {
        text: "A map is one pointer, so a copy shares everything, including new keys. `maps.Clone` gives you a separate one.",
        code: `package main

import (
	"fmt"
	"maps"
)

type Team struct {
	Scores map[string]int
}

func main() {
	a := Team{map[string]int{"Ada": 10}}
	b := a
	b.Scores = maps.Clone(a.Scores)
	b.Scores["Linus"] = 99
	fmt.Println(a, b)
}`,
        focus: [9, 15, 16],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "copy-the-quiz",
    title: "Copy the quiz",
    assignment:
      "A teacher wants to reuse a quiz: make a copy, and change that one. Write `clone`, which returns a quiz that shares nothing with the original.\n\n- Whatever you change in the copy, the original stays the same. And the other way around.\n- `Bonus` is an extra question. It's `nil` if there isn't one, and then it's `nil` in the copy too.\n\nYou can use `slices.Clone` and `maps.Clone`. Both copy only one level. You can also write a second function if that helps.",
    starter: `package main

import (
	"fmt"
	"maps"
	"slices"
)

type Question struct {
	Text    string
	Answers []string
}

type Quiz struct {
	Questions []Question
	Scores    map[string]int
	Bonus     *Question
}

func main() {
	old := Quiz{
		Questions: []Question{{"2 + 2?", []string{"3", "4"}}},
		Scores:    map[string]int{"Ada": 1},
	}
	quiz := clone(old)
	quiz.Questions[0].Answers[0] = "5"
	fmt.Println(old.Questions, old.Scores)
	fmt.Println(quiz.Questions, quiz.Scores)
}

func clone(quiz Quiz) Quiz {
	quiz.Questions = slices.Clone(quiz.Questions)
	quiz.Scores = maps.Clone(quiz.Scores)
	return quiz
}
`,
    solution: `package main

import (
	"fmt"
	"maps"
	"slices"
)

type Question struct {
	Text    string
	Answers []string
}

type Quiz struct {
	Questions []Question
	Scores    map[string]int
	Bonus     *Question
}

func main() {
	old := Quiz{
		Questions: []Question{{"2 + 2?", []string{"3", "4"}}},
		Scores:    map[string]int{"Ada": 1},
	}
	quiz := clone(old)
	quiz.Questions[0].Answers[0] = "5"
	fmt.Println(old.Questions, old.Scores)
	fmt.Println(quiz.Questions, quiz.Scores)
}

func clone(quiz Quiz) Quiz {
	quiz.Questions = slices.Clone(quiz.Questions)
	for i, question := range quiz.Questions {
		quiz.Questions[i] = cloneQuestion(question)
	}
	quiz.Scores = maps.Clone(quiz.Scores)
	if quiz.Bonus != nil {
		bonus := cloneQuestion(*quiz.Bonus)
		quiz.Bonus = &bonus
	}
	return quiz
}

func cloneQuestion(question Question) Question {
	question.Answers = slices.Clone(question.Answers)
	return question
}
`,
    checks: {
      tests: [
        {
          label: "Copies everything",
          code: `make := func() Quiz {
		return Quiz{
			[]Question{{"2 + 2?", []string{"3", "4"}}, {"Sky?", []string{"blue"}}},
			map[string]int{"Ada": 1},
			&Question{"Why?", []string{"because"}},
		}
	}
	got := clone(make())
	expectEqual(t, got.Questions, make().Questions)
	expectEqual(t, got.Scores, make().Scores)
	expect(t, got.Bonus != nil, "The bonus question is gone")
	expectEqual(t, *got.Bonus, *make().Bonus)`,
        },
        {
          label: "Has its own questions and scores",
          code: `old := Quiz{Questions: []Question{{"2 + 2?", []string{"4"}}}, Scores: map[string]int{"Ada": 1}}
	got := clone(old)
	got.Questions[0].Text = "3 + 3?"
	got.Scores["Linus"] = 2
	expectEqual(t, old.Questions[0].Text, "2 + 2?")
	expectEqual(t, old.Scores, map[string]int{"Ada": 1})`,
        },
        {
          label: "Has its own answers",
          code: `old := Quiz{Questions: []Question{{"A?", []string{"1"}}, {"B?", []string{"2"}}}}
	got := clone(old)
	got.Questions[0].Answers[0] = "changed"
	got.Questions[1].Answers[0] = "changed"
	expectEqual(t, old.Questions, []Question{{"A?", []string{"1"}}, {"B?", []string{"2"}}})`,
        },
        {
          label: "Has its own bonus question",
          code: `old := Quiz{Bonus: &Question{"Why?", []string{"because"}}}
	got := clone(old)
	expect(t, got.Bonus != nil, "The bonus question is gone")
	got.Bonus.Text = "How?"
	got.Bonus.Answers[0] = "like this"
	expectEqual(t, *old.Bonus, Question{"Why?", []string{"because"}})`,
        },
        {
          label: "Works without a bonus question",
          code: `expect(t, clone(Quiz{}).Bonus == nil, "There was no bonus question, but the copy has one")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "kept-by-accident",
    title: "Kept by accident",
    steps: [
      {
        text: "`first` has one job in it, but look at its capacity: 3. It still points to the array of `jobs`, with all three jobs in it.",
        code: `package main

import "fmt"

type Job struct {
	Name string
}

func main() {
	jobs := []*Job{{"report"}, {"photo"}, {"letter"}}
	first := jobs[:1]
	fmt.Println(len(first), cap(first))
}`,
        focus: [10, 11, 12],
        seconds: 10,
      },
      {
        text: "The others are hidden, not gone. You can make the slice longer again and find the letter. As long as you keep `first`, the garbage collector can't free any of them.",
        code: `package main

import "fmt"

type Job struct {
	Name string
}

func main() {
	jobs := []*Job{{"report"}, {"photo"}, {"letter"}}
	first := jobs[:1]
	fmt.Println(first[:3][2].Name)
}`,
        focus: [11, 12],
        seconds: 12,
      },
      {
        text: "This is how a Go program keeps memory by accident: a small slice of something huge. If you only need the small part, clone it.",
        code: `package main

import (
	"fmt"
	"slices"
)

type Job struct {
	Name string
}

func main() {
	jobs := []*Job{{"report"}, {"photo"}, {"letter"}}
	first := slices.Clone(jobs[:1])
	fmt.Println(len(first), cap(first))
}`,
        focus: [14, 15],
        seconds: 10,
      },
      {
        text: "The same happens if you shorten a list of pointers. The letter is no longer in `jobs`, but the array still points to it.",
        code: `package main

import "fmt"

type Job struct {
	Name string
}

func main() {
	jobs := []*Job{{"report"}, {"photo"}, {"letter"}}
	short := jobs[:2]
	fmt.Println(len(short), jobs[2].Name)
}`,
        focus: [11, 12],
        seconds: 9,
      },
      {
        text: "So first put `nil` in the places you give up. `clear` does that for a whole slice: it sets everything in it to its zero value.",
        code: `package main

import "fmt"

type Job struct {
	Name string
}

func main() {
	jobs := []*Job{{"report"}, {"photo"}, {"letter"}}
	short := jobs[:2]
	clear(jobs[2:])
	fmt.Println(len(short), jobs[2])
}`,
        focus: [12, 13],
        seconds: 10,
      },
      {
        text: "A map that only grows is the other classic. A variable outside `main` lives as long as the program, so remove what you don't need with `delete`.",
        code: `package main

import "fmt"

type Job struct {
	Name string
}

var done = map[string]*Job{}

func main() {
	jobs := []*Job{{"report"}, {"photo"}, {"letter"}}
	done["report"] = jobs[0]
	delete(done, "report")
	fmt.Println(len(done))
}`,
        focus: [9, 13, 14],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "clear-the-print-queue",
    title: "Clear the print queue",
    assignment:
      "Someone goes home and cancels everything they sent to the printer. Write `cancel`. It returns the queue without the jobs of `owner`, in the same order.\n\nThe queue can be very long, so don't make a new list:\n\n- The result uses the same array as `queue`. So move the jobs that stay to the front.\n- Every place in the array behind the result has to be `nil`. Otherwise the canceled jobs stay in memory.\n\nFor the queue `Ada, Linus, Ada, Grace` without `Ada`, the array ends up as `Linus, Grace, nil, nil`, and you return the first two.\n\n`queue[:0]` is an empty slice that still uses the array of `queue`. Think about what `append` does with it.",
    starter: `package main

import "fmt"

type Job struct {
	Name  string
	Owner string
}

func main() {
	queue := []*Job{
		{"report", "Ada"}, {"photo", "Linus"},
		{"letter", "Ada"}, {"ticket", "Grace"},
	}
	for _, job := range cancel(queue, "Ada") {
		fmt.Println(job.Name, job.Owner)
	}
	fmt.Println(queue[2] == nil, queue[3] == nil)
}

func cancel(queue []*Job, owner string) []*Job {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Job struct {
	Name  string
	Owner string
}

func main() {
	queue := []*Job{
		{"report", "Ada"}, {"photo", "Linus"},
		{"letter", "Ada"}, {"ticket", "Grace"},
	}
	for _, job := range cancel(queue, "Ada") {
		fmt.Println(job.Name, job.Owner)
	}
	fmt.Println(queue[2] == nil, queue[3] == nil)
}

func cancel(queue []*Job, owner string) []*Job {
	kept := queue[:0]
	for _, job := range queue {
		if job.Owner != owner {
			kept = append(kept, job)
		}
	}
	clear(queue[len(kept):])
	return kept
}
`,
    checks: {
      tests: [
        {
          label: "Keeps the other jobs, in the same order",
          code: `names := ""
	for _, job := range cancel([]*Job{{"a", "Ada"}, {"b", "Linus"}, {"c", "Ada"}, {"d", "Grace"}, {"e", "Linus"}}, "Ada") {
		names += job.Name
	}
	expectEqual(t, names, "bde")`,
        },
        {
          label: "Uses the same array",
          code: `queue := []*Job{{"a", "Ada"}, {"b", "Linus"}, {"c", "Grace"}}
	got := cancel(queue, "Ada")
	expectEqual(t, len(got), 2)
	expect(t, &got[0] == &queue[0], "The result has its own array")`,
        },
        {
          label: "Leaves nil behind the result",
          code: `queue := []*Job{{"a", "Ada"}, {"b", "Linus"}, {"c", "Ada"}, {"d", "Grace"}}
	got := cancel(queue, "Ada")
	expectEqual(t, len(got), 2)
	expect(t, queue[2] == nil && queue[3] == nil, "The array still points to jobs behind the result")`,
        },
        {
          label: "Works if everything or nothing goes",
          code: `queue := []*Job{{"a", "Ada"}, {"b", "Ada"}}
	expectEqual(t, len(cancel(queue, "Linus")), 2)
	expect(t, queue[0] != nil && queue[1] != nil, "Jobs are gone that nobody canceled")
	expectEqual(t, len(cancel(queue, "Ada")), 0)
	expect(t, queue[0] == nil && queue[1] == nil, "The array still points to canceled jobs")
	expectEqual(t, len(cancel(nil, "Ada")), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "values-that-link",
    title: "Values that link",
    steps: [
      {
        text: "A bus stop that knows the next stop. This doesn't compile: a stop would have a stop inside it, which has a stop inside it, without an end.",
        code: `package main

import "fmt"

type Stop struct {
	Name string
	Next Stop
}

func main() {
	zoo := Stop{Name: "Zoo"}
	fmt.Println(zoo.Name)
}`,
        focus: [5, 6, 7],
        seconds: 11,
        fails: true,
      },
      {
        text: "A pointer is only an address, so it always has the same small size. And it can be `nil`: the zoo is the last stop.",
        code: `package main

import "fmt"

type Stop struct {
	Name string
	Next *Stop
}

func main() {
	zoo := &Stop{Name: "Zoo"}
	fmt.Println(zoo.Name, zoo.Next)
}`,
        focus: [7, 11, 12],
        seconds: 10,
      },
      {
        text: "Now you can link stops together. This is a linked list: you hold on to the first one, and each one knows where the next is.",
        code: `package main

import "fmt"

type Stop struct {
	Name string
	Next *Stop
}

func main() {
	zoo := &Stop{Name: "Zoo"}
	line := &Stop{"Station", zoo}
	fmt.Println(line.Name, line.Next.Name)
}`,
        focus: [11, 12, 13],
        seconds: 10,
      },
      {
        text: "To visit them all, you follow the pointers until you get to `nil`. This prints Station and Zoo.",
        code: `package main

import "fmt"

type Stop struct {
	Name string
	Next *Stop
}

func main() {
	zoo := &Stop{Name: "Zoo"}
	line := &Stop{"Station", zoo}
	for stop := line; stop != nil; stop = stop.Next {
		fmt.Println(stop.Name)
	}
}`,
        focus: [13, 14, 15],
        seconds: 9,
      },
      {
        text: "A new stop in between only changes one pointer. The park points to the zoo, and the station now points to the park. Nothing has to move.",
        code: `package main

import "fmt"

type Stop struct {
	Name string
	Next *Stop
}

func main() {
	zoo := &Stop{Name: "Zoo"}
	line := &Stop{"Station", zoo}
	line.Next = &Stop{"Park", line.Next}
	for stop := line; stop != nil; stop = stop.Next {
		fmt.Println(stop.Name)
	}
}`,
        focus: [13],
        seconds: 11,
      },
      {
        text: "To remove a stop, you skip it. Here the station points past the park again. Nothing points to the park now, so the garbage collector frees it.",
        code: `package main

import "fmt"

type Stop struct {
	Name string
	Next *Stop
}

func main() {
	zoo := &Stop{Name: "Zoo"}
	line := &Stop{"Station", zoo}
	line.Next = &Stop{"Park", line.Next}
	line.Next = line.Next.Next
	for stop := line; stop != nil; stop = stop.Next {
		fmt.Println(stop.Name)
	}
}`,
        focus: [14],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "close-the-stops",
    title: "Close the stops",
    assignment:
      "Some bus stops close for a while. Write `remove`. It takes **every** stop with a certain name out of the line, and returns the first stop of what is left.\n\nFor `Park, Station, Park, Park, Zoo` without `Park`, you return `Station`, which is followed by `Zoo`.\n\n- The first stop can be one that closes, and so can a few in a row.\n- If nothing is left, or the line is `nil`, return `nil`.\n- Change the pointers between the stops. Don't make new stops.",
    starter: `package main

import "fmt"

type Stop struct {
	Name string
	Next *Stop
}

func main() {
	line := &Stop{"Park", &Stop{"Station", &Stop{"Park", &Stop{"Zoo", nil}}}}
	line = remove(line, "Park")
	for stop := line; stop != nil; stop = stop.Next {
		fmt.Println(stop.Name)
	}
}

func remove(first *Stop, name string) *Stop {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type Stop struct {
	Name string
	Next *Stop
}

func main() {
	line := &Stop{"Park", &Stop{"Station", &Stop{"Park", &Stop{"Zoo", nil}}}}
	line = remove(line, "Park")
	for stop := line; stop != nil; stop = stop.Next {
		fmt.Println(stop.Name)
	}
}

func remove(first *Stop, name string) *Stop {
	for first != nil && first.Name == name {
		first = first.Next
	}
	stop := first
	for stop != nil && stop.Next != nil {
		if stop.Next.Name == name {
			// Stay here, because the new next one may close too.
			stop.Next = stop.Next.Next
		} else {
			stop = stop.Next
		}
	}
	return first
}
`,
    checks: {
      tests: [
        {
          label: "Removes a stop in the middle and at the end",
          code: `line := remove(&Stop{"A", &Stop{"B", &Stop{"C", &Stop{"B", nil}}}}, "B")
	names := []string{}
	for stop := line; stop != nil; stop = stop.Next {
		names = append(names, stop.Name)
	}
	expectEqual(t, names, []string{"A", "C"})`,
        },
        {
          label: "Removes a few in a row, also at the start",
          code: `line := remove(&Stop{"B", &Stop{"B", &Stop{"A", &Stop{"B", &Stop{"B", &Stop{"C", nil}}}}}}, "B")
	names := []string{}
	for stop := line; stop != nil; stop = stop.Next {
		names = append(names, stop.Name)
	}
	expectEqual(t, names, []string{"A", "C"})`,
        },
        {
          label: "Returns nil if nothing is left",
          code: `expect(t, remove(&Stop{"B", &Stop{"B", nil}}, "B") == nil, "Every stop closed, so it should be nil")
	expect(t, remove(nil, "B") == nil, "There was no line, so it should be nil")`,
        },
        {
          label: "Uses the same stops",
          code: `zoo := &Stop{"Zoo", nil}
	station := &Stop{"Station", &Stop{"Park", zoo}}
	line := remove(station, "Park")
	expect(t, line == station && line.Next == zoo, "Some of the stops are new ones")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "recent-files",
    title: "Recent files",
    assignment:
      'The last one, and the hardest. An editor shows which files you opened last, with the newest at the top. It keeps them in a linked list, and shows at most `Limit` of them.\n\nWrite both methods:\n\n- `Open(name)` puts the file at the top. If it\'s already in the list, **move** that `File`. Don\'t make a new one, and don\'t show it twice. If there are more than `Limit` files after that, the oldest one drops off, so nothing in the list points to it anymore.\n- `Names()` returns the names from top to bottom. For an empty list, that\'s a slice of length 0.\n\nWith a limit of 3, opening `a`, `b`, `c`, `a` and `d` gives `["d", "a", "c"]`.\n\n`Limit` is at least 1. Leave the two structs as they are, but add as many functions or methods as you like. Draw the pointers on paper first.',
    starter: `package main

import "fmt"

type File struct {
	Name string
	Next *File
}

type Recent struct {
	Limit int
	First *File
}

func main() {
	recent := &Recent{Limit: 3}
	for _, name := range []string{"a", "b", "c", "a", "d"} {
		recent.Open(name)
		fmt.Println(recent.Names())
	}
}

func (r *Recent) Open(name string) {
	panic("todo")
}

func (r *Recent) Names() []string {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

type File struct {
	Name string
	Next *File
}

type Recent struct {
	Limit int
	First *File
}

func main() {
	recent := &Recent{Limit: 3}
	for _, name := range []string{"a", "b", "c", "a", "d"} {
		recent.Open(name)
		fmt.Println(recent.Names())
	}
}

func (r *Recent) Open(name string) {
	file := r.takeOut(name)
	if file == nil {
		file = &File{Name: name}
	}
	file.Next = r.First
	r.First = file
	r.dropOldest()
}

func (r *Recent) Names() []string {
	var names []string
	for file := r.First; file != nil; file = file.Next {
		names = append(names, file.Name)
	}
	return names
}

// takeOut removes a file from the list and returns it, or nil.
func (r *Recent) takeOut(name string) *File {
	var previous *File
	for file := r.First; file != nil; file = file.Next {
		if file.Name == name {
			if previous == nil {
				r.First = file.Next
			} else {
				previous.Next = file.Next
			}
			return file
		}
		previous = file
	}
	return nil
}

// dropOldest cuts the list off after Limit files.
func (r *Recent) dropOldest() {
	count := 1
	for file := r.First; file != nil; file = file.Next {
		if count == r.Limit {
			file.Next = nil
		}
		count++
	}
}
`,
    checks: {
      tests: [
        {
          label: "Shows the newest file first",
          code: `recent := &Recent{Limit: 5}
	expectEqual(t, len(recent.Names()), 0)
	recent.Open("a")
	recent.Open("b")
	recent.Open("c")
	expectEqual(t, recent.Names(), []string{"c", "b", "a"})`,
        },
        {
          label: "Moves a file that's already there",
          code: `recent := &Recent{Limit: 3}
	for _, name := range []string{"a", "b", "c", "b"} {
		recent.Open(name)
	}
	expectEqual(t, recent.Names(), []string{"b", "c", "a"})
	recent.Open("a")
	expectEqual(t, recent.Names(), []string{"a", "b", "c"})
	recent.Open("a")
	expectEqual(t, recent.Names(), []string{"a", "b", "c"})`,
        },
        {
          label: "Drops the oldest file",
          code: `recent := &Recent{Limit: 3}
	for _, name := range []string{"a", "b", "c", "a", "d"} {
		recent.Open(name)
	}
	expectEqual(t, recent.Names(), []string{"d", "a", "c"})
	expect(t, recent.First.Next.Next.Next == nil, "The list still points to the file that dropped off")`,
        },
        {
          label: "Works with a limit of 1",
          code: `recent := &Recent{Limit: 1}
	recent.Open("a")
	recent.Open("a")
	expectEqual(t, recent.Names(), []string{"a"})
	recent.Open("b")
	expectEqual(t, recent.Names(), []string{"b"})
	expect(t, recent.First.Next == nil, "The list still points to the file that dropped off")`,
        },
        {
          label: "Uses the same File again",
          code: `recent := &Recent{Limit: 3}
	recent.Open("a")
	file := recent.First
	recent.Open("b")
	recent.Open("a")
	expect(t, recent.First == file, "Opening a file again made a new File")`,
        },
      ],
    },
  },
]
