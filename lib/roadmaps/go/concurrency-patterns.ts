import type { Item } from "@/lib/roadmaps/types"

export const concurrencyPatterns: Item[] = [
  {
    kind: "lesson",
    slug: "data-races",
    title: "Data races",
    steps: [
      {
        text: "Ten goroutines each add 1 ten thousand times. That should be 100000. But run this, and you'll almost always get less, and something else each time.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	count := 0
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			for range 10_000 {
				count++
			}
		})
	}
	wg.Wait()
	fmt.Println(count)
}`,
        focus: [11, 13, 14, 19],
        seconds: 11,
      },
      {
        text: "`count++` is really three steps: read, add 1, and write. If two goroutines read 5 at the same time, both write 6, and one is lost. That's called a data race.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	count := 0
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			for range 10_000 {
				count++
			}
		})
	}
	wg.Wait()
	fmt.Println(count)
}`,
        focus: [14],
        seconds: 12,
      },
      {
        text: "A `sync.Mutex` is a lock. Only one goroutine can have it, and the others wait at `Lock` until it's free. So the three steps stay together, and this always prints 100000.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	count := 0
	var mu sync.Mutex
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			for range 10_000 {
				mu.Lock()
				count++
				mu.Unlock()
			}
		})
	}
	wg.Wait()
	fmt.Println(count)
}`,
        focus: [10, 15, 16, 17],
        seconds: 13,
      },
      {
        text: "Usually the lock and the data are together in a struct. With `defer`, the lock is always released, also if you return early.",
        code: `package main

import (
	"fmt"
	"sync"
)

type Counter struct {
	mu    sync.Mutex
	count int
}

func (c *Counter) Add() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.count++
}

func main() {
	var visits Counter
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(visits.Add)
	}
	wg.Wait()
	fmt.Println(visits.count)
}`,
        focus: [8, 9, 10, 14, 15],
        seconds: 10,
      },
      {
        text: "The receiver has to be a pointer. A copy of the struct would have its own lock, and then two goroutines can both have one. Never copy a mutex.",
        code: `package main

import (
	"fmt"
	"sync"
)

type Counter struct {
	mu    sync.Mutex
	count int
}

func (c *Counter) Add() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.count++
}

func main() {
	var visits Counter
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(visits.Add)
	}
	wg.Wait()
	fmt.Println(visits.count)
}`,
        focus: [13],
        seconds: 10,
      },
      {
        text: "A data race can stay hidden for a long time. On your own computer, `go run -race` and `go test -race` watch the program, and tell you where it goes wrong.",
        code: `package main

import (
	"fmt"
	"sync"
)

type Counter struct {
	mu    sync.Mutex
	count int
}

func (c *Counter) Add() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.count++
}

func main() {
	var visits Counter
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(visits.Add)
	}
	wg.Wait()
	fmt.Println(visits.count)
}`,
        focus: [14, 15, 16],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "page-views",
    title: "Page views",
    assignment:
      "`Views` counts how often each page of a website is visited. A web server handles every visitor in its own goroutine, so the methods are called at the same time.\n\nRun it a few times. Usually Go stops with `concurrent map writes`: a map can't be changed by two goroutines at once. Now and then it goes well, and that makes mistakes like this hard to find.\n\nThe lock `mu` is already in the struct, but nobody uses it. Make all three methods safe:\n\n- `Add(page)` counts one visit.\n- `Count(page)` returns the visits of one page. Reading while someone else writes is a data race too.\n- `All()` returns all the pages with their visits. Whoever calls it can do anything with that map, without a lock. So it can't be the map in the struct itself. `maps.Clone` from the `maps` package makes a copy.",
    starter: `package main

import (
	"fmt"
	"sync"
)

type Views struct {
	mu    sync.Mutex
	pages map[string]int
}

func newViews() *Views {
	return &Views{pages: map[string]int{}}
}

func (v *Views) Add(page string) {
	v.pages[page]++
}

func (v *Views) Count(page string) int {
	return v.pages[page]
}

func (v *Views) All() map[string]int {
	return v.pages
}

func main() {
	views := newViews()
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			for range 1000 {
				views.Add("home")
			}
		})
	}
	wg.Wait()
	fmt.Println(views.Count("home"), "of 10000 visits")
}
`,
    solution: `package main

import (
	"fmt"
	"maps"
	"sync"
)

type Views struct {
	mu    sync.Mutex
	pages map[string]int
}

func newViews() *Views {
	return &Views{pages: map[string]int{}}
}

func (v *Views) Add(page string) {
	v.mu.Lock()
	defer v.mu.Unlock()
	v.pages[page]++
}

func (v *Views) Count(page string) int {
	v.mu.Lock()
	defer v.mu.Unlock()
	return v.pages[page]
}

func (v *Views) All() map[string]int {
	v.mu.Lock()
	defer v.mu.Unlock()
	return maps.Clone(v.pages)
}

