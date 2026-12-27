import type { Item } from "@/lib/roadmaps/types"

export const goroutinesAndChannels: Item[] = [
  {
    kind: "lesson",
    slug: "starting-a-goroutine",
    title: "Starting a goroutine",
    steps: [
      {
        text: "`boil` takes a moment. Here the egg has to wait until the water is ready, because Go runs one line after the other.",
        code: `package main

import (
	"fmt"
	"time"
)

func boil(what string) {
	time.Sleep(2 * time.Millisecond)
	fmt.Println(what, "is ready")
}

func main() {
	boil("Water")
	boil("Egg")
	fmt.Println("Done")
}`,
        focus: [8, 9, 14, 15],
        seconds: 9,
      },
      {
        text: "With `go` in front of a call, the function runs on its own, and `main` goes on right away. That's called a goroutine. But look at what this prints: only Done.",
        code: `package main

import (
	"fmt"
	"time"
)

func boil(what string) {
	time.Sleep(2 * time.Millisecond)
	fmt.Println(what, "is ready")
}

func main() {
	go boil("Water")
	go boil("Egg")
	fmt.Println("Done")
}`,
        focus: [14, 15, 16],
        seconds: 12,
      },
      {
        text: "`main` doesn't wait for goroutines. When `main` ends, the program ends, and everything that is still running stops with it.",
        code: `package main

import (
	"fmt"
	"time"
)

func boil(what string) {
	time.Sleep(2 * time.Millisecond)
	fmt.Println(what, "is ready")
}

func main() {
	go boil("Water")
	go boil("Egg")
	fmt.Println("Done")
}`,
        focus: [17],
        seconds: 9,
      },
      {
        text: "A `sync.WaitGroup` counts what is still busy. `Add` counts up when you start something, `Done` counts down when it's finished, and `Wait` waits for 0.",
        code: `package main

import (
	"fmt"
	"sync"
	"time"
)

func boil(what string) {
	time.Sleep(2 * time.Millisecond)
	fmt.Println(what, "is ready")
}

func main() {
	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		boil("Water")
	}()
	wg.Wait()
	fmt.Println("Done")
}`,
        focus: [15, 16, 18, 21],
        seconds: 12,
      },
      {
        text: "Since Go 1.25, `wg.Go` does all of that for you: it counts up, starts the goroutine, and counts down at the end. In older code you'll see `Add` and `Done`.",
        code: `package main

import (
	"fmt"
	"sync"
	"time"
)

func boil(what string) {
	time.Sleep(2 * time.Millisecond)
	fmt.Println(what, "is ready")
}

func main() {
	var wg sync.WaitGroup
	wg.Go(func() { boil("Water") })
	wg.Go(func() { boil("Egg") })
	wg.Wait()
	fmt.Println("Done")
}`,
        focus: [16, 17, 18],
        seconds: 12,
      },
      {
        text: "Both now boil at the same time, so it takes 2 milliseconds and not 4. You never know which one is ready first. Only Done is always last.",
        code: `package main

import (
	"fmt"
	"sync"
	"time"
)

func boil(what string) {
	time.Sleep(2 * time.Millisecond)
	fmt.Println(what, "is ready")
}

func main() {
	var wg sync.WaitGroup
	wg.Go(func() { boil("Water") })
	wg.Go(func() { boil("Egg") })
	wg.Wait()
	fmt.Println("Done")
}`,
        focus: [16, 17, 19],
        seconds: 11,
      },
      {
        text: "JavaScript runs your code on one thread, and only switches at an `await`. Goroutines can really run at once, on several processor cores. They're so light that thousands is normal.",
        code: `package main

import (
	"fmt"
	"sync"
	"time"
)

func boil(what string) {
	time.Sleep(2 * time.Millisecond)
	fmt.Println(what, "is ready")
}

func main() {
	var wg sync.WaitGroup
	wg.Go(func() { boil("Water") })
	wg.Go(func() { boil("Egg") })
	wg.Wait()
	fmt.Println("Done")
}`,
        focus: [16, 17],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "too-early",
    title: "Too early",
    assignment:
      "`lengths` counts the letters of every text, each in its own goroutine. Every goroutine writes to its own place in `result`, so they don't get in each other's way, and the order is always right.\n\nBut `main` prints only zeros. Find out what goes wrong, and add what's missing.\n\nThe texts have to be counted at the same time. So don't make them wait for each other, and leave the `time.Sleep` in.",
    starter: `package main

import (
	"fmt"
	"sync"
	"time"
)

func lengths(texts []string) []int {
	result := make([]int, len(texts))
	var wg sync.WaitGroup
	for i, text := range texts {
		wg.Go(func() {
			time.Sleep(time.Millisecond) // Counting takes a moment.
			result[i] = len(text)
		})
	}
	return result
}

func main() {
	fmt.Println(lengths([]string{"tea", "coffee", "milk"}))
}
`,
    solution: `package main

import (
	"fmt"
	"sync"
	"time"
)

func lengths(texts []string) []int {
	result := make([]int, len(texts))
	var wg sync.WaitGroup
	for i, text := range texts {
		wg.Go(func() {
			time.Sleep(time.Millisecond) // Counting takes a moment.
			result[i] = len(text)
		})
	}
	wg.Wait()
	return result
}

func main() {
	fmt.Println(lengths([]string{"tea", "coffee", "milk"}))
}
`,
    checks: {
      tests: [
        {
          label: "Counts every text",
          code: `expectEqual(t, lengths([]string{"tea", "coffee", "milk"}), []int{3, 6, 4})`,
        },
        {
          label: "Works without texts",
          code: `expectEqual(t, lengths([]string{}), []int{})`,
        },
        {
          label: "Counts them at the same time",
          code: `texts := make([]string, 1000)
	want := make([]int, 1000)
	for i := range texts {
		texts[i] = strings.Repeat("a", i%10)
		want[i] = i % 10
	}
	start := time.Now()
	got := lengths(texts)
	took := time.Since(start)
	expect(t, slices.Equal(got, want), "Not all of the 1000 texts were counted")
	expect(t, took < 700*time.Millisecond, "1000 texts took more than 700 milliseconds, so they seem to wait for each other")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "ask-everyone",
    title: "Ask everyone",
    assignment:
      "Write `askAll`. It asks every question with the function `ask`, and returns the answers in the same order as the questions.\n\n`ask` can be slow. So ask all the questions **at the same time**, each in its own goroutine, and return when you have all the answers. The answer to the last question may be the first one to come back.\n\nYou need `sync`, so import that too.",
    starter: `package main

import "fmt"

func askAll(questions []string, ask func(string) string) []string {
	panic("todo")
}

func main() {
	ask := func(question string) string {
		return "Yes, " + question
	}
	for _, answer := range askAll([]string{"tea", "cake"}, ask) {
		fmt.Println(answer)
	}
}
`,
    solution: `package main

import (
	"fmt"
	"sync"
)

func askAll(questions []string, ask func(string) string) []string {
	answers := make([]string, len(questions))
	var wg sync.WaitGroup
	for i, question := range questions {
		wg.Go(func() {
			answers[i] = ask(question)
		})
	}
	wg.Wait()
	return answers
}

func main() {
	ask := func(question string) string {
		return "Yes, " + question
	}
	for _, answer := range askAll([]string{"tea", "cake"}, ask) {
		fmt.Println(answer)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Returns all the answers",
          code: `got := askAll([]string{"a", "b", "a"}, strings.ToUpper)
	expectEqual(t, got, []string{"A", "B", "A"})
	expect(t, len(askAll(nil, strings.ToUpper)) == 0, "Without questions there are no answers")`,
        },
        {
          label: "Asks at the same time",
          code: `var busy atomic.Int32
	var late atomic.Bool
	all := make(chan bool)
	askAll([]string{"a", "b", "c"}, func(q string) string {
		if busy.Add(1) == 3 {
			close(all)
		}
		select {
		case <-all:
		case <-time.After(time.Second):
			late.Store(true)
		}
		return q
	})
	expect(t, !late.Load(), "A question was still waiting for the one before it")`,
        },
        {
          label: "Keeps the order if the last answer comes first",
          code: `var questions []string
	ready := make([]chan bool, 21)
	for i := range ready {
		ready[i] = make(chan bool)
	}
	for i := range 20 {
		questions = append(questions, strconv.Itoa(i))
	}
	close(ready[20])
	got := askAll(questions, func(q string) string {
		i, _ := strconv.Atoi(q)
		select {
		case <-ready[i+1]:
		case <-time.After(300 * time.Millisecond):
		}
		close(ready[i])
		return q
	})
	expectEqual(t, got, questions)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "channels",
    title: "Channels",
    steps: [
      {
        text: 'A channel is a pipe between goroutines. This one is for texts. `orders <- "tea"` sends something in, and `<-orders` takes it out. The arrow shows which way it goes.',
        code: `package main

import "fmt"

func main() {
	orders := make(chan string)
	go func() {
		orders <- "tea"
	}()
	fmt.Println(<-orders)
}`,
        focus: [6, 8, 10],
        seconds: 12,
      },
      {
        text: "Receiving waits until there is something. So this always prints tea, and you don't need a `WaitGroup`. It feels like `await`, but any function can do it.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string)
	go func() {
		orders <- "tea"
	}()
	fmt.Println(<-orders)
}`,
        focus: [10],
        seconds: 11,
      },
      {
        text: "Sending waits too, until someone receives. The two goroutines meet: one hands it over, the other takes it. Then both go on. So “cake” is only sent after “tea” is taken.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string)
	go func() {
		orders <- "tea"
		orders <- "cake"
	}()
	fmt.Println(<-orders)
	fmt.Println(<-orders)
}`,
        focus: [8, 9, 11, 12],
        seconds: 12,
      },
      {
        text: "What if you leave out `go`? Then `main` itself waits at the first send, and never gets to the line that receives. That's a deadlock: everyone waits, and nobody can go on.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string)
	go func() {
		orders <- "tea"
		orders <- "cake"
	}()
	fmt.Println(<-orders)
	fmt.Println(<-orders)
}`,
        focus: [7, 8, 11],
        seconds: 12,
      },
      {
        text: "If every goroutine is waiting, Go stops the program with “all goroutines are asleep - deadlock!”. A third receive here would do that, because nobody sends a third order.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string)
	go func() {
		orders <- "tea"
		orders <- "cake"
	}()
	fmt.Println(<-orders)
	fmt.Println(<-orders)
}`,
        focus: [11, 12],
        seconds: 12,
      },
      {
        text: "A channel is a normal value, so you can give it to a function. It isn't copied: both sides use the same channel.",
        code: `package main

import "fmt"

func order(orders chan string) {
	orders <- "tea"
	orders <- "cake"
}

func main() {
	orders := make(chan string)
	go order(orders)
	fmt.Println(<-orders)
	fmt.Println(<-orders)
}`,
        focus: [5, 6, 7, 12],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "two-halves",
    title: "Two halves",
    assignment:
      "`sumInHalves` adds up a long list with two goroutines: one for the first half, and one for the second half. Both send their result to the same channel.\n\nAt least, that was the plan. Run it, and Go says that there is a deadlock. Find out who is waiting for what.\n\nThere are two mistakes, and you only see the second one after fixing the first. Leave `sum` as it is.",
    starter: `package main

import "fmt"

func sum(numbers []int, result chan int) {
	total := 0
	for _, n := range numbers {
		total += n
	}
	result <- total
}

func sumInHalves(numbers []int) int {
	result := make(chan int)
	half := len(numbers) / 2
	sum(numbers[:half], result)
	sum(numbers[half:], result)
	return <-result
}

func main() {
	fmt.Println(sumInHalves([]int{1, 2, 3, 4}))
}
`,
    solution: `package main

import "fmt"

func sum(numbers []int, result chan int) {
	total := 0
	for _, n := range numbers {
		total += n
	}
	result <- total
}

func sumInHalves(numbers []int) int {
	result := make(chan int)
	half := len(numbers) / 2
	go sum(numbers[:half], result)
	go sum(numbers[half:], result)
	return <-result + <-result
}

func main() {
	fmt.Println(sumInHalves([]int{1, 2, 3, 4}))
}
`,
    checks: {
      tests: [
        {
          label: "Adds up both halves",
          code: `expectEqual(t, sumInHalves([]int{1, 2, 3, 4}), 10)`,
        },
        {
          label: "Works for an odd number of values",
          code: `expectEqual(t, sumInHalves([]int{5, 10, 100}), 115)
	expectEqual(t, sumInHalves([]int{7}), 7)`,
        },
        {
          label: "Works for an empty list",
          code: `expectEqual(t, sumInHalves(nil), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "closing-a-channel",
    title: "Closing a channel",
    steps: [
      {
        text: "With `range`, you receive from a channel until it's closed. You don't have to know how many values there are. This prints 0, 1 and 2.",
        code: `package main

import "fmt"

func count(numbers chan int) {
	for n := range 3 {
		numbers <- n
	}
	close(numbers)
}

func main() {
	numbers := make(chan int)
	go count(numbers)
	for n := range numbers {
		fmt.Println(n)
	}
}`,
        focus: [15, 16, 17],
        seconds: 10,
      },
      {
        text: "`close` says: nothing more will come. Without that line, the loop would wait for a fourth number, and the program would end in a deadlock.",
        code: `package main

import "fmt"

func count(numbers chan int) {
	for n := range 3 {
		numbers <- n
	}
	close(numbers)
}

func main() {
	numbers := make(chan int)
	go count(numbers)
	for n := range numbers {
		fmt.Println(n)
	}
}`,
        focus: [9, 15],
        seconds: 10,
      },
      {
        text: "Only the sender should close a channel, because only the sender knows when it's done. Sending to a closed channel is a panic, and closing it twice as well.",
        code: `package main

import "fmt"

func count(numbers chan int) {
	for n := range 3 {
		numbers <- n
	}
	close(numbers)
}

func main() {
	numbers := make(chan int)
	go count(numbers)
	for n := range numbers {
		fmt.Println(n)
	}
}`,
        focus: [5, 9],
        seconds: 11,
      },
      {
        text: "Receiving from a closed channel never waits. You get the zero value right away. With a second variable, you can see the difference: the last line prints 0 false.",
        code: `package main

import "fmt"

func count(numbers chan int) {
	for n := range 3 {
		numbers <- n
	}
	close(numbers)
}

func main() {
	numbers := make(chan int)
	go count(numbers)
	for n := range numbers {
		fmt.Println(n)
	}
	n, ok := <-numbers
	fmt.Println(n, ok)
}`,
        focus: [18, 19],
        seconds: 11,
      },
      {
        text: "A channel isn't like a file: you don't have to close it to clean up. Only do it if the receiver needs to know that it's over, like this loop.",
        code: `package main

import "fmt"

func count(numbers chan int) {
	for n := range 3 {
		numbers <- n
	}
	close(numbers)
}

func main() {
	numbers := make(chan int)
	go count(numbers)
	for n := range numbers {
		fmt.Println(n)
	}
}`,
        focus: [9, 15],
        seconds: 10,
      },
    ],
  },
  {
    kind: "lesson",
    slug: "one-way-channels",
    title: "One-way channels",
    steps: [
      {
        text: "This is a common shape: a function that makes a channel, starts a goroutine that fills it, and returns the channel right away. The work goes on in the background.",
        code: `package main

import "fmt"

func count(max int) chan int {
	numbers := make(chan int)
	go func() {
		defer close(numbers)
		for n := range max {
			numbers <- n
		}
	}()
	return numbers
}

func main() {
	for n := range count(3) {
		fmt.Println(n)
	}
}`,
        focus: [5, 6, 7, 13],
        seconds: 11,
      },
      {
        text: "But now everyone who gets the channel can also send to it, or close it. `<-chan int` is a channel that you can only receive from. The arrow points out of the channel.",
        code: `package main

import "fmt"

func count(max int) <-chan int {
	numbers := make(chan int)
	go func() {
		defer close(numbers)
		for n := range max {
			numbers <- n
		}
	}()
	return numbers
}

func main() {
	for n := range count(3) {
		fmt.Println(n)
	}
}`,
        focus: [5],
        seconds: 12,
      },
      {
        text: "It's still the same channel, only with fewer rights. Now a mistake like this one doesn't compile.",
        code: `package main

import "fmt"

func count(max int) <-chan int {
	numbers := make(chan int)
	go func() {
		defer close(numbers)
		for n := range max {
			numbers <- n
		}
	}()
	return numbers
}

func main() {
	numbers := count(3)
	close(numbers)
	fmt.Println(<-numbers)
}`,
        focus: [17, 18],
        seconds: 8,
        fails: true,
      },
      {
        text: "The other way around is `chan<- int`: a channel that you can only send to, or close. Go turns a normal channel into a one-way channel by itself.",
        code: `package main

import "fmt"

func fill(numbers chan<- int, max int) {
	defer close(numbers)
	for n := range max {
		numbers <- n
	}
}

func count(max int) <-chan int {
	numbers := make(chan int)
	go fill(numbers, max)
	return numbers
}

func main() {
	for n := range count(3) {
		fmt.Println(n)
	}
}`,
        focus: [5, 14, 15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "hailstones",
    title: "Hailstones",
    assignment:
      "Take a number. If it's even, divide it by 2. If it's odd, multiply it by 3 and add 1. Do the same with the result, and go on until you get to 1. The numbers go up and down like a hailstone in a cloud.\n\nWrite `hailstones`. It returns a channel that you can only receive from, and that gives all the numbers, including the start and the 1 at the end. After that, it closes the channel.\n\nFor 6, that's 6, 3, 10, 5, 16, 8, 4, 2, 1. For 1, it's only 1. The start is always at least 1.\n\nThe function has to return right away, and do its work in the background. Write its first line yourself.",
    starter: `package main

import "fmt"

// Write hailstones here.

func main() {
	for n := range hailstones(6) {
		fmt.Println(n)
	}
}
`,
    solution: `package main

import "fmt"

func hailstones(start int) <-chan int {
	numbers := make(chan int)
	go func() {
		defer close(numbers)
		n := start
		for n != 1 {
			numbers <- n
			if n%2 == 0 {
				n /= 2
			} else {
				n = n*3 + 1
			}
		}
		numbers <- 1
	}()
	return numbers
}

func main() {
	for n := range hailstones(6) {
		fmt.Println(n)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Gives all the numbers, and closes the channel",
          code: `var got []int
	for n := range hailstones(6) {
		got = append(got, n)
	}
	expectEqual(t, got, []int{6, 3, 10, 5, 16, 8, 4, 2, 1})`,
        },
        {
          label: "Gives only 1 if you start at 1",
          code: `var got []int
	for n := range hailstones(1) {
		got = append(got, n)
	}
	expectEqual(t, got, []int{1})`,
        },
        {
          label: "Returns a channel you can only receive from",
          code: `var result any = hailstones(2)
	_, ok := result.(<-chan int)
	expect(t, ok, fmt.Sprintf("The type of the result is %T", result))`,
        },
        {
          label: "Works for a long row, and for two at once",
          code: `count := 0
	a, b := hailstones(27), hailstones(27)
	for n := range a {
		expectEqual(t, <-b, n)
		count++
	}
	expectEqual(t, count, 112)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "buffered-channels",
    title: "Buffered channels",
    steps: [
      {
        text: "With a number behind the type, a channel has a buffer: a shelf with room for that many values. Now `main` can send two orders without anyone receiving.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string, 2)
	orders <- "tea"
	orders <- "cake"
	fmt.Println(<-orders)
	fmt.Println(<-orders)
}`,
        focus: [6, 7, 8],
        seconds: 11,
      },
      {
        text: "`len` says how many values are waiting, and `cap` how many fit. They come out in the same order as they went in. This prints 2 2 first.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string, 2)
	orders <- "tea"
	orders <- "cake"
	fmt.Println(len(orders), cap(orders))
	fmt.Println(<-orders)
	fmt.Println(<-orders)
}`,
        focus: [9],
        seconds: 10,
      },
      {
        text: "If the shelf is full, a send waits again. A third order here, before the first receive, would be a deadlock. Now there's room for it, because tea is gone.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string, 2)
	orders <- "tea"
	orders <- "cake"
	fmt.Println(<-orders)
	orders <- "soup"
	fmt.Println(<-orders)
	fmt.Println(<-orders)
}`,
        focus: [9, 10],
        seconds: 11,
      },
      {
        text: "That limit is useful. A sender that's too fast has to wait, and can't fill up the memory. This is called backpressure.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string, 2)
	orders <- "tea"
	orders <- "cake"
	fmt.Println(<-orders)
	orders <- "soup"
	fmt.Println(<-orders)
	fmt.Println(<-orders)
}`,
        focus: [6, 10],
        seconds: 9,
      },
      {
        text: "You can close a channel while there is still something on the shelf. The receiver gets all of that first. Only then the loop ends.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string, 2)
	orders <- "tea"
	orders <- "cake"
	close(orders)
	for order := range orders {
		fmt.Println(order)
	}
}`,
        focus: [9, 10, 11, 12],
        seconds: 10,
      },
      {
        text: "Don't use a buffer to make a deadlock go away. Often it only comes back later, with more values. Without a buffer, you notice mistakes right away.",
        code: `package main

import "fmt"

func main() {
	orders := make(chan string, 2)
	orders <- "tea"
	orders <- "cake"
	close(orders)
	for order := range orders {
		fmt.Println(order)
	}
}`,
        focus: [6],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "read-ahead",
    title: "Read ahead",
    assignment:
      "A video player loads the next pieces of a film while you're still watching the current one. Write `readAhead`, which does that for any channel.\n\nIt returns a new channel with the same values in the same order. In the background it already takes values from `in`, also if nobody asks for them yet. `size` of them can wait in the new channel.\n\nSo if nobody receives anything, it takes `size + 1` values from `in`: `size` are waiting, and it has one more in its hand. After that it has to wait. `size` can be 0.\n\nIf `in` is closed, the new channel is closed after the last value.",
    starter: `package main

import "fmt"

func readAhead[T any](in <-chan T, size int) <-chan T {
	return in
}

func main() {
	film := make(chan string)
	go func() {
		defer close(film)
		for i := range 4 {
			film <- fmt.Sprint("piece ", i+1)
		}
	}()
	for piece := range readAhead(film, 2) {
		fmt.Println(piece)
	}
}
`,
    solution: `package main

import "fmt"

func readAhead[T any](in <-chan T, size int) <-chan T {
	out := make(chan T, size)
	go func() {
		defer close(out)
		for value := range in {
			out <- value
		}
	}()
	return out
}

func main() {
	film := make(chan string)
	go func() {
		defer close(film)
		for i := range 4 {
			film <- fmt.Sprint("piece ", i+1)
		}
	}()
	for piece := range readAhead(film, 2) {
		fmt.Println(piece)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Passes on everything, in the same order",
          code: `for _, size := range []int{0, 1, 5, 50} {
		in := make(chan int)
		go func() {
			defer close(in)
			for i := range 20 {
				in <- i
			}
		}()
		next := 0
		for n := range readAhead(in, size) {
			expectEqual(t, n, next)
			next++
		}
		expectEqual(t, next, 20)
	}`,
        },
        {
          label: "Takes values before anyone asks",
          code: `for _, size := range []int{0, 1, 3} {
		in := make(chan int)
		out := readAhead(in, size)
		for i := range size + 1 {
			select {
			case in <- i:
			case <-time.After(time.Second):
				t.Fatalf("With size %d and nobody receiving, it took only %d values", size, i)
			}
		}
		close(in)
		for range out {
		}
	}`,
        },
        {
          label: "Takes no more than fits",
          code: `in := make(chan int)
	out := readAhead(in, 2)
	for i := range 3 {
		select {
		case in <- i:
		case <-time.After(time.Second):
			t.Fatalf("With size 2 and nobody receiving, it took only %d values", i)
		}
	}
	select {
	case in <- 3:
		t.Fatal("With size 2 and nobody receiving, it took a fourth value")
	case <-time.After(5 * time.Millisecond):
	}
	close(in)
	for range out {
	}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "pipelines",
    title: "Pipelines",
    steps: [
      {
        text: "Think of a channel as a conveyor belt. This one has four numbers on it, and then it's closed. `main` stands at the end, and prints what comes by.",
        code: `package main

import "fmt"

func main() {
	numbers := make(chan int, 4)
	for n := range 4 {
		numbers <- n
	}
	close(numbers)
	for n := range numbers {
		fmt.Println(n)
	}
}`,
        focus: [6, 7, 8, 9, 10, 11],
        seconds: 10,
      },
      {
        text: "`square` is a station along the belt. It takes numbers from one channel, does something with them, and puts the results on a new channel.",
        code: `package main

import "fmt"

func square(in <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for n := range in {
			out <- n * n
		}
	}()
	return out
}

func main() {
	numbers := make(chan int, 4)
	for n := range 4 {
		numbers <- n
	}
	close(numbers)
	for n := range square(numbers) {
		fmt.Println(n)
	}
}`,
        focus: [5, 9, 10],
        seconds: 11,
      },
      {
        text: "Together this is a pipeline. Every station has its own goroutine, so they work at the same time. While `main` prints a number, `square` can already work on the next one.",
        code: `package main

import "fmt"

func square(in <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for n := range in {
			out <- n * n
		}
	}()
	return out
}

func main() {
	numbers := make(chan int, 4)
	for n := range 4 {
		numbers <- n
	}
	close(numbers)
	for n := range square(numbers) {
		fmt.Println(n)
	}
}`,
        focus: [7, 22],
        seconds: 12,
      },
      {
        text: "Closing goes along the belt as well. When `numbers` is empty and closed, the loop in `square` ends, and then `square` closes its own channel. So `main` stops too.",
        code: `package main

import "fmt"

func square(in <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for n := range in {
			out <- n * n
		}
	}()
	return out
}

func main() {
	numbers := make(chan int, 4)
	for n := range 4 {
		numbers <- n
	}
	close(numbers)
	for n := range square(numbers) {
		fmt.Println(n)
	}
}`,
        focus: [8, 9, 21],
        seconds: 12,
      },
      {
        text: "A station takes a channel and returns one, so you can put as many behind each other as you like. This prints 0, 1, 16 and 81.",
        code: `package main

import "fmt"

func square(in <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for n := range in {
			out <- n * n
		}
	}()
	return out
}

func main() {
	numbers := make(chan int, 4)
	for n := range 4 {
		numbers <- n
	}
	close(numbers)
	for n := range square(square(numbers)) {
		fmt.Println(n)
	}
}`,
        focus: [22],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "only-the-changes",
    title: "Only the changes",
    assignment:
      "A thermometer sends the temperature every second, and most of the time it's the same as before. Write `changes`, a station in a pipeline that only passes on a temperature if it's different from the one before it.\n\nFrom 18, 18, 19, 19, 18 you get 18, 19, 18.\n\n- The first temperature is always passed on, whatever it is.\n- Pass a change on right away. Don't wait for the next temperature.\n- If the channel you get is closed, close yours too.",
    starter: `package main

import "fmt"

func changes(in <-chan int) <-chan int {
	return in
}

func main() {
	degrees := make(chan int)
	go func() {
		defer close(degrees)
		for _, n := range []int{18, 18, 19, 19, 18} {
			degrees <- n
		}
	}()
	for n := range changes(degrees) {
		fmt.Println(n)
	}
}
`,
    solution: `package main

import "fmt"

func changes(in <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		first := true
		last := 0
		for n := range in {
			if first || n != last {
				out <- n
			}
			first = false
			last = n
		}
	}()
	return out
}

func main() {
	degrees := make(chan int)
	go func() {
		defer close(degrees)
		for _, n := range []int{18, 18, 19, 19, 18} {
			degrees <- n
		}
	}()
	for n := range changes(degrees) {
		fmt.Println(n)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Leaves out what stays the same",
          code: `in := make(chan int, 9)
	for _, n := range []int{18, 18, 19, 19, 19, 18, 20} {
		in <- n
	}
	close(in)
	var got []int
	for n := range changes(in) {
		got = append(got, n)
	}
	expectEqual(t, got, []int{18, 19, 18, 20})`,
        },
        {
          label: "Always passes on the first one",
          code: `for _, first := range []int{0, -1, 5} {
		in := make(chan int, 2)
		in <- first
		in <- first
		close(in)
		var got []int
		for n := range changes(in) {
			got = append(got, n)
		}
		expectEqual(t, got, []int{first})
	}`,
        },
        {
          label: "Doesn't wait for the next one",
          code: `in := make(chan int, 1)
	defer close(in)
	out := changes(in)
	for _, n := range []int{4, 5} {
		in <- n
		select {
		case got := <-out:
			expectEqual(t, got, n)
		case <-time.After(time.Second):
			t.Fatal("A change wasn't passed on until the next temperature")
		}
	}`,
        },
        {
          label: "Closes the channel if there is nothing",
          code: `in := make(chan int)
	close(in)
	n, ok := <-changes(in)
	expectEqual(t, []any{n, ok}, []any{0, false})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "boxes-of-six",
    title: "Boxes of six",
    assignment:
      "Eggs come along on a belt, and have to go into boxes. Write `pack`, a station that collects values and passes them on together, as a slice.\n\nWith a size of 2, the eggs 1, 2, 3, 4, 5 become `[1 2]`, `[3 4]` and `[5]`.\n\n- It works for values of any type. The size is always at least 1.\n- Send a box as soon as it's full. Don't wait for the next egg.\n- If the belt stops, the last box can be half full. An empty box is never sent.\n- Whoever gets a box can keep it. What's in it must not change later.",
    starter: `package main

import "fmt"

func pack[T any](in <-chan T, size int) <-chan []T {
	panic("todo")
}

func main() {
	eggs := make(chan int)
	go func() {
		defer close(eggs)
		for n := range 8 {
			eggs <- n + 1
		}
	}()
	for box := range pack(eggs, 6) {
		fmt.Println(box)
	}
}
`,
    solution: `package main

import "fmt"

func pack[T any](in <-chan T, size int) <-chan []T {
	out := make(chan []T)
	go func() {
		defer close(out)
		var box []T
		for item := range in {
			box = append(box, item)
			if len(box) == size {
				out <- box
				box = nil
			}
		}
		if len(box) > 0 {
			out <- box
		}
	}()
	return out
}

func main() {
	eggs := make(chan int)
	go func() {
		defer close(eggs)
		for n := range 8 {
			eggs <- n + 1
		}
	}()
	for box := range pack(eggs, 6) {
		fmt.Println(box)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Fills the boxes, also the last one",
          code: `in := make(chan int, 9)
	for n := range 5 {
		in <- n + 1
	}
	close(in)
	var got [][]int
	for box := range pack(in, 2) {
		got = append(got, box)
	}
	expectEqual(t, got, [][]int{{1, 2}, {3, 4}, {5}})`,
        },
        {
          label: "Never sends an empty box",
          code: `for _, count := range []int{0, 3, 6} {
		in := make(chan string, 6)
		for range count {
			in <- "egg"
		}
		close(in)
		boxes := 0
		for box := range pack(in, 3) {
			expectEqual(t, box, []string{"egg", "egg", "egg"})
			boxes++
		}
		expectEqual(t, boxes, count/3)
	}`,
        },
        {
          label: "Sends a box as soon as it's full",
          code: `in := make(chan int, 4)
	defer close(in)
	out := pack(in, 2)
	for n := range 2 {
		in <- n
		in <- n
		select {
		case box := <-out:
			expectEqual(t, box, []int{n, n})
		case <-time.After(time.Second):
			t.Fatal("The box is full, but it wasn't sent")
		}
	}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "sharing-the-work",
    title: "Sharing the work",
    steps: [
      {
        text: "One worker takes jobs from a channel and sends back the results. When there are no more jobs, it closes `results`. The sum is 285.",
        code: `package main

import "fmt"

func main() {
	jobs, results := make(chan int, 10), make(chan int)
	for n := range 10 {
		jobs <- n
	}
	close(jobs)

	go func() {
		defer close(results)
		for n := range jobs {
			results <- n * n
		}
	}()

	sum := 0
	for n := range results {
		sum += n
	}
	fmt.Println(sum)
}`,
        focus: [12, 13, 14, 15, 16, 17],
        seconds: 11,
      },
      {
        text: "Several goroutines can receive from the same channel. Each job goes to only one of them: whoever is free. That's called fan-out. Now three workers share the jobs.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	jobs, results := make(chan int, 10), make(chan int)
	for n := range 10 {
		jobs <- n
	}
	close(jobs)

	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() {
			for n := range jobs {
				results <- n * n
			}
		})
	}
	go func() {
		wg.Wait()
		close(results)
	}()

	sum := 0
	for n := range results {
		sum += n
	}
	fmt.Println(sum)
}`,
        focus: [16, 17, 18, 19],
        seconds: 12,
      },
      {
        text: "Now no worker can close `results`, because the others may still be sending. So we wait for all of them, and close it after that.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	jobs, results := make(chan int, 10), make(chan int)
	for n := range 10 {
		jobs <- n
	}
	close(jobs)

	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() {
			for n := range jobs {
				results <- n * n
			}
		})
	}
	go func() {
		wg.Wait()
		close(results)
	}()

	sum := 0
	for n := range results {
		sum += n
	}
	fmt.Println(sum)
}`,
        focus: [23, 24, 25, 26],
        seconds: 10,
      },
      {
        text: "That waiting has to be in its own goroutine. If `main` waited here, nobody would receive the results. The workers would wait for `main`, and `main` for the workers.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	jobs, results := make(chan int, 10), make(chan int)
	for n := range 10 {
		jobs <- n
	}
	close(jobs)

	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() {
			for n := range jobs {
				results <- n * n
			}
		})
	}
	go func() {
		wg.Wait()
		close(results)
	}()

	sum := 0
	for n := range results {
		sum += n
	}
	fmt.Println(sum)
}`,
        focus: [23, 24, 29],
        seconds: 12,
      },
      {
        text: "All results come together in one channel. That's fan-in. They arrive in any order, and that can be different every time. For a sum it doesn't matter: it's 285 again.",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	jobs, results := make(chan int, 10), make(chan int)
	for n := range 10 {
		jobs <- n
	}
	close(jobs)

	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() {
			for n := range jobs {
				results <- n * n
			}
		})
	}
	go func() {
		wg.Wait()
		close(results)
	}()

	sum := 0
	for n := range results {
		sum += n
	}
	fmt.Println(sum)
}`,
        focus: [28, 29, 30, 31],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "one-inbox",
    title: "One inbox",
    assignment:
      "You get messages from several apps, and want them all in one inbox. Write `merge`. It gets any number of channels, and returns one channel with everything that comes in.\n\n- A quiet channel must not block the others. So listen to all of them at the same time.\n- Messages from the same channel stay in the same order. Between channels, any order is fine.\n- Close the inbox when **all** the channels are closed. Without any channels, that's right away.\n\nYou need `sync`, so import that too.",
    starter: `package main

import "fmt"

func merge(channels ...<-chan string) <-chan string {
	panic("todo")
}

func send(messages ...string) <-chan string {
	out := make(chan string)
	go func() {
		defer close(out)
		for _, message := range messages {
			out <- message
		}
	}()
	return out
}

func main() {
	count := 0
	for range merge(send("hi", "hello"), send("news")) {
		count++
	}
	fmt.Println(count, "messages")
}
`,
    solution: `package main

import (
	"fmt"
	"sync"
)

func merge(channels ...<-chan string) <-chan string {
	inbox := make(chan string)
	var wg sync.WaitGroup
	for _, channel := range channels {
		wg.Go(func() {
			for message := range channel {
				inbox <- message
			}
		})
	}
	go func() {
		wg.Wait()
		close(inbox)
	}()
	return inbox
}

func send(messages ...string) <-chan string {
	out := make(chan string)
	go func() {
		defer close(out)
		for _, message := range messages {
			out <- message
		}
	}()
	return out
}

func main() {
	count := 0
	for range merge(send("hi", "hello"), send("news")) {
		count++
	}
	fmt.Println(count, "messages")
}
`,
    checks: {
      tests: [
        {
          label: "Gets everything from all channels",
          code: `var got []string
	for message := range merge(send("a", "b"), send("c"), send(), send("d", "e", "f")) {
		got = append(got, message)
	}
	slices.Sort(got)
	expectEqual(t, got, []string{"a", "b", "c", "d", "e", "f"})`,
        },
        {
          label: "Isn't blocked by a quiet channel",
          code: `for i := range 2 {
		quiet, busy := make(chan string), make(chan string)
		channels := []<-chan string{quiet, busy}
		if i == 1 {
			slices.Reverse(channels)
		}
		inbox := merge(channels...)
		for range 3 {
			select {
			case busy <- "hi":
			case <-time.After(time.Second):
				t.Fatal("Nobody listens to one channel while the other one is quiet")
			}
			select {
			case got := <-inbox:
				expectEqual(t, got, "hi")
			case <-time.After(time.Second):
				t.Fatal("The message didn't get to the inbox")
			}
		}
		close(busy)
		select {
		case _, ok := <-inbox:
			expect(t, ok, "The inbox was closed while one channel is still open")
		case <-time.After(5 * time.Millisecond):
		}
		close(quiet)
		_, ok := <-inbox
		expect(t, !ok, "The inbox should be closed when all channels are")
	}`,
        },
        {
          label: "Keeps the order of each channel",
          code: `var letters, digits string
	for message := range merge(send("a", "b", "c", "d"), send("1", "2", "3", "4")) {
		if message < "a" {
			digits += message
		} else {
			letters += message
		}
	}
	expectEqual(t, []string{letters, digits}, []string{"abcd", "1234"})`,
        },
        {
          label: "Closes right away without channels",
          code: `select {
	case _, ok := <-merge():
		expect(t, !ok, "Without channels there are no messages")
	case <-time.After(time.Second):
		t.Fatal("Without channels, the inbox should be closed right away")
	}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "back-in-order",
    title: "Back in order",
    steps: [
      {
        text: "Three goroutines each send one word. We receive three times, but the order is different from run to run. Here we only count the letters: 13.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	words := []string{"red", "green", "white"}
	results := make(chan string)
	for _, word := range words {
		go func() {
			results <- strings.ToUpper(word)
		}()
	}

	letters := 0
	for range words {
		letters += len(<-results)
	}
	fmt.Println(letters)
}`,
        focus: [12, 13, 18, 19],
        seconds: 11,
      },
      {
        text: "To put them back in order, a result has to say where it belongs. So we send a small struct, with the word and its place in the list.",
        code: `package main

import (
	"fmt"
	"strings"
)

type result struct {
	index int
	word  string
}

func main() {
	words := []string{"red", "green", "white"}
	results := make(chan result)
	for i, word := range words {
		go func() {
			results <- result{i, strings.ToUpper(word)}
		}()
	}

	letters := 0
	for range words {
		letters += len((<-results).word)
	}
	fmt.Println(letters)
}`,
        focus: [8, 9, 10, 11, 18],
        seconds: 11,
      },
      {
        text: "Now it doesn't matter who is first. Each word goes to its own place in `upper`, and this always prints the same.",
        code: `package main

import (
	"fmt"
	"strings"
)

type result struct {
	index int
	word  string
}

func main() {
	words := []string{"red", "green", "white"}
	results := make(chan result)
	for i, word := range words {
		go func() {
			results <- result{i, strings.ToUpper(word)}
		}()
	}

	upper := make([]string, len(words))
	for range words {
		r := <-results
		upper[r.index] = r.word
	}
	fmt.Println(upper)
}`,
        focus: [23, 24, 25, 26],
        seconds: 9,
      },
      {
        text: "If you want everything in a slice anyway, you don't need the channel. With a `WaitGroup`, goroutines can write to their own place. A channel is for using results as they come in.",
        code: `package main

import (
	"fmt"
	"strings"
	"sync"
)

func main() {
	words := []string{"red", "green", "white"}
	upper := make([]string, len(words))
	var wg sync.WaitGroup
	for i, word := range words {
		wg.Go(func() { upper[i] = strings.ToUpper(word) })
	}
	wg.Wait()
	fmt.Println(upper)
}`,
        focus: [11, 14, 16],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "pages-in-order",
    title: "Pages in order",
    assignment:
      "Several printers work on one book, so the pages come in mixed up. Write `inOrder`. It gets the pages, and passes them on in the right order.\n\nIf page 2 comes in first, you have to hold it back until page 1 is there. Then both can go. From 2, 1, 4, 3 you make 1, 2, 3, 4.\n\n- The first page has number 1. Every number comes in exactly once, and no number is missing.\n- Pass a page on **as soon as you can**. So don't wait until you have the whole book.\n- Close your channel when the other one is closed.",
    starter: `package main

import "fmt"

type Page struct {
	Number int
	Text   string
}

func inOrder(pages <-chan Page) <-chan Page {
	return pages
}

func main() {
	pages := make(chan Page)
	go func() {
		defer close(pages)
		pages <- Page{2, "It was dark."}
		pages <- Page{1, "The door opened."}
		pages <- Page{3, "Nobody was there."}
	}()
	for page := range inOrder(pages) {
		fmt.Println(page.Number, page.Text)
	}
}
`,
    solution: `package main

import "fmt"

type Page struct {
	Number int
	Text   string
}

func inOrder(pages <-chan Page) <-chan Page {
	out := make(chan Page)
	go func() {
		defer close(out)
		waiting := map[int]Page{}
		next := 1
		for page := range pages {
			waiting[page.Number] = page
			for {
				ready, ok := waiting[next]
				if !ok {
					break
				}
				out <- ready
				delete(waiting, next)
				next++
			}
		}
	}()
	return out
}

func main() {
	pages := make(chan Page)
	go func() {
		defer close(pages)
		pages <- Page{2, "It was dark."}
		pages <- Page{1, "The door opened."}
		pages <- Page{3, "Nobody was there."}
	}()
	for page := range inOrder(pages) {
		fmt.Println(page.Number, page.Text)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Puts the pages in order",
          code: `for _, order := range [][]int{{1, 2, 3}, {2, 1, 4, 3}, {5, 4, 3, 2, 1}, {3, 5, 1, 2, 6, 4}} {
		in := make(chan Page, 9)
		for _, n := range order {
			in <- Page{n, fmt.Sprint("text ", n)}
		}
		close(in)
		next := 1
		for page := range inOrder(in) {
			expectEqual(t, page, Page{next, fmt.Sprint("text ", next)})
			next++
		}
		expectEqual(t, next-1, len(order))
	}`,
        },
        {
          label: "Passes a page on as soon as possible",
          code: `in := make(chan Page, 9)
	defer close(in)
	out := inOrder(in)
	steps := []struct{ in, out []int }{{[]int{1}, []int{1}}, {[]int{4, 3, 2}, []int{2, 3, 4}}, {[]int{5}, []int{5}}}
	for _, step := range steps {
		for _, n := range step.in {
			in <- Page{Number: n}
		}
		for _, n := range step.out {
			select {
			case page := <-out:
				expectEqual(t, page.Number, n)
			case <-time.After(time.Second):
				t.Fatalf("Page %d could go already, but it's still held back", n)
			}
		}
	}`,
        },
        {
          label: "Works for a book without pages",
          code: `in := make(chan Page)
	close(in)
	page, ok := <-inOrder(in)
	expectEqual(t, []any{page, ok}, []any{Page{}, false})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-translation-office",
    title: "The translation office",
    assignment:
      "The last one, and you need almost everything from this topic. An office translates the pages of a book, with a number of translators. Write `translateAll`.\n\nIt returns a channel with the translated pages, in the same order as `pages`.\n\n- There are never more than `workers` pages being translated at the same time. That number is at least 1. If there is enough to do, all of them are working.\n- A page is passed on as soon as it's ready, and all the pages before it have been passed on. So the reader doesn't have to wait for the whole book.\n- Close the channel after the last page. Without pages, that's right away.\n\nThe function returns right away, and works in the background. The reader always takes all the pages. In `main`, the long words take the most time, and still everything has to come out in order.\n\nThink about the stations you need first, and what they have to tell each other. You'll need to import `sync`.",
    starter: `package main

import (
	"fmt"
	"strings"
	"time"
)

func translateAll(
	pages []string,
	workers int,
	translate func(string) string,
) <-chan string {
	panic("todo")
}

func main() {
	shout := func(page string) string {
		time.Sleep(time.Duration(len(page)) * 100 * time.Microsecond)
		return strings.ToUpper(page)
	}
	pages := []string{"once upon", "a", "time there", "was"}
	for page := range translateAll(pages, 2, shout) {
		fmt.Println(page)
	}
}
`,
    solution: `package main

import (
	"fmt"
	"strings"
	"sync"
	"time"
)

type page struct {
	index int
	text  string
}

func translateAll(
	pages []string,
	workers int,
	translate func(string) string,
) <-chan string {
	todo, done, out := make(chan page), make(chan page), make(chan string)

	go func() {
		defer close(todo)
		for i, text := range pages {
			todo <- page{i, text}
		}
	}()

	var wg sync.WaitGroup
	for range workers {
		wg.Go(func() {
			for p := range todo {
				done <- page{p.index, translate(p.text)}
			}
		})
	}
	go func() {
		wg.Wait()
		close(done)
	}()

	go func() {
		defer close(out)
		waiting := map[int]string{}
		next := 0
		for p := range done {
			waiting[p.index] = p.text
			for {
				text, ok := waiting[next]
				if !ok {
					break
				}
				out <- text
				delete(waiting, next)
				next++
			}
		}
	}()
	return out
}

func main() {
	shout := func(page string) string {
		time.Sleep(time.Duration(len(page)) * 100 * time.Microsecond)
		return strings.ToUpper(page)
	}
	pages := []string{"once upon", "a", "time there", "was"}
	for page := range translateAll(pages, 2, shout) {
		fmt.Println(page)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Translates all pages, in order",
          code: `var pages, want, got []string
	for i := range 50 {
		pages = append(pages, fmt.Sprint("page ", i))
		want = append(want, fmt.Sprint("PAGE ", i))
	}
	for page := range translateAll(pages, 4, strings.ToUpper) {
		got = append(got, page)
	}
	expectEqual(t, got, want)`,
        },
        {
          label: "Never has too many at the same time",
          code: `var busy atomic.Int32
	var tooMany atomic.Bool
	for range translateAll(make([]string, 30), 3, func(page string) string {
		if busy.Add(1) > 3 {
			tooMany.Store(true)
		}
		time.Sleep(time.Millisecond)
		busy.Add(-1)
		return page
	}) {
	}
	expect(t, !tooMany.Load(), "With 3 workers, more than 3 pages were being translated at the same time")`,
        },
        {
          label: "Puts all the workers to work",
          code: `var busy atomic.Int32
	var late atomic.Bool
	all := make(chan bool)
	for range translateAll(make([]string, 3), 3, func(page string) string {
		if busy.Add(1) == 3 {
			close(all)
		}
		select {
		case <-all:
		case <-time.After(time.Second):
			late.Store(true)
		}
		return page
	}) {
	}
	expect(t, !late.Load(), "With 3 workers and 3 pages, the workers were still waiting for each other")`,
        },
        {
          label: "Passes on a page as soon as possible",
          code: `slow := make(chan bool)
	out := translateAll([]string{"a", "b", "slow", "c"}, 2, func(page string) string {
		if page == "slow" {
			<-slow
		}
		return page
	})
	for _, want := range []string{"a", "b"} {
		select {
		case got := <-out:
			expectEqual(t, got, want)
		case <-time.After(time.Second):
			close(slow)
			t.Fatalf("Page %s was ready, but the reader had to wait for another page", want)
		}
	}
	close(slow)
	expectEqual(t, []string{<-out, <-out}, []string{"slow", "c"})`,
        },
        {
          label: "Closes the channel without pages",
          code: `select {
	case _, ok := <-translateAll(nil, 2, strings.ToUpper):
		expect(t, !ok, "Without pages, there is nothing to pass on")
	case <-time.After(time.Second):
		t.Fatal("Without pages, the channel should be closed right away")
	}`,
        },
      ],
    },
  },
]