func main() {
	views := newViews()
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			for range 1000 {
				views.Add("home")
			}
		})
	}
	wg.Wait()
	fmt.Println(views.Count("home"), "of 10000 visits")
}
`,
    checks: {
      tests: [
        {
          label: "Every method waits for the lock",
          code: `v := newViews()
	methods := map[string]func(){
		"Add":   func() { v.Add("home") },
		"Count": func() { v.Count("home") },
		"All":   func() { v.All() },
	}
	for _, name := range []string{"Add", "Count", "All"} {
		done := make(chan bool, 1)
		v.mu.Lock()
		go func() {
			methods[name]()
			done <- true
		}()
		select {
		case <-done:
			t.Fatalf("%s didn't wait, while someone else had the lock", name)
		case <-time.After(5 * time.Millisecond):
		}
		v.mu.Unlock()
		<-done
	}`,
        },
        {
          label: "Every method releases the lock again",
          code: `v := newViews()
	done := make(chan bool, 1)
	go func() {
		for range 2 {
			v.Add("home")
			v.Count("nothing")
			v.All()
		}
		done <- true
	}()
	select {
	case <-done:
	case <-time.After(time.Second):
		t.Fatal("A method waits forever. Did another one keep the lock?")
	}`,
        },
        {
          label: "All returns a copy",
          code: `v := newViews()
	v.Add("home")
	v.Add("about")
	v.Add("home")
	all := v.All()
	expectEqual(t, all, map[string]int{"home": 2, "about": 1})
	all["home"] = 99
	expectEqual(t, v.Count("home"), 2)`,
        },
        {
          label: "Counts every visit",
          code: `v := newViews()
	var wg sync.WaitGroup
	for range 8 {
		wg.Go(func() {
			for range 5000 {
				v.Add("home")
				v.Add("about")
				v.Count("home")
			}
		})
	}
	wg.Wait()
	expectEqual(t, v.All(), map[string]int{"home": 40000, "about": 40000})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-last-seat",
    title: "The last seat",
    assignment:
      "A theater sells tickets. `Book` checks if there is a free seat, lets the visitor pay, and returns whether it worked. But there are 2 seats, and in `main` everybody gets one.\n\nBetween looking at `free` and changing it, others look too. Every line on its own can be fine, and still it goes wrong. Fix `Book`:\n\n- Never more than `free` seats are sold.\n- If there is no free seat, return `false` without calling `pay`. A seat that someone is paying for isn't free.\n- If `pay` returns `false`, the seat becomes free again, and `Book` returns `false`.\n- Paying takes long. Several visitors must be able to pay **at the same time**.\n\nSo think carefully about when you need the lock, and when you shouldn't have it.",
    starter: `package main

import (
	"fmt"
	"sync"
	"time"
)

type Show struct {
	mu   sync.Mutex
	free int
	pay  func(name string) bool
}

func (s *Show) Book(name string) bool {
	if s.free == 0 {
		return false
	}
	if !s.pay(name) {
		return false
	}
	s.free--
	return true
}

func main() {
	show := &Show{free: 2, pay: func(name string) bool {
		time.Sleep(time.Millisecond)
		return true
	}}
	names := []string{"Ada", "Linus", "Grace", "Alan"}
	booked := make([]bool, len(names))
	var wg sync.WaitGroup
	for i, name := range names {
		wg.Go(func() { booked[i] = show.Book(name) })
	}
	wg.Wait()
	fmt.Println(booked, "free:", show.free)
}
`,
    solution: `package main

import (
	"fmt"
	"sync"
	"time"
)

type Show struct {
	mu   sync.Mutex
	free int
	pay  func(name string) bool
}

func (s *Show) reserve() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.free == 0 {
		return false
	}
	s.free--
	return true
}

func (s *Show) Book(name string) bool {
	if !s.reserve() {
		return false
	}
	// The seat is ours now, so paying doesn't need the lock.
	if s.pay(name) {
		return true
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	s.free++
	return false
}

func main() {
	show := &Show{free: 2, pay: func(name string) bool {
		time.Sleep(time.Millisecond)
		return true
	}}
	names := []string{"Ada", "Linus", "Grace", "Alan"}
	booked := make([]bool, len(names))
	var wg sync.WaitGroup
	for i, name := range names {
		wg.Go(func() { booked[i] = show.Book(name) })
	}
	wg.Wait()
	fmt.Println(booked, "free:", show.free)
}
`,
    checks: {
      tests: [
        {
          label: "Never sells too many seats",
          code: `var paid, sold atomic.Int32
	show := &Show{free: 3, pay: func(string) bool {
		paid.Add(1)
		time.Sleep(2 * time.Millisecond)
		return true
	}}
	var wg sync.WaitGroup
	for range 20 {
		wg.Go(func() {
			if show.Book("Ada") {
				sold.Add(1)
			}
		})
	}
	wg.Wait()
	expect(t, sold.Load() == 3, fmt.Sprintf("There were 3 seats, and %d are sold", sold.Load()))
	expect(t, paid.Load() == 3, fmt.Sprintf("There were 3 seats, and %d visitors had to pay", paid.Load()))
	expectEqual(t, show.free, 0)`,
        },
        {
          label: "Lets visitors pay at the same time",
          code: `var paying atomic.Int32
	var late atomic.Bool
	all := make(chan bool)
	show := &Show{free: 3, pay: func(string) bool {
		if paying.Add(1) == 3 {
			close(all)
		}
		select {
		case <-all:
		case <-time.After(time.Second):
			late.Store(true)
		}
		return true
	}}
	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() { show.Book("Ada") })
	}
	wg.Wait()
	expect(t, !late.Load(), "A visitor had to wait until another one had paid")`,
        },
        {
          label: "Frees the seat if paying fails",
          code: `show := &Show{free: 1, pay: func(name string) bool { return name != "Broke" }}
	expectEqual(t, []bool{show.Book("Broke"), show.Book("Ada"), show.Book("Grace")}, []bool{false, true, false})
	expectEqual(t, show.free, 0)`,
        },
        {
          label: "Loses no seat if many payments fail",
          code: `show := &Show{free: 50, pay: func(name string) bool {
		runtime.Gosched()
		return false
	}}
	var wg sync.WaitGroup
	for range 20 {
		wg.Go(func() {
			for range 5000 {
				show.Book("Broke")
			}
		})
	}
	wg.Wait()
	expectEqual(t, show.free, 50)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "many-readers",
    title: "Many readers",
    steps: [
      {
        text: "This menu is safe. But `Get` only reads, and two goroutines that only read can't disturb each other. Still, they have to wait for each other here.",
        code: `package main

import (
	"fmt"
	"sync"
)

type Menu struct {
	mu     sync.Mutex
	prices map[string]int
}

func (m *Menu) Get(name string) int {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.prices[name]
}

func main() {
	menu := &Menu{prices: map[string]int{"tea": 2}}
	fmt.Println(menu.Get("tea"))
}`,
        focus: [9, 14, 15],
        seconds: 11,
      },
      {
        text: "A `sync.RWMutex` has two ways to lock. With `RLock` you only want to read. Any number of goroutines can have that lock at the same time.",
        code: `package main

import (
	"fmt"
	"sync"
)

type Menu struct {
	mu     sync.RWMutex
	prices map[string]int
}

func (m *Menu) Get(name string) int {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.prices[name]
}

func main() {
	menu := &Menu{prices: map[string]int{"tea": 2}}
	fmt.Println(menu.Get("tea"))
}`,
        focus: [9, 14, 15],
        seconds: 11,
      },
      {
        text: "To change something, you still use `Lock`. It waits until all the readers are done. While you have it, nobody else can read or write.",
        code: `package main

import (
	"fmt"
	"sync"
)

type Menu struct {
	mu     sync.RWMutex
	prices map[string]int
}

func (m *Menu) Get(name string) int {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.prices[name]
}

func (m *Menu) Set(name string, price int) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.prices[name] = price
}

func main() {
	menu := &Menu{prices: map[string]int{"tea": 2}}
	menu.Set("tea", 3)
	fmt.Println(menu.Get("tea"))
}`,
        focus: [19, 20, 21, 22, 23],
        seconds: 11,
      },
      {
        text: "An `RWMutex` has more to keep track of. It only pays off if you read much more than you write, and reading takes a while. If you're not sure, use a normal `Mutex`.",
        code: `package main

import (
	"fmt"
	"sync"
)

type Menu struct {
	mu     sync.RWMutex
	prices map[string]int
}

func (m *Menu) Get(name string) int {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.prices[name]
}

func (m *Menu) Set(name string, price int) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.prices[name] = price
}

func main() {
	menu := &Menu{prices: map[string]int{"tea": 2}}
	menu.Set("tea", 3)
	fmt.Println(menu.Get("tea"))
}`,
        focus: [9],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-library",
    title: "The library",
    assignment:
      "A library has a list of books and how many copies are on the shelf. Many people read the list, and only now and then something changes. Finish these methods of `Library`:\n\n- `Copies(title)` returns how many copies there are, or 0 if the library doesn't have the book.\n- `Each(visit)` calls `visit` for every book, in alphabetical order.\n- `Move(from, to, count)` takes copies away from one title, and adds them to another. If there aren't enough of `from`, nothing changes and it returns `false`.\n\n`visit` can be slow. While `Each` is busy, others must still be able to use `Copies` and `Each`. But `Move` has to wait until `Each` is completely done, so that nobody sees a list that changes halfway.\n\n`visit` never uses the library itself. You need to import `maps` and `slices` for the order.",
    starter: `package main

import (
	"fmt"
	"sync"
)

type Library struct {
	mu    sync.RWMutex
	books map[string]int
}

func (l *Library) Copies(title string) int {
	panic("todo")
}

func (l *Library) Each(visit func(title string, copies int)) {
	panic("todo")
}

func (l *Library) Move(from, to string, count int) bool {
	panic("todo")
}

func main() {
	library := &Library{books: map[string]int{"Emma": 3, "Dune": 1}}
	fmt.Println(library.Move("Emma", "Dune", 2))
	library.Each(func(title string, copies int) {
		fmt.Println(title, copies)
	})
}
`,
    solution: `package main

import (
	"fmt"
	"maps"
	"slices"
	"sync"
)

type Library struct {
	mu    sync.RWMutex
	books map[string]int
}

func (l *Library) Copies(title string) int {
	l.mu.RLock()
	defer l.mu.RUnlock()
	return l.books[title]
}

func (l *Library) Each(visit func(title string, copies int)) {
	l.mu.RLock()
	defer l.mu.RUnlock()
	for _, title := range slices.Sorted(maps.Keys(l.books)) {
		visit(title, l.books[title])
	}
}

func (l *Library) Move(from, to string, count int) bool {
	l.mu.Lock()
	defer l.mu.Unlock()
	if l.books[from] < count {
		return false
	}
	l.books[from] -= count
	l.books[to] += count
	return true
}

func main() {
	library := &Library{books: map[string]int{"Emma": 3, "Dune": 1}}
	fmt.Println(library.Move("Emma", "Dune", 2))
	library.Each(func(title string, copies int) {
		fmt.Println(title, copies)
	})
}
`,
    checks: {
      tests: [
        {
          label: "Moves copies, and visits in order",
          code: `l := &Library{books: map[string]int{"Emma": 3, "Dune": 1, "Ulysses": 2}}
	expectEqual(t, []bool{l.Move("Emma", "Dune", 2), l.Move("Emma", "Dune", 2), l.Move("Nothing", "Emma", 1)},
		[]bool{true, false, false})
	expectEqual(t, l.Copies("Nothing"), 0)
	for range 10 {
		var got []string
		l.Each(func(title string, copies int) { got = append(got, fmt.Sprint(title, " ", copies)) })
		expectEqual(t, got, []string{"Dune 3", "Emma 1", "Ulysses 2"})
	}`,
        },
        {
          label: "Lets others read during Each",
          code: `l := &Library{books: map[string]int{"Emma": 3}}
	done := make(chan bool, 1)
	l.Each(func(string, int) {
		go func() {
			l.Copies("Emma")
			l.Each(func(string, int) {})
			done <- true
		}()
		select {
		case <-done:
		case <-time.After(time.Second):
			t.Fatal("Nobody else could read while Each was busy")
		}
	})`,
        },
        {
          label: "Moves nothing during Each",
          code: `l := &Library{books: map[string]int{"Emma": 3, "Dune": 1}}
	done := make(chan bool, 1)
	total := 0
	l.Each(func(title string, copies int) {
		if total == 0 {
			go func() { done <- l.Move("Dune", "Emma", 1) }()
		}
		select {
		case <-done:
			t.Fatal("Move didn't wait until Each was done")
		case <-time.After(5 * time.Millisecond):
		}
		total += copies
	})
	expectEqual(t, total, 4)
	expectEqual(t, <-done, true)
	expectEqual(t, l.Copies("Emma"), 4)`,
        },
        {
          label: "Copies and Move wait for the lock",
          code: `l := &Library{books: map[string]int{"Emma": 3, "Dune": 1}}
	for name, method := range map[string]func(){
		"Copies": func() { l.Copies("Emma") },
		"Move":   func() { l.Move("Emma", "Dune", 1) },
	} {
		done := make(chan bool, 1)
		l.mu.Lock()
		go func() {
			method()
			done <- true
		}()
		select {
		case <-done:
			t.Fatalf("%s didn't wait, while someone else had the lock", name)
		case <-time.After(5 * time.Millisecond):
		}
		l.mu.Unlock()
		<-done
	}`,
        },
        {
          label: "Loses no copies",
          code: `l := &Library{books: map[string]int{"Emma": 1000, "Dune": 1000}}
	var wg sync.WaitGroup
	for i := range 8 {
		wg.Go(func() {
			for range 5000 {
				if i%2 == 0 {
					l.Move("Emma", "Dune", 1)
				} else {
					l.Move("Dune", "Emma", 1)
				}
			}
		})
	}
	wg.Wait()
	expectEqual(t, l.Copies("Emma")+l.Copies("Dune"), 2000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "atomic-and-once",
    title: "Atomic and once",
    steps: [
      {
        text: "For a single number you don't need a lock. An `atomic.Int64` does the reading, adding and writing in one step that can't be interrupted. This always prints 10.",
        code: `package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

func main() {
	var count atomic.Int64
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() { count.Add(1) })
	}
	wg.Wait()
	fmt.Println(count.Load())
}`,
        focus: [10, 13, 16],
        seconds: 11,
      },
      {
        text: "But it only protects that one step. If you read with `Load`, look at it, and then change it, others can get in between. For more than one step, use a mutex.",
        code: `package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

func main() {
	var count atomic.Int64
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() { count.Add(1) })
	}
	wg.Wait()
	fmt.Println(count.Load())
}`,
        focus: [13, 16],
        seconds: 11,
      },
      {
        text: "Sometimes something has to happen exactly once, whoever comes first. That's what `sync.Once` is for. Ten goroutines call `Do`, but this prints Loading one time.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	var once sync.Once
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			once.Do(func() { fmt.Println("Loading") })
		})
	}
	wg.Wait()
}`,
        focus: [9, 13],
        seconds: 11,
      },
      {
        text: "The other nine don't just skip it. They wait until the first one is done. So after `Do`, you can be sure that everything is loaded.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	var once sync.Once
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			once.Do(func() { fmt.Println("Loading") })
		})
	}
	wg.Wait()
}`,
        focus: [13],
        seconds: 10,
      },
      {
        text: "`sync.OnceValue` also remembers the result. It gives you a function that does the work at the first call, and returns the same answer after that. This prints Loading, 42 and 42.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	answer := sync.OnceValue(func() int {
		fmt.Println("Loading")
		return 42
	})
	fmt.Println(answer())
	fmt.Println(answer())
}`,
        focus: [9, 10, 11, 12],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "one-connection",
    title: "One connection",
    assignment:
      "Connecting to a database takes time, so a program does it when it's needed for the first time, and then keeps the connection.\n\nWrite `connectOnce`. It gets a function `connect`, and returns a function that gives the connection.\n\n- If `connect` succeeds, the result is remembered, and `connect` is never called again.\n- If `connect` fails, you return its error, and an empty text. That's **not** remembered: the next call tries again.\n- `connect` never runs twice at the same time. If someone is already connecting, the others wait. If it worked, they use that connection. If it didn't, the next one tries.\n\n`sync.OnceValues` works like `OnceValue`, but for two results. It's almost what you need, but not quite.",
    starter: `package main

import (
	"errors"
	"fmt"
	"sync"
)

func connectOnce(connect func() (string, error)) func() (string, error) {
	return sync.OnceValues(connect)
}

func main() {
	tries := 0
	get := connectOnce(func() (string, error) {
		tries++
		if tries == 1 {
			return "", errors.New("database is starting")
		}
		return fmt.Sprint("connection ", tries), nil
	})
	for range 3 {
		fmt.Println(get())
	}
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
	"sync"
)

func connectOnce(connect func() (string, error)) func() (string, error) {
	var mu sync.Mutex
	var connection string
	connected := false
	return func() (string, error) {
		mu.Lock()
		defer mu.Unlock()
		if connected {
			return connection, nil
		}
		result, err := connect()
		if err != nil {
			return "", err
		}
		connection, connected = result, true
		return connection, nil
	}
}

func main() {
	tries := 0
	get := connectOnce(func() (string, error) {
		tries++
		if tries == 1 {
			return "", errors.New("database is starting")
		}
		return fmt.Sprint("connection ", tries), nil
	})
	for range 3 {
		fmt.Println(get())
	}
}
`,
    checks: {
      tests: [
        {
          label: "Connects once, for everyone",
          code: `var calls, wrong atomic.Int32
	get := connectOnce(func() (string, error) {
		calls.Add(1)
		time.Sleep(2 * time.Millisecond)
		return "db", nil
	})
	expect(t, calls.Load() == 0, "It should only connect when someone needs it")
	var wg sync.WaitGroup
	for range 20 {
		wg.Go(func() {
			if db, err := get(); db != "db" || err != nil {
				wrong.Add(1)
			}
		})
	}
	wg.Wait()
	expect(t, calls.Load() == 1, fmt.Sprintf("20 goroutines asked at once, and connect was called %d times", calls.Load()))
	expect(t, wrong.Load() == 0, "Not everyone got the connection")`,
        },
        {
          label: "Tries again after an error",
          code: `down := errors.New("down")
	calls := 0
	get := connectOnce(func() (string, error) {
		calls++
		if calls < 3 {
			return "half", down
		}
		return fmt.Sprint("db ", calls), nil
	})
	var got []string
	for range 5 {
		db, err := get()
		got = append(got, fmt.Sprint(db, "/", err))
	}
	expectEqual(t, got, []string{"/down", "/down", "db 3/<nil>", "db 3/<nil>", "db 3/<nil>"})`,
        },
        {
          label: "Never connects twice at the same time",
          code: `var busy, calls atomic.Int32
	var together atomic.Bool
	get := connectOnce(func() (string, error) {
		if busy.Add(1) > 1 {
			together.Store(true)
		}
		time.Sleep(time.Millisecond)
		busy.Add(-1)
		if calls.Add(1) < 5 {
			return "", errors.New("down")
		}
		return "db", nil
	})
	var wg sync.WaitGroup
	for range 20 {
		wg.Go(func() { get() })
	}
	wg.Wait()
	expect(t, !together.Load(), "Two goroutines were connecting at the same time")
	expect(t, calls.Load() == 5, fmt.Sprintf("The 5th try works, but connect was called %d times", calls.Load()))`,
        },
        {
          label: "Remembers an empty text too",
          code: `calls := 0
	get := connectOnce(func() (string, error) { calls++; return "", nil })
	get()
	get()
	expectEqual(t, calls, 1)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "waiting-for-several-things",
    title: "Waiting for several things",
    steps: [
      {
        text: "`select` looks like a `switch`, but for channels. It waits until one of the cases can go on, and runs only that one. Here that's the coffee.",
        code: `package main

import "fmt"

func main() {
	tea, coffee := make(chan string), make(chan string)
	go func() { coffee <- "black" }()

	select {
	case kind := <-tea:
		fmt.Println("Tea:", kind)
	case kind := <-coffee:
		fmt.Println("Coffee:", kind)
	}
}`,
        focus: [9, 10, 12, 13],
        seconds: 10,
      },
      {
        text: "If several cases are ready, Go picks one at random. The one on top doesn't go first. So never count on the order of the cases.",
        code: `package main

import "fmt"

func main() {
	tea, coffee := make(chan string), make(chan string)
	go func() { coffee <- "black" }()

	select {
	case kind := <-tea:
		fmt.Println("Tea:", kind)
	case kind := <-coffee:
		fmt.Println("Coffee:", kind)
	}
}`,
        focus: [10, 12],
        seconds: 9,
      },
      {
        text: "With a `default`, it doesn't wait at all. If no case is ready right now, the `default` runs. Nobody sends anything here, so this prints Nothing yet.",
        code: `package main

import "fmt"

func main() {
	tea, coffee := make(chan string), make(chan string)

	select {
	case kind := <-tea:
		fmt.Println("Tea:", kind)
	case kind := <-coffee:
		fmt.Println("Coffee:", kind)
	default:
		fmt.Println("Nothing yet")
	}
}`,
        focus: [13, 14],
        seconds: 10,
      },
      {
        text: "`time.After` gives you a channel that gets a value after some time. As a case, that's a timeout: you wait for 2 milliseconds, and then you give up.",
        code: `package main

import (
	"fmt"
	"time"
)

func main() {
	tea, coffee := make(chan string), make(chan string)

	select {
	case kind := <-tea:
		fmt.Println("Tea:", kind)
	case kind := <-coffee:
		fmt.Println("Coffee:", kind)
	case <-time.After(2 * time.Millisecond):
		fmt.Println("Too late")
	}
}`,
        focus: [16, 17],
        seconds: 11,
      },
      {
        text: "A case can also send. This tries to put an order on the shelf, and if the shelf is full, it says so. The first order fits, the second one doesn't.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string, 1)

	for _, order := range []string{"tea", "coffee"} {
		select {
		case orders <- order:
			fmt.Println("Ordered", order)
		default:
			fmt.Println("No room for", order)
		}
	}
}`,
        focus: [6, 10, 11, 12, 13],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "not-forever",
    title: "Not forever",
    assignment:
      "Write `askWithin`. It calls `ask`, but doesn't wait for the answer forever.\n\n- If the answer is there within `limit`, return it right away, with `nil` as the error.\n- If not, return an empty text and `errTooLate`.\n\nYou can't stop `ask` from outside, so it may go on after you gave up. That's fine. But when it's done, its goroutine has to end. A goroutine that waits forever is never cleaned up, and that's called a **goroutine leak**. Think about what happens to an answer that nobody wants anymore.",
    starter: `package main

import (
	"errors"
	"fmt"
	"time"
)

var errTooLate = errors.New("too late")

func askWithin(limit time.Duration, ask func() string) (string, error) {
	return ask(), nil
}

func main() {
	slow := func() string {
		time.Sleep(20 * time.Millisecond)
		return "maybe"
	}
	fmt.Println(askWithin(time.Second, func() string { return "yes" }))
	fmt.Println(askWithin(time.Millisecond, slow))
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
	"time"
)

var errTooLate = errors.New("too late")

func askWithin(limit time.Duration, ask func() string) (string, error) {
	// With room for one answer, ask never has to wait for us.
	answer := make(chan string, 1)
	go func() { answer <- ask() }()
	select {
	case text := <-answer:
		return text, nil
	case <-time.After(limit):
		return "", errTooLate
	}
}

func main() {
	slow := func() string {
		time.Sleep(20 * time.Millisecond)
		return "maybe"
	}
	fmt.Println(askWithin(time.Second, func() string { return "yes" }))
	fmt.Println(askWithin(time.Millisecond, slow))
}
`,
    checks: {
      tests: [
        {
          label: "Returns an answer that's on time",
          code: `start := time.Now()
	got, err := askWithin(3*time.Second, func() string { return "yes" })
	expectEqual(t, []any{got, err}, []any{"yes", nil})
	expect(t, time.Since(start) < 2*time.Second, "The answer was there, but you kept waiting")`,
        },
        {
          label: "Gives up after the limit",
          code: `stop := make(chan bool)
	type result struct {
		text string
		err  error
	}
	results := make(chan result, 1)
	go func() {
		text, err := askWithin(time.Millisecond, func() string { <-stop; return "late" })
		results <- result{text, err}
	}()
	select {
	case got := <-results:
		close(stop)
		expectEqual(t, got, result{"", errTooLate})
	case <-time.After(time.Second):
		close(stop)
		t.Fatal("The limit was 1 millisecond, but it was still waiting after a second")
	}`,
        },
        {
          label: "Leaves no goroutines behind",
          code: `before := runtime.NumGoroutine()
	stop := make(chan bool)
	for range 10 {
		go askWithin(time.Millisecond, func() string { <-stop; return "late" })
	}
	time.Sleep(5 * time.Millisecond)
	for range 10 {
		askWithin(time.Millisecond, func() string { <-stop; return "late" })
	}
	close(stop)
	for range 1000 {
		if runtime.NumGoroutine() <= before {
			return
		}
		time.Sleep(time.Millisecond)
	}
	t.Fatalf("ask is done, but %d goroutines are still waiting", runtime.NumGoroutine()-before)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "stopping-with-a-context",
    title: "Stopping with a context",
    steps: [
      {
        text: "You can't stop a goroutine from outside. It has to stop by itself, so you have to tell it. For that, Go has the context: `WithCancel` gives you one, and a function to cancel it.",
        code: `package main

import (
	"context"
	"fmt"
	"sync"
)

func watch(ctx context.Context) {
	<-ctx.Done()
	fmt.Println("Stopped:", ctx.Err())
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	var wg sync.WaitGroup
	wg.Go(func() { watch(ctx) })
	cancel()
	wg.Wait()
}`,
        focus: [15, 17, 18],
        seconds: 13,
      },
      {
        text: "`Done` returns a channel that is closed when the context is canceled, and `Err` says why. It's like an `AbortSignal` in JavaScript.",
        code: `package main

import (
	"context"
	"fmt"
	"sync"
)

func watch(ctx context.Context) {
	<-ctx.Done()
	fmt.Println("Stopped:", ctx.Err())
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	var wg sync.WaitGroup
	wg.Go(func() { watch(ctx) })
	cancel()
	wg.Wait()
}`,
        focus: [10, 11],
        seconds: 10,
      },
      {
        text: "A value in a channel goes to one receiver. But a closed channel is noticed by everyone who waits for it. So one `cancel` stops all three.",
        code: `package main

import (
	"context"
	"fmt"
	"sync"
)

func watch(ctx context.Context) {
	<-ctx.Done()
	fmt.Println("Stopped:", ctx.Err())
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() { watch(ctx) })
	}
	cancel()
	wg.Wait()
}`,
        focus: [17, 18, 20],
        seconds: 10,
      },
      {
        text: "`WithTimeout` cancels by itself after some time. Call `cancel` anyway, with `defer`. That cleans up the timer if you're done earlier.",
        code: `package main

import (
	"context"
	"fmt"
	"time"
)

func watch(ctx context.Context) {
	<-ctx.Done()
	fmt.Println("Stopped:", ctx.Err())
}

func main() {
	base, limit := context.Background(), 2*time.Millisecond
	ctx, cancel := context.WithTimeout(base, limit)
	defer cancel()
	watch(ctx)
}`,
        focus: [15, 16, 17],
        seconds: 10,
      },
      {
        text: "A context is always made from another one. If the parent is canceled, all its children are too. The other way around, a child doesn't touch its parent.",
        code: `package main

import (
	"context"
	"fmt"
)

func watch(ctx context.Context) {
	<-ctx.Done()
	fmt.Println("Stopped:", ctx.Err())
}

func main() {
	parent, stop := context.WithCancel(context.Background())
	child, cancel := context.WithCancel(parent)
	defer cancel()
	stop()
	watch(child)
}`,
        focus: [14, 15, 17, 18],
        seconds: 11,
      },
      {
        text: "By convention, `ctx` is always the first parameter. Everything that can take long, like a request or a query, accepts one. You pass it on to whatever you call.",
        code: `package main

import (
	"context"
	"fmt"
)

func watch(ctx context.Context) {
	<-ctx.Done()
	fmt.Println("Stopped:", ctx.Err())
}

func main() {
	parent, stop := context.WithCancel(context.Background())
	child, cancel := context.WithCancel(parent)
	defer cancel()
	stop()
	watch(child)
}`,
        focus: [8, 18],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "until-you-say-stop",
    title: "Until you say stop",
    assignment:
      "Write `stream`. It returns a channel that keeps giving values, until the context is canceled. Each value comes from a call to `next`.\n\n- The values come out in the order in which `next` made them, and none are skipped.\n- After the context is canceled, the channel is closed, and the goroutine ends. It may still give a few values that were on their way.\n- That also has to work if nobody is receiving anymore. A goroutine that's stuck while sending doesn't notice that it should stop.\n\nThe function returns right away, and works in the background. `next` is always fast.",
    starter: `package main

import (
	"context"
	"fmt"
)

func stream[T any](ctx context.Context, next func() T) <-chan T {
	panic("todo")
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	n := 0
	double := func() int {
		n += 2
		return n
	}
	for value := range stream(ctx, double) {
		fmt.Println(value)
		if value == 6 {
			break
		}
	}
}
`,
    solution: `package main

import (
	"context"
	"fmt"
)

func stream[T any](ctx context.Context, next func() T) <-chan T {
	out := make(chan T)
	go func() {
		defer close(out)
		for {
			select {
			case out <- next():
			case <-ctx.Done():
				return
			}
		}
	}()
	return out
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	n := 0
	double := func() int {
		n += 2
		return n
	}
	for value := range stream(ctx, double) {
		fmt.Println(value)
		if value == 6 {
			break
		}
	}
}
`,
    checks: {
      tests: [
        {
          label: "Gives all values, in order",
          code: `ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	n := 0
	out := stream(ctx, func() int { n++; return n })
	for want := 1; want <= 100; want++ {
		select {
		case got := <-out:
			expectEqual(t, got, want)
		case <-time.After(time.Second):
			t.Fatalf("Value %d never came", want)
		}
	}`,
        },
        {
          label: "Closes the channel after a cancel",
          code: `ctx, cancel := context.WithCancel(context.Background())
	out := stream(ctx, func() string { return "tick" })
	<-out
	<-out
	cancel()
	for range 100 {
		select {
		case _, ok := <-out:
			if !ok {
				return
			}
		case <-time.After(time.Second):
			t.Fatal("The channel wasn't closed after the cancel")
		}
	}
	t.Fatal("After the cancel, there were still 100 more values")`,
        },
        {
          label: "Stops if nobody is receiving",
          code: `before := runtime.NumGoroutine()
	ctx, cancel := context.WithCancel(context.Background())
	for range 10 {
		out := stream(ctx, func() int { return 1 })
		<-out
	}
	time.Sleep(3 * time.Millisecond)
	cancel()
	for range 1000 {
		if runtime.NumGoroutine() <= before {
			return
		}
		time.Sleep(time.Millisecond)
	}
	t.Fatalf("After the cancel, %d of 10 goroutines are still there", runtime.NumGoroutine()-before)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "not-too-many-at-once",
    title: "Not too many at once",
    steps: [
      {
        text: "Goroutines are cheap, but what they do may not be. A website won't like a thousand requests at once. Here all ten jobs start at the same time.",
        code: `package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

func main() {
	var done atomic.Int64
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			done.Add(1) // Imagine a slow request here.
		})
	}
	wg.Wait()
	fmt.Println(done.Load(), "jobs done")
}`,
        focus: [12, 13, 14],
        seconds: 10,
      },
      {
        text: "A buffered channel can count for us. Whoever wants to work puts something in `slots`, and takes something out afterwards. With 3 in there, number 4 has to wait.",
        code: `package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

func main() {
	slots := make(chan struct{}, 3)
	var done atomic.Int64
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			slots <- struct{}{}
			defer func() { <-slots }()
			done.Add(1) // Imagine a slow request here.
		})
	}
	wg.Wait()
	fmt.Println(done.Load(), "jobs done")
}`,
        focus: [10, 15, 16],
        seconds: 12,
      },
      {
        text: "This is called a semaphore: a lock that several goroutines can have, up to a limit. What's in the channel doesn't matter, so we use the empty `struct{}`.",
        code: `package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

func main() {
	slots := make(chan struct{}, 3)
	var done atomic.Int64
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			slots <- struct{}{}
			defer func() { <-slots }()
			done.Add(1) // Imagine a slow request here.
		})
	}
	wg.Wait()
	fmt.Println(done.Load(), "jobs done")
}`,
        focus: [10, 15],
        seconds: 11,
      },
      {
        text: "The other way is a worker pool: a fixed number of goroutines that take jobs from a channel until it's empty and closed. Three workers never do more than three jobs at once.",
        code: `package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

func main() {
	jobs := make(chan int, 10)
	for n := range 10 {
		jobs <- n
	}
	close(jobs)
	var done atomic.Int64
	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() {
			for range jobs {
				done.Add(1) // Imagine a slow request here.
			}
		})
	}
	wg.Wait()
	fmt.Println(done.Load(), "jobs done")
}`,
        focus: [17, 18, 19, 20],
        seconds: 12,
      },
      {
        text: "Which one? A semaphore is easy to add to code that you have. A pool is better for a long stream of jobs, because it doesn't make a goroutine for each of them.",
        code: `package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

func main() {
	jobs := make(chan int, 10)
	for n := range 10 {
		jobs <- n
	}
	close(jobs)
	var done atomic.Int64
	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() {
			for range jobs {
				done.Add(1) // Imagine a slow request here.
			}
		})
	}
	wg.Wait()
	fmt.Println(done.Load(), "jobs done")
}`,
        focus: [17, 19],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-parking-lot",
    title: "The parking lot",
    assignment:
      "A parking lot has a fixed number of places, and drivers don't want to wait forever. Finish `Parking`, a semaphore that knows about contexts.\n\n- `newParking(places)` makes one. There is always at least one place.\n- `TryEnter()` takes a place if there is one, and returns `true`. If it's full, it returns `false` right away.\n- `Enter(ctx)` waits until there is a place, takes it, and returns `nil`. If the context is canceled before that, it returns the error of the context, and takes no place.\n- `Leave()` gives a place back. It's only called by someone who has one.\n\nIf the context was already canceled before the call, `Enter` always returns its error, also if there are free places. Remember how `select` chooses.",
    starter: `package main

import (
	"context"
	"fmt"
)

type Parking struct {
}

func newParking(places int) *Parking {
	panic("todo")
}

func (p *Parking) TryEnter() bool {
	panic("todo")
}

func (p *Parking) Enter(ctx context.Context) error {
	panic("todo")
}

func (p *Parking) Leave() {
	panic("todo")
}

func main() {
	parking := newParking(1)
	fmt.Println(parking.TryEnter())
	fmt.Println(parking.TryEnter())
	parking.Leave()
	fmt.Println(parking.Enter(context.Background()))
}
`,
    solution: `package main

import (
	"context"
	"fmt"
)

type Parking struct {
	cars chan struct{}
}

func newParking(places int) *Parking {
	return &Parking{cars: make(chan struct{}, places)}
}

func (p *Parking) TryEnter() bool {
	select {
	case p.cars <- struct{}{}:
		return true
	default:
		return false
	}
}

func (p *Parking) Enter(ctx context.Context) error {
	if err := ctx.Err(); err != nil {
		return err
	}
	select {
	case p.cars <- struct{}{}:
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

func (p *Parking) Leave() {
	<-p.cars
}

func main() {
	parking := newParking(1)
	fmt.Println(parking.TryEnter())
	fmt.Println(parking.TryEnter())
	parking.Leave()
	fmt.Println(parking.Enter(context.Background()))
}
`,
    checks: {
      tests: [
        {
          label: "Has room for a fixed number of cars",
          code: `p := newParking(2)
	expectEqual(t, []bool{p.TryEnter(), p.TryEnter(), p.TryEnter()}, []bool{true, true, false})
	p.Leave()
	expectEqual(t, p.Enter(context.Background()), nil)
	expectEqual(t, p.TryEnter(), false)`,
        },
        {
          label: "Waits until someone leaves",
          code: `p := newParking(1)
	p.TryEnter()
	entered := make(chan error, 1)
	go func() { entered <- p.Enter(context.Background()) }()
	select {
	case <-entered:
		t.Fatal("Enter didn't wait, while the parking lot was full")
	case <-time.After(5 * time.Millisecond):
	}
	p.Leave()
	select {
	case err := <-entered:
		expectEqual(t, err, nil)
	case <-time.After(time.Second):
		t.Fatal("There is a free place, but Enter still waits")
	}
	expectEqual(t, p.TryEnter(), false)`,
        },
        {
          label: "Stops waiting after a cancel",
          code: `p := newParking(1)
	p.TryEnter()
	ctx, cancel := context.WithCancel(context.Background())
	result := make(chan error, 1)
	go func() { result <- p.Enter(ctx) }()
	time.Sleep(2 * time.Millisecond)
	cancel()
	select {
	case err := <-result:
		expectEqual(t, err, context.Canceled)
	case <-time.After(time.Second):
		t.Fatal("The context is canceled, but Enter still waits")
	}
	p.Leave()
	expect(t, p.TryEnter(), "The driver who gave up still took a place")`,
        },
        {
          label: "Never enters if it was canceled before",
          code: `p := newParking(1)
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	for range 100 {
		expect(t, p.Enter(ctx) == context.Canceled, "The context was already canceled, but Enter took a place")
	}
	ctx, cancel = context.WithTimeout(context.Background(), 0)
	defer cancel()
	expectEqual(t, p.Enter(ctx), context.DeadlineExceeded)
	expect(t, p.TryEnter(), "The place should still be free")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "errors-from-goroutines",
    title: "Errors from goroutines",
    steps: [
      {
        text: "You can't get a result from `go check(name)`. The call returns right away, before there is one. So a goroutine has to put its error somewhere, like its own place in a slice.",
        code: `package main

import (
	"errors"
	"fmt"
	"sync"
)

func check(name string) error {
	if name == "" {
		return errors.New("empty name")
	}
	return nil
}

func main() {
	names := []string{"Ada", "", "Linus"}
	errs := make([]error, len(names))
	var wg sync.WaitGroup
	for i, name := range names {
		wg.Go(func() { errs[i] = check(name) })
	}
	wg.Wait()
	fmt.Println(errors.Join(errs...))
}`,
        focus: [18, 21],
        seconds: 13,
      },
      {
        text: "`errors.Join` makes one error of them all, and skips the ones that are `nil`. If everything went well, the result is `nil` too. Here it prints: empty name.",
        code: `package main

import (
	"errors"
	"fmt"
	"sync"
)

func check(name string) error {
	if name == "" {
		return errors.New("empty name")
	}
	return nil
}

func main() {
	names := []string{"Ada", "", "Linus"}
	errs := make([]error, len(names))
	var wg sync.WaitGroup
	for i, name := range names {
		wg.Go(func() { errs[i] = check(name) })
	}
	wg.Wait()
	fmt.Println(errors.Join(errs...))
}`,
        focus: [24],
        seconds: 11,
      },
      {
        text: "Often the first error is enough. A channel gives you the errors as they come in, so you can stop at the first one. This prints empty name too.",
        code: `package main

import (
	"errors"
	"fmt"
)

func check(name string) error {
	if name == "" {
		return errors.New("empty name")
	}
	return nil
}

func main() {
	names := []string{"Ada", "", "Linus"}
	errs := make(chan error, len(names))
	for _, name := range names {
		go func() { errs <- check(name) }()
	}
	for range names {
		if err := <-errs; err != nil {
			fmt.Println(err)
			break
		}
	}
}`,
        focus: [19, 21, 22, 23, 24],
        seconds: 11,
      },
      {
        text: "The buffer matters. After the `break`, nobody receives anymore. Without room for all the errors, the goroutines that are left would wait forever.",
        code: `package main

import (
	"errors"
	"fmt"
)

func check(name string) error {
	if name == "" {
		return errors.New("empty name")
	}
	return nil
}

func main() {
	names := []string{"Ada", "", "Linus"}
	errs := make(chan error, len(names))
	for _, name := range names {
		go func() { errs <- check(name) }()
	}
	for range names {
		if err := <-errs; err != nil {
			fmt.Println(err)
			break
		}
	}
}`,
        focus: [17, 24],
        seconds: 10,
      },
      {
        text: "The others still do their work for nothing. Give them a context, and cancel it at the first error. Then everything that checks the context can stop early.",
        code: `package main

import (
	"context"
	"errors"
	"fmt"
)

func check(ctx context.Context, name string) error {
	if name == "" {
		return errors.New("empty name")
	}
	return ctx.Err()
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	names := []string{"Ada", "", "Linus"}
	errs := make(chan error, len(names))
	for _, name := range names {
		go func() { errs <- check(ctx, name) }()
	}
	for range names {
		if err := <-errs; err != nil {
			fmt.Println(err)
			break
		}
	}
}`,
        focus: [9, 17, 18, 22],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "stop-at-the-first-error",
    title: "Stop at the first error",
    assignment:
      "Write `runAll`. It runs a list of jobs, with never more than `workers` of them at the same time.\n\n- If all jobs succeed, it returns `nil`.\n- If a job returns an error, `runAll` returns that error. If several fail, it's the first one that came in.\n- After an error, no new jobs are started. The jobs that are still running have to hear that they can stop. So give them a context that you cancel then.\n- It only returns when all the jobs that were started are done.\n- If the context that you get is canceled, no new jobs are started either. If that keeps a job from starting, and no job has failed, return the error of the context.\n\n`workers` is at least 1. If there are enough jobs, all the workers are busy. You'll need to import `sync`.",
    starter: `package main

import (
	"context"
	"errors"
	"fmt"
)

type Job func(ctx context.Context) error

func runAll(ctx context.Context, workers int, jobs []Job) error {
	panic("todo")
}

func main() {
	good := func(ctx context.Context) error {
		fmt.Println("This one works")
		return nil
	}
	bad := func(ctx context.Context) error {
		return errors.New("disk is full")
	}
	err := runAll(context.Background(), 1, []Job{good, bad, good})
	fmt.Println("Result:", err)
}
`,
    solution: `package main

import (
	"context"
	"errors"
	"fmt"
	"sync"
)

type Job func(ctx context.Context) error

func runAll(ctx context.Context, workers int, jobs []Job) error {
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()

	queue := make(chan Job, len(jobs))
	for _, job := range jobs {
		queue <- job
	}
	close(queue)

	var once sync.Once
	var first error
	fail := func(err error) {
		once.Do(func() {
			first = err
			cancel()
		})
	}

	var wg sync.WaitGroup
	for range workers {
		wg.Go(func() {
			for job := range queue {
				if err := ctx.Err(); err != nil {
					fail(err)
					return
				}
				if err := job(ctx); err != nil {
					fail(err)
				}
			}
		})
	}
	wg.Wait()
	return first
}

func main() {
	good := func(ctx context.Context) error {
		fmt.Println("This one works")
		return nil
	}
	bad := func(ctx context.Context) error {
		return errors.New("disk is full")
	}
	err := runAll(context.Background(), 1, []Job{good, bad, good})
	fmt.Println("Result:", err)
}
`,
    checks: {
      tests: [
        {
          label: "Runs every job once",
          code: `counts := make([]atomic.Int32, 40)
	var jobs []Job
	for i := range counts {
		jobs = append(jobs, func(context.Context) error { counts[i].Add(1); return nil })
	}
	expectEqual(t, runAll(context.Background(), 4, jobs), nil)
	for i := range counts {
		expectEqual(t, int(counts[i].Load()), 1)
	}
	expectEqual(t, runAll(context.Background(), 4, nil), nil)`,
        },
        {
          label: "Keeps all workers busy, but no more",
          code: `var busy, started atomic.Int32
	var tooMany, late atomic.Bool
	all := make(chan bool)
	job := func(context.Context) error {
		if busy.Add(1) > 3 {
			tooMany.Store(true)
		}
		if started.Add(1) == 3 {
			close(all)
		}
		select {
		case <-all:
		case <-time.After(500 * time.Millisecond):
			late.Store(true)
		}
		time.Sleep(time.Millisecond)
		busy.Add(-1)
		return nil
	}
	runAll(context.Background(), 3, slices.Repeat([]Job{job}, 12))
	expect(t, !late.Load(), "With 3 workers, there were never 3 jobs at the same time")
	expect(t, !tooMany.Load(), "With 3 workers, there were more than 3 jobs at the same time")`,
        },
        {
          label: "Starts nothing new after an error",
          code: `problem := errors.New("disk is full")
	for range 50 {
		started := 0
		good := func(context.Context) error { started++; return nil }
		bad := func(context.Context) error { started++; return problem }
		err := runAll(context.Background(), 1, []Job{good, bad, good, bad, good})
		expectEqual(t, err, problem)
		expectEqual(t, started, 2)
	}`,
        },
        {
          label: "Tells running jobs to stop, and waits for them",
          code: `problem := errors.New("disk is full")
	var running, stopped, extra atomic.Int32
	ready := make(chan bool)
	slow := func(ctx context.Context) error {
		if running.Add(1) == 2 {
			close(ready)
		}
		select {
		case <-ctx.Done():
			time.Sleep(2 * time.Millisecond)
			stopped.Add(1)
		case <-time.After(time.Second):
		}
		return ctx.Err()
	}
	bad := func(context.Context) error {
		select {
		case <-ready:
		case <-time.After(time.Second):
		}
		return problem
	}
	more := func(context.Context) error { extra.Add(1); return nil }
	err := runAll(context.Background(), 3, []Job{slow, slow, bad, more, more, more})
	expectEqual(t, err, problem)
	expect(t, stopped.Load() == 2, "The other two jobs weren't stopped, or runAll didn't wait for them")
	expect(t, extra.Load() == 0, "A new job was started after the error")`,
        },
        {
          label: "Listens to the context it gets",
          code: `ctx, cancel := context.WithCancel(context.Background())
	started := 0
	stop := func(context.Context) error { started++; cancel(); return nil }
	err := runAll(ctx, 1, []Job{stop, stop, stop})
	expect(t, errors.Is(err, context.Canceled), "The context was canceled halfway, so that should be the error")
	expectEqual(t, started, 1)
	err = runAll(ctx, 2, []Job{stop})
	expect(t, errors.Is(err, context.Canceled), "The context was canceled before, so that should be the error")
	expectEqual(t, started, 1)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-fastest-server",
    title: "The fastest server",
    assignment:
      "The same file is on several servers, and you don't know which one is fast today. So you ask them all at the same time, and use the first good answer. Write `fastest`.\n\n- Return the first answer without an error, as soon as it's there. An error of another server doesn't matter then.\n- After that, the other servers have to stop. So give them a context that you cancel. Don't wait until they really have.\n- If all of them fail, return an empty text, and all the errors joined with `errors.Join`, in the order of the servers.\n- If the context that you get is canceled, return its error right away, also if a server doesn't listen.\n- Without servers, return `errNoServers`.\n\nWhen the servers have stopped, no goroutine may be left behind.",
    starter: `package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

var errNoServers = errors.New("no servers")

type Server func(ctx context.Context) (string, error)

func fastest(ctx context.Context, servers []Server) (string, error) {
	panic("todo")
}

func main() {
	slow := func(ctx context.Context) (string, error) {
		select {
		case <-time.After(50 * time.Millisecond):
			return "slow answer", nil
		case <-ctx.Done():
			return "", ctx.Err()
		}
	}
	quick := func(ctx context.Context) (string, error) {
		return "quick answer", nil
	}
	fmt.Println(fastest(context.Background(), []Server{slow, quick}))
}
`,
    solution: `package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

var errNoServers = errors.New("no servers")

type Server func(ctx context.Context) (string, error)

type answer struct {
	index int
	text  string
	err   error
}

func fastest(ctx context.Context, servers []Server) (string, error) {
	if len(servers) == 0 {
		return "", errNoServers
	}
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()

	// With room for every answer, no server has to wait for us.
	answers := make(chan answer, len(servers))
	for i, server := range servers {
		go func() {
			text, err := server(ctx)
			answers <- answer{i, text, err}
		}()
	}

	errs := make([]error, len(servers))
	for range servers {
		select {
		case a := <-answers:
			if a.err == nil {
				return a.text, nil
			}
			errs[a.index] = a.err
		case <-ctx.Done():
			return "", ctx.Err()
		}
	}
	return "", errors.Join(errs...)
}

func main() {
	slow := func(ctx context.Context) (string, error) {
		select {
		case <-time.After(50 * time.Millisecond):
			return "slow answer", nil
		case <-ctx.Done():
			return "", ctx.Err()
		}
	}
	quick := func(ctx context.Context) (string, error) {
		return "quick answer", nil
	}
	fmt.Println(fastest(context.Background(), []Server{slow, quick}))
}
`,
    checks: {
      tests: [
        {
          label: "Returns the first good answer",
          code: `stubborn := make(chan bool)
	defer close(stubborn)
	waits := func(context.Context) (string, error) { <-stubborn; return "late", nil }
	fails := func(context.Context) (string, error) { return "wrong", errors.New("offline") }
	good := func(context.Context) (string, error) { time.Sleep(time.Millisecond); return "file", nil }
	done := make(chan []any, 1)
	go func() {
		text, err := fastest(context.Background(), []Server{waits, fails, good, fails})
		done <- []any{text, err}
	}()
	select {
	case got := <-done:
		expectEqual(t, got, []any{"file", nil})
	case <-time.After(time.Second):
		t.Fatal("There was a good answer, but you still waited for another server")
	}`,
        },
        {
          label: "Tells the other servers to stop",
          code: `stopped := make(chan bool, 2)
	started := make(chan bool, 2)
	slow := func(ctx context.Context) (string, error) {
		started <- true
		<-ctx.Done()
		stopped <- true
		return "", ctx.Err()
	}
	good := func(context.Context) (string, error) { <-started; <-started; return "file", nil }
	go fastest(context.Background(), []Server{slow, good, slow})
	for range 2 {
		select {
		case <-stopped:
		case <-time.After(time.Second):
			t.Fatal("After the first answer, another server was still busy")
		}
	}`,
        },
        {
          label: "Joins the errors if all servers fail",
          code: `first, last := make(chan bool), make(chan bool)
	a := func(context.Context) (string, error) {
		select {
		case <-first:
		case <-time.After(time.Second):
		}
		return "", errors.New("a is offline")
	}
	b := func(context.Context) (string, error) { defer close(first); <-last; return "half", errors.New("b is full") }
	c := func(context.Context) (string, error) { defer close(last); return "", errors.New("c is lost") }
	text, err := fastest(context.Background(), []Server{a, b, c})
	expect(t, err != nil, "All servers failed, so there should be an error")
	expectEqual(t, []string{text, err.Error()}, []string{"", "a is offline\\nb is full\\nc is lost"})
	text, err = fastest(context.Background(), nil)
	expectEqual(t, []any{text, err}, []any{"", errNoServers})`,
        },
        {
          label: "Stops right away if the context is canceled",
          code: `stubborn := make(chan bool)
	defer close(stubborn)
	ctx, cancel := context.WithCancel(context.Background())
	waits := func(context.Context) (string, error) { cancel(); <-stubborn; return "late", nil }
	done := make(chan error, 1)
	go func() {
		_, err := fastest(ctx, []Server{waits})
		done <- err
	}()
	select {
	case err := <-done:
		expect(t, errors.Is(err, context.Canceled), "The context was canceled, so that should be the error")
	case <-time.After(time.Second):
		t.Fatal("The context was canceled, but you still waited for a server")
	}`,
        },
        {
          label: "Leaves no goroutines behind",
          code: `time.Sleep(5 * time.Millisecond)
	before := runtime.NumGoroutine()
	for range 10 {
		stop := make(chan bool)
		waits := func(context.Context) (string, error) { <-stop; return "late", nil }
		good := func(context.Context) (string, error) { return "file", nil }
		fastest(context.Background(), []Server{waits, good, waits})
		close(stop)
	}
	for range 1000 {
		if runtime.NumGoroutine() <= before {
			return
		}
		time.Sleep(time.Millisecond)
	}
	t.Fatalf("All servers are done, but %d goroutines are still waiting", runtime.NumGoroutine()-before)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "ask-only-once",
    title: "Ask only once",
    assignment:
      "The last one. A weather app has a slow function that loads the forecast for a city. A hundred users open the app at once, and most of them live in the same few cities. Write a cache that loads each city only once.\n\n`newCache(load)` makes a `Cache`, and `Get(key)` returns the value for a key.\n\n- For each key, `load` succeeds only once. After that, you always get the same value.\n- If several goroutines ask for the same key while it's still loading, they don't start loading too. They wait, and all get the same result.\n- Different keys don't wait for each other. While `Delft` is loading, someone else can load `Breda`, or get a city that's already there.\n- If `load` returns an error, everyone who was waiting for it gets that error. But it isn't kept: the next `Get` after that loads again.\n\nOne lock around everything is safe, but breaks the third rule. Think about what you have to put in the map while you're still waiting for the value. Choose the fields yourself.",
    starter: `package main

import (
	"fmt"
	"sync"
	"time"
)

type Cache[K comparable, V any] struct {
	load func(K) (V, error)
}

func newCache[K comparable, V any](load func(K) (V, error)) *Cache[K, V] {
	return &Cache[K, V]{load: load}
}

func (c *Cache[K, V]) Get(key K) (V, error) {
	return c.load(key)
}

func main() {
	forecasts := newCache(func(city string) (string, error) {
		time.Sleep(time.Millisecond)
		fmt.Println("Loading", city)
		return "Sunny in " + city, nil
	})
	var wg sync.WaitGroup
	for range 5 {
		wg.Go(func() { forecasts.Get("Delft") })
	}
	wg.Wait()
	fmt.Println(forecasts.Get("Delft"))
}
`,
    solution: `package main

import (
	"fmt"
	"sync"
	"time"
)

type entry[V any] struct {
	// Closed when the value or the error is there.
	done  chan struct{}
	value V
	err   error
}

type Cache[K comparable, V any] struct {
	load    func(K) (V, error)
	mu      sync.Mutex
	entries map[K]*entry[V]
}

func newCache[K comparable, V any](load func(K) (V, error)) *Cache[K, V] {
	return &Cache[K, V]{load: load, entries: map[K]*entry[V]{}}
}

func (c *Cache[K, V]) Get(key K) (V, error) {
	c.mu.Lock()
	e, known := c.entries[key]
	if known {
		c.mu.Unlock()
		<-e.done
		return e.value, e.err
	}
	e = &entry[V]{done: make(chan struct{})}
	c.entries[key] = e
	c.mu.Unlock()

	// Only the goroutine that made the entry gets here.
	e.value, e.err = c.load(key)
	if e.err != nil {
		c.mu.Lock()
		delete(c.entries, key)
		c.mu.Unlock()
	}
	close(e.done)
	return e.value, e.err
}

func main() {
	forecasts := newCache(func(city string) (string, error) {
		time.Sleep(time.Millisecond)
		fmt.Println("Loading", city)
		return "Sunny in " + city, nil
	})
	var wg sync.WaitGroup
	for range 5 {
		wg.Go(func() { forecasts.Get("Delft") })
	}
	wg.Wait()
	fmt.Println(forecasts.Get("Delft"))
}
`,
    checks: {
      tests: [
        {
          label: "Loads each key only once",
          code: `var loads, wrong atomic.Int32
	c := newCache(func(n int) (int, error) {
		loads.Add(1)
		time.Sleep(2 * time.Millisecond)
		return n * 10, nil
	})
	var wg sync.WaitGroup
	for i := range 100 {
		wg.Go(func() {
			if got, err := c.Get(i % 4); got != i%4*10 || err != nil {
				wrong.Add(1)
			}
		})
	}
	wg.Wait()
	expect(t, loads.Load() == 4, fmt.Sprintf("There were 4 keys, but load was called %d times", loads.Load()))
	expect(t, wrong.Load() == 0, "Not everyone got the right value")`,
        },
        {
          label: "Remembers the value, also if it's empty",
          code: `loads := 0
	c := newCache(func(city string) (string, error) { loads++; return "", nil })
	for range 3 {
		got, err := c.Get("Delft")
		expectEqual(t, []any{got, err}, []any{"", nil})
	}
	expectEqual(t, loads, 1)`,
        },
        {
          label: "Different keys don't wait for each other",
          code: `loading, stop := make(chan bool, 1), make(chan bool)
	defer close(stop)
	c := newCache(func(city string) (string, error) {
		if city == "Delft" {
			loading <- true
			<-stop
		}
		return city, nil
	})
	c.Get("Leiden")
	go c.Get("Delft")
	<-loading
	for _, city := range []string{"Leiden", "Breda"} {
		done := make(chan string, 1)
		go func() {
			got, _ := c.Get(city)
			done <- got
		}()
		select {
		case got := <-done:
			expectEqual(t, got, city)
		case <-time.After(time.Second):
			t.Fatalf("Getting %s had to wait until Delft was loaded", city)
		}
	}`,
        },
        {
          label: "Tries again after an error",
          code: `offline := errors.New("offline")
	loads := 0
	c := newCache(func(city string) (string, error) {
		loads++
		if loads < 3 {
			return "", offline
		}
		return "sunny", nil
	})
	var got []any
	for range 4 {
		text, err := c.Get("Delft")
		got = append(got, text, err)
	}
	expectEqual(t, got, []any{"", offline, "", offline, "sunny", nil, "sunny", nil})
	expectEqual(t, loads, 3)`,
        },
        {
          label: "Everyone who waits gets the error",
          code: `offline := errors.New("offline")
	var loads, failed atomic.Int32
	c := newCache(func(city string) (string, error) {
		loads.Add(1)
		time.Sleep(5 * time.Millisecond)
		return "", offline
	})
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			if _, err := c.Get("Delft"); err == offline {
				failed.Add(1)
			}
		})
	}
	wg.Wait()
	expect(t, failed.Load() == 10, "Not everyone got the error")
	expect(t, loads.Load() < 10, "Everyone who was waiting loaded again, instead of using the error")`,
        },
      ],
    },
  },
]
