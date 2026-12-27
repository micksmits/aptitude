import type { Item } from "@/lib/roadmaps/types"

export const errors: Item[] = [
  {
    kind: "lesson",
    slug: "errors-are-values",
    title: "Errors are values",
    steps: [
      {
        text: "Go has no `try` and `catch`. A function that can fail returns an extra result, always the last one, with the type `error`.",
        code: `package main

import (
	"errors"
	"fmt"
)

func perPerson(total, people int) (int, error) {
	if people == 0 {
		return 0, errors.New("nobody to pay")
	}
	return total / people, nil
}

func main() {
	each, err := perPerson(90, 3)
	fmt.Println(each, err)
}`,
        focus: [8, 10, 12],
        seconds: 10,
      },
      {
        text: "`nil` means that it went well. With 0 people, you get an error, made with `errors.New`. The other result is 0 then, and you shouldn't use it.",
        code: `package main

import (
	"errors"
	"fmt"
)

func perPerson(total, people int) (int, error) {
	if people == 0 {
		return 0, errors.New("nobody to pay")
	}
	return total / people, nil
}

func main() {
	each, err := perPerson(90, 0)
	fmt.Println(each, err)
}`,
        focus: [9, 10, 16, 17],
        seconds: 10,
      },
      {
        text: "So you check it right after the call. You'll see these lines everywhere in Go. It's more typing than `catch`, but you can always see what can go wrong, and where.",
        code: `package main

import (
	"errors"
	"fmt"
)

func perPerson(total, people int) (int, error) {
	if people == 0 {
		return 0, errors.New("nobody to pay")
	}
	return total / people, nil
}

func main() {
	each, err := perPerson(90, 0)
	if err != nil {
		fmt.Println("Problem:", err)
		return
	}
	fmt.Println(each)
}`,
        focus: [17, 18, 19, 20],
        seconds: 12,
      },
      {
        text: "`error` is nothing special. It's an interface with one method: `Error() string`. That's why an error can be `nil`, and why `Println` can show it.",
        code: `package main

import (
	"errors"
	"fmt"
)

func perPerson(total, people int) (int, error) {
	if people == 0 {
		return 0, errors.New("nobody to pay")
	}
	return total / people, nil
}

func main() {
	each, err := perPerson(90, 0)
	if err != nil {
		fmt.Println("Problem:", err.Error())
		return
	}
	fmt.Println(each)
}`,
        focus: [8, 18],
        seconds: 10,
      },
      {
        text: "To put values in the text, use `fmt.Errorf`. It works like `Sprintf`, but it gives you an error.",
        code: `package main

import "fmt"

func perPerson(total, people int) (int, error) {
	if people == 0 {
		return 0, fmt.Errorf("nobody to pay %d euros", total)
	}
	return total / people, nil
}

func main() {
	each, err := perPerson(90, 0)
	if err != nil {
		fmt.Println("Problem:", err)
		return
	}
	fmt.Println(each)
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "You can throw an error away with `_`. It compiles, and now everyone pays 0. Only do this if you're sure that it can't fail.",
        code: `package main

import "fmt"

func perPerson(total, people int) (int, error) {
	if people == 0 {
		return 0, fmt.Errorf("nobody to pay %d euros", total)
	}
	return total / people, nil
}

func main() {
	each, _ := perPerson(90, 0)
	fmt.Println(each)
}`,
        focus: [13, 14],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "no-time-has-passed",
    title: "No time has passed",
    assignment:
      "`speed` divides a distance by a time. If the time is 0, it should return 0 and the error `no time has passed`. Otherwise it returns the speed and `nil`.\n\nIt crashes, and once you've fixed that, you'll see that there's another mistake in it. Fix both.\n\n100 meters in 20 seconds is 5. The time is never negative.",
    starter: `package main

import (
	"errors"
	"fmt"
)

func main() {
	fmt.Println(speed(100, 20))
	fmt.Println(speed(100, 0))
}

func speed(meters, seconds int) (int, error) {
	result := meters / seconds
	if seconds == 0 {
		return 0, nil
	}
	return result, errors.New("no time has passed")
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
)

func main() {
	fmt.Println(speed(100, 20))
	fmt.Println(speed(100, 0))
}

func speed(meters, seconds int) (int, error) {
	if seconds == 0 {
		return 0, errors.New("no time has passed")
	}
	return meters / seconds, nil
}
`,
    checks: {
      tests: [
        {
          label: "Returns the speed, without an error",
          code: `got, err := speed(100, 20)
	expect(t, err == nil, "There's an error for 100 meters in 20 seconds")
	expectEqual(t, got, 5)`,
        },
        {
          label: "Returns an error for 0 seconds",
          code: `got, err := speed(100, 0)
	expect(t, err != nil, "There's no error for 0 seconds")
	expectEqual(t, err.Error(), "no time has passed")
	expectEqual(t, got, 0)`,
        },
        {
          label: "Accepts a distance of 0",
          code: `got, err := speed(0, 10)
	expect(t, err == nil, "There's an error for 0 meters")
	expectEqual(t, got, 0)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "book-a-seat",
    title: "Book a seat",
    assignment:
      "Write `book`, which puts a guest on a seat in the cinema. `seats` has the name of the guest for every seat, or an empty text if it's free.\n\nThese things can go wrong, and you check them in this order:\n\n1. The guest is an empty text: `a guest needs a name`\n2. The seat doesn't exist: `there is no seat 9Z`\n3. Someone else has it: `seat 1A is taken by Ada`. That's also the answer if Ada books it again.\n\nIf something is wrong, nothing changes in `seats`. If it works, return `nil`.\n\nRemember that a map gives you an empty text for a key it doesn't have.",
    starter: `package main

import "fmt"

func main() {
	seats := map[string]string{"1A": "Ada", "1B": ""}
	fmt.Println(book(seats, "1B", "Linus"))
	fmt.Println(book(seats, "1A", "Linus"))
	fmt.Println(book(seats, "9Z", "Linus"))
	fmt.Println(seats)
}

func book(seats map[string]string, seat, guest string) error {
	panic("todo")
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
)

func main() {
	seats := map[string]string{"1A": "Ada", "1B": ""}
	fmt.Println(book(seats, "1B", "Linus"))
	fmt.Println(book(seats, "1A", "Linus"))
	fmt.Println(book(seats, "9Z", "Linus"))
	fmt.Println(seats)
}

func book(seats map[string]string, seat, guest string) error {
	if guest == "" {
		return errors.New("a guest needs a name")
	}
	owner, ok := seats[seat]
	if !ok {
		return fmt.Errorf("there is no seat %s", seat)
	}
	if owner != "" {
		return fmt.Errorf("seat %s is taken by %s", seat, owner)
	}
	seats[seat] = guest
	return nil
}
`,
    checks: {
      tests: [
        {
          label: "Books a free seat",
          code: `seats := map[string]string{"1A": "Ada", "1B": ""}
	err := book(seats, "1B", "Linus")
	expect(t, err == nil, "There's an error for a free seat")
	expectEqual(t, seats, map[string]string{"1A": "Ada", "1B": "Linus"})`,
        },
        {
          label: "Says who has the seat",
          code: `seats := map[string]string{"1A": "Ada"}
	err := book(seats, "1A", "Linus")
	expect(t, err != nil, "There's no error for a seat that's taken")
	expectEqual(t, err.Error(), "seat 1A is taken by Ada")
	expect(t, book(seats, "1A", "Ada") != nil, "Ada could book the same seat twice")
	expectEqual(t, seats, map[string]string{"1A": "Ada"})`,
        },
        {
          label: "Refuses a seat that doesn't exist",
          code: `seats := map[string]string{"1A": "Ada"}
	err := book(seats, "9Z", "Linus")
	expect(t, err != nil, "There's no error for a seat that doesn't exist")
	expectEqual(t, err.Error(), "there is no seat 9Z")
	expectEqual(t, seats, map[string]string{"1A": "Ada"})`,
        },
        {
          label: "Asks for a name first",
          code: `seats := map[string]string{"1A": ""}
	for _, seat := range []string{"1A", "9Z"} {
		err := book(seats, seat, "")
		expect(t, err != nil, "There's no error for a guest without a name")
		expectEqual(t, err.Error(), "a guest needs a name")
	}
	expectEqual(t, seats, map[string]string{"1A": ""})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "wrapping-errors",
    title: "Wrapping errors",
    steps: [
      {
        text: "Sometimes the caller wants to know which error it is. Then you make it once, as a variable outside your functions. Its name starts with `Err`, and people call it a sentinel error.",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrEmpty = errors.New("tank is empty")

func start() error { return ErrEmpty }

func main() {
	err := start()
	fmt.Println(err == ErrEmpty)
}`,
        focus: [8, 10, 14],
        seconds: 12,
      },
      {
        text: "`drive` calls `start`, and passes on its error. “tank is empty” doesn't say much if you see it in a log. Which tank, and what were we doing?",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrEmpty = errors.New("tank is empty")

func start() error { return ErrEmpty }

func drive() error {
	if err := start(); err != nil {
		return err
	}
	return nil
}

func main() {
	fmt.Println(drive())
}`,
        focus: [12, 13, 14, 20],
        seconds: 10,
      },
      {
        text: "So everyone who passes on an error adds what they were doing. Now you see “drive to work: tank is empty”. That's why the texts start with a small letter, and have no period.",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrEmpty = errors.New("tank is empty")

func start() error { return ErrEmpty }

func drive() error {
	if err := start(); err != nil {
		return fmt.Errorf("drive to work: %v", err)
	}
	return nil
}

func main() {
	fmt.Println(drive())
}`,
        focus: [14],
        seconds: 12,
      },
      {
        text: "But this is a new error now, with only the text of the old one. The caller can't recognize it anymore, so this prints false.",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrEmpty = errors.New("tank is empty")

func start() error { return ErrEmpty }

func drive() error {
	if err := start(); err != nil {
		return fmt.Errorf("drive to work: %v", err)
	}
	return nil
}

func main() {
	fmt.Println(drive() == ErrEmpty)
}`,
        focus: [14, 20],
        seconds: 9,
      },
      {
        text: "With `%w` the text is the same, but the new error also keeps the old one inside. That's called wrapping. `==` still says false, because it only looks at the outside.",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrEmpty = errors.New("tank is empty")

func start() error { return ErrEmpty }

func drive() error {
	if err := start(); err != nil {
		return fmt.Errorf("drive to work: %w", err)
	}
	return nil
}

func main() {
	fmt.Println(drive() == ErrEmpty)
}`,
        focus: [14, 20],
        seconds: 11,
      },
      {
        text: "`errors.Is` looks inside, however many times an error is wrapped. This prints true. Use it instead of `==`, and never compare the texts.",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrEmpty = errors.New("tank is empty")

func start() error { return ErrEmpty }

func drive() error {
	if err := start(); err != nil {
		return fmt.Errorf("drive to work: %w", err)
	}
	return nil
}

func main() {
	fmt.Println(errors.Is(drive(), ErrEmpty))
}`,
        focus: [14, 20],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "second-choice",
    title: "Second choice",
    assignment:
      "A guest gives the waiter a list of wishes. `serve` tries them in order. If a dish is sold out, it goes on with the next one. With any other problem it stops right away, and returns that error.\n\nBut nobody gets a second choice: if the soup is sold out, `serve` returns that as an error, although there's still pasta. There are two mistakes, and you need to fix both.\n\n- The texts of the errors are fine: `order soup: sold out`.\n- If every wish is sold out, `serve` returns the error of the last one.",
    starter: `package main

import (
	"errors"
	"fmt"
)

var ErrSoldOut = errors.New("sold out")
var ErrUnknown = errors.New("not on the menu")

func main() {
	stock := map[string]int{"soup": 0, "pasta": 2}
	fmt.Println(serve(stock, []string{"soup", "pasta"}))
}

func serve(stock map[string]int, wishes []string) (string, error) {
	var last error
	for _, dish := range wishes {
		err := order(stock, dish)
		if err == nil {
			return dish, nil
		}
		if err != ErrSoldOut {
			return "", err
		}
		last = err
	}
	return "", last
}

func order(stock map[string]int, dish string) error {
	if err := take(stock, dish); err != nil {
		return fmt.Errorf("order %s: %v", dish, err)
	}
	return nil
}

func take(stock map[string]int, dish string) error {
	left, ok := stock[dish]
	if !ok {
		return ErrUnknown
	}
	if left == 0 {
		return ErrSoldOut
	}
	stock[dish]--
	return nil
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
)

var ErrSoldOut = errors.New("sold out")
var ErrUnknown = errors.New("not on the menu")

func main() {
	stock := map[string]int{"soup": 0, "pasta": 2}
	fmt.Println(serve(stock, []string{"soup", "pasta"}))
}

func serve(stock map[string]int, wishes []string) (string, error) {
	var last error
	for _, dish := range wishes {
		err := order(stock, dish)
		if err == nil {
			return dish, nil
		}
		if !errors.Is(err, ErrSoldOut) {
			return "", err
		}
		last = err
	}
	return "", last
}

func order(stock map[string]int, dish string) error {
	if err := take(stock, dish); err != nil {
		return fmt.Errorf("order %s: %w", dish, err)
	}
	return nil
}

func take(stock map[string]int, dish string) error {
	left, ok := stock[dish]
	if !ok {
		return ErrUnknown
	}
	if left == 0 {
		return ErrSoldOut
	}
	stock[dish]--
	return nil
}
`,
    checks: {
      tests: [
        {
          label: "Goes on if a dish is sold out",
          code: `stock := map[string]int{"soup": 0, "fish": 0, "pasta": 2}
	dish, err := serve(stock, []string{"soup", "fish", "pasta"})
	expect(t, err == nil, "There's an error, but there was still pasta")
	expectEqual(t, dish, "pasta")
	expectEqual(t, stock["pasta"], 1)`,
        },
        {
          label: "Stops if a dish isn't on the menu",
          code: `stock := map[string]int{"pasta": 2}
	dish, err := serve(stock, []string{"sushi", "pasta"})
	expect(t, err != nil, "There's no error for sushi")
	expectEqual(t, err.Error(), "order sushi: not on the menu")
	expectEqual(t, dish, "")
	expectEqual(t, stock["pasta"], 2)`,
        },
        {
          label: "Returns the last error if everything is sold out",
          code: `_, err := serve(map[string]int{"soup": 0, "fish": 0}, []string{"soup", "fish"})
	expect(t, err != nil, "There's no error, but everything is sold out")
	expectEqual(t, err.Error(), "order fish: sold out")`,
        },
        {
          label: "Lets the caller recognize the error",
          code: `_, err := serve(map[string]int{"soup": 0}, []string{"soup"})
	expect(t, errors.Is(err, ErrSoldOut), "errors.Is doesn't find ErrSoldOut")
	_, err = serve(map[string]int{}, []string{"sushi"})
	expect(t, errors.Is(err, ErrUnknown), "errors.Is doesn't find ErrUnknown")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "read-the-port",
    title: "Read the port",
    assignment:
      "A server reads its settings from a map with texts. Write `port`. It returns the setting `\"port\"` as a number.\n\nThree things can go wrong. The result is 0 then, and every error starts with `read port: `.\n\n- The key isn't there: wrap `ErrMissing`, so you get `read port: setting is missing`.\n- It isn't a number: wrap the error you get from `strconv.Atoi`. For `abc` that becomes `read port: strconv.Atoi: parsing \"abc\": invalid syntax`.\n- It's not from 1 to 65535: `read port: 70000 is out of range`.\n\n`strconv.Atoi(text)` turns a text into an `int`, and returns an error if that isn't possible. It's in the package `strconv`. An empty text isn't a number either.\n\nThe caller wants to find `ErrMissing` and the errors of `strconv` with `errors.Is`.",
    starter: `package main

import (
	"errors"
	"fmt"
)

var ErrMissing = errors.New("setting is missing")

func main() {
	fmt.Println(port(map[string]string{"port": "8080"}))
	fmt.Println(port(map[string]string{"port": "abc"}))
	fmt.Println(port(map[string]string{}))
}

func port(settings map[string]string) (int, error) {
	panic("todo")
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
	"strconv"
)

var ErrMissing = errors.New("setting is missing")

func main() {
	fmt.Println(port(map[string]string{"port": "8080"}))
	fmt.Println(port(map[string]string{"port": "abc"}))
	fmt.Println(port(map[string]string{}))
}

func port(settings map[string]string) (int, error) {
	text, ok := settings["port"]
	if !ok {
		return 0, fmt.Errorf("read port: %w", ErrMissing)
	}
	number, err := strconv.Atoi(text)
	if err != nil {
		return 0, fmt.Errorf("read port: %w", err)
	}
	if number < 1 || number > 65535 {
		return 0, fmt.Errorf("read port: %d is out of range", number)
	}
	return number, nil
}
`,
    checks: {
      tests: [
        {
          label: "Reads a port",
          code: `for text, want := range map[string]int{"8080": 8080, "1": 1, "65535": 65535} {
		got, err := port(map[string]string{"port": text, "host": "home"})
		expect(t, err == nil, "There's an error for "+text)
		expectEqual(t, got, want)
	}`,
        },
        {
          label: "Wraps ErrMissing",
          code: `got, err := port(map[string]string{"host": "home"})
	expect(t, err != nil, "There's no error if the setting is missing")
	expectEqual(t, err.Error(), "read port: setting is missing")
	expect(t, errors.Is(err, ErrMissing), "errors.Is doesn't find ErrMissing")
	expectEqual(t, got, 0)`,
        },
        {
          label: "Wraps the error of strconv.Atoi",
          code: `got, err := port(map[string]string{"port": "abc"})
	expect(t, err != nil, "There's no error for abc")
	expectEqual(t, err.Error(), "read port: strconv.Atoi: parsing \\"abc\\": invalid syntax")
	expect(t, errors.Is(err, strconv.ErrSyntax), "errors.Is doesn't find the error of strconv")
	expectEqual(t, got, 0)`,
        },
        {
          label: "Sees an empty text as a wrong number",
          code: `_, err := port(map[string]string{"port": ""})
	expect(t, errors.Is(err, strconv.ErrSyntax), "An empty text should give the error of strconv.Atoi")`,
        },
        {
          label: "Checks the range",
          code: `for _, text := range []string{"0", "-1", "65536", "70000"} {
		got, err := port(map[string]string{"port": text})
		expect(t, err != nil, "There's no error for "+text)
		expectEqual(t, err.Error(), "read port: "+text+" is out of range")
		expectEqual(t, got, 0)
	}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "your-own-error-type",
    title: "Your own error type",
    steps: [
      {
        text: "Everything with an `Error() string` method is an `error`. So you can make your own type, with more in it than a text.",
        code: `package main

import "fmt"

type ShortError struct{ Missing int }

func (e ShortError) Error() string {
	return fmt.Sprintf("%d cents short", e.Missing)
}

func buy() error { return ShortError{150} }

func main() {
	err := buy()
	fmt.Println(err)
}`,
        focus: [5, 7, 8, 11],
        seconds: 9,
      },
      {
        text: "The caller may want that number, to ask for exactly enough. But `err` is an `error`, and that has no field `Missing`. This doesn't compile.",
        code: `package main

import "fmt"

type ShortError struct{ Missing int }

func (e ShortError) Error() string {
	return fmt.Sprintf("%d cents short", e.Missing)
}

func buy() error { return ShortError{150} }

func main() {
	err := buy()
	fmt.Println(err.Missing)
}`,
        focus: [15],
        seconds: 9,
        fails: true,
      },
      {
        text: "`errors.As` looks for an error of your type. You pass the address of a variable. If it finds one, it fills that variable, and returns true.",
        code: `package main

import (
	"errors"
	"fmt"
)

type ShortError struct{ Missing int }

func (e ShortError) Error() string {
	return fmt.Sprintf("%d cents short", e.Missing)
}

func buy() error { return ShortError{150} }

func main() {
	err := buy()
	var short ShortError
	if errors.As(err, &short) {
		fmt.Println("Please add", short.Missing)
	}
}`,
        focus: [18, 19, 20],
        seconds: 11,
      },
      {
        text: "Why not a type assertion? Because that only looks at the outside. `errors.As` also finds your error if someone wrapped it, like here.",
        code: `package main

import (
	"errors"
	"fmt"
)

type ShortError struct{ Missing int }

func (e ShortError) Error() string {
	return fmt.Sprintf("%d cents short", e.Missing)
}

func buy() error { return ShortError{150} }

func main() {
	err := fmt.Errorf("buy tea: %w", buy())
	var short ShortError
	if errors.As(err, &short) {
		fmt.Println("Please add", short.Missing)
	}
}`,
        focus: [17, 19],
        seconds: 10,
      },
      {
        text: "Since Go 1.26 there's a shorter way: `errors.AsType`. You put the type between square brackets, and get the error and a boolean. In older code, you'll see `errors.As`.",
        code: `package main

import (
	"errors"
	"fmt"
)

type ShortError struct{ Missing int }

func (e ShortError) Error() string {
	return fmt.Sprintf("%d cents short", e.Missing)
}

func buy() error { return ShortError{150} }

func main() {
	err := fmt.Errorf("buy tea: %w", buy())
	if short, ok := errors.AsType[ShortError](err); ok {
		fmt.Println("Please add", short.Missing)
	}
}`,
        focus: [18, 19],
        seconds: 11,
      },
      {
        text: "To sum up: use `errors.New` if a text is enough, a sentinel if the caller has to recognize it, and your own type if the caller needs a value from it.",
        code: `package main

import (
	"errors"
	"fmt"
)

type ShortError struct{ Missing int }

func (e ShortError) Error() string {
	return fmt.Sprintf("%d cents short", e.Missing)
}

func buy() error { return ShortError{150} }

func main() {
	err := fmt.Errorf("buy tea: %w", buy())
	if short, ok := errors.AsType[ShortError](err); ok {
		fmt.Println("Please add", short.Missing)
	}
}`,
        focus: [8, 10],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "point-to-the-field",
    title: "Point to the field",
    assignment:
      "If you fill in a form the wrong way, the website puts a red border around the right field. So an error has to say which field it's about.\n\n**Make `FieldError` an error.** Its text is the field and the problem: `age: must be at least 18`.\n\n**Write `check`.** It returns a `FieldError` for the first problem, in this order, or `nil`:\n\n| Field | Problem | When |\n| --- | --- | --- |\n| `name` | `is empty` | the name is an empty text |\n| `email` | `has no @` | there's no `@` in it |\n| `age` | `must be at least 18` | it's below 18 |\n\n**Write `badField`.** It gets any error, and returns the name of the field. For `nil` and for errors about something else, that's an empty text. Someone may have wrapped the error on its way to you.\n\n`strings.Contains(text, \"@\")` tells you if there's an `@` in a text. It's in the package `strings`.",
    starter: `package main

import "fmt"

type Form struct {
	Name  string
	Email string
	Age   int
}

type FieldError struct {
	Field   string
	Problem string
}

func main() {
	err := check(Form{"Ada", "ada.home", 36})
	fmt.Println(err)
	fmt.Println(badField(fmt.Errorf("sign up: %w", err)))
}

func check(form Form) error {
	panic("todo")
}

func badField(err error) string {
	panic("todo")
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
	"strings"
)

type Form struct {
	Name  string
	Email string
	Age   int
}

type FieldError struct {
	Field   string
	Problem string
}

func (e FieldError) Error() string {
	return e.Field + ": " + e.Problem
}

func main() {
	err := check(Form{"Ada", "ada.home", 36})
	fmt.Println(err)
	fmt.Println(badField(fmt.Errorf("sign up: %w", err)))
}

func check(form Form) error {
	if form.Name == "" {
		return FieldError{"name", "is empty"}
	}
	if !strings.Contains(form.Email, "@") {
		return FieldError{"email", "has no @"}
	}
	if form.Age < 18 {
		return FieldError{"age", "must be at least 18"}
	}
	return nil
}

func badField(err error) string {
	var field FieldError
	if errors.As(err, &field) {
		return field.Field
	}
	return ""
}
`,
    checks: {
      tests: [
        {
          label: "Accepts a good form",
          code: `expect(t, check(Form{"Ada", "ada@home", 18}) == nil, "There's an error for a form without problems")`,
        },
        {
          label: "Describes the problem",
          code: `for text, form := range map[string]Form{
		"name: is empty":           {"", "ada@home", 36},
		"email: has no @":          {"Ada", "ada.home", 36},
		"age: must be at least 18": {"Ada", "ada@home", 17},
	} {
		err := check(form)
		expect(t, err != nil, "There's no error, expected: "+text)
		expectEqual(t, err.Error(), text)
	}`,
        },
        {
          label: "Reports the first problem",
          code: `expectEqual(t, badField(check(Form{"", "", 0})), "name")
	expectEqual(t, badField(check(Form{"Ada", "", 0})), "email")
	expectEqual(t, badField(check(Form{"Ada", "ada@home", 0})), "age")`,
        },
        {
          label: "Finds the field in a wrapped error",
          code: `err := fmt.Errorf("sign up: %w", check(Form{"Ada", "ada.home", 36}))
	expectEqual(t, badField(err), "email")
	expectEqual(t, badField(fmt.Errorf("request 7: %w", err)), "email")`,
        },
        {
          label: "Returns nothing for other errors",
          code: `expectEqual(t, badField(nil), "")
	expectEqual(t, badField(errors.New("name: is empty")), "")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "more-than-one-error",
    title: "More than one error",
    steps: [
      {
        text: "You forgot your passport and your ticket. But this function stops at the first problem, so you only hear about the passport.",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrPassport = errors.New("no passport")
var ErrTicket = errors.New("no ticket")

func check(passport, ticket bool) error {
	if !passport {
		return ErrPassport
	}
	if !ticket {
		return ErrTicket
	}
	return nil
}

func main() { fmt.Println(check(false, false)) }`,
        focus: [12, 13, 21],
        seconds: 9,
      },
      {
        text: "`errors.Join` makes one error out of a few. So first collect them in a slice, and then join them. The text has every error on its own line.",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrPassport = errors.New("no passport")
var ErrTicket = errors.New("no ticket")

func check(passport, ticket bool) error {
	var errs []error
	if !passport {
		errs = append(errs, ErrPassport)
	}
	if !ticket {
		errs = append(errs, ErrTicket)
	}
	return errors.Join(errs...)
}

func main() { fmt.Println(check(false, false)) }`,
        focus: [12, 14, 17, 19],
        seconds: 11,
      },
      {
        text: "If there's nothing to join, you get `nil`. So you don't have to check if the slice is empty.",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrPassport = errors.New("no passport")
var ErrTicket = errors.New("no ticket")

func check(passport, ticket bool) error {
	var errs []error
	if !passport {
		errs = append(errs, ErrPassport)
	}
	if !ticket {
		errs = append(errs, ErrTicket)
	}
	return errors.Join(errs...)
}

func main() { fmt.Println(check(true, true)) }`,
        focus: [19, 22],
        seconds: 8,
      },
      {
        text: "`errors.Is` and `errors.As` look through all of them. So the caller can still ask about one of the problems. This prints true.",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrPassport = errors.New("no passport")
var ErrTicket = errors.New("no ticket")

func check(passport, ticket bool) error {
	var errs []error
	if !passport {
		errs = append(errs, ErrPassport)
	}
	if !ticket {
		errs = append(errs, ErrTicket)
	}
	return errors.Join(errs...)
}

func main() {
	err := check(false, false)
	fmt.Println(errors.Is(err, ErrTicket))
}`,
        focus: [19, 23, 24],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "check-the-parcels",
    title: "Check the parcels",
    assignment:
      "A van can only leave if every parcel is fine. Write `checkAll`. It looks at all the parcels, and returns every problem at once, as one error:\n\n```\nparcel 1: too heavy\nparcel 3: too heavy\nparcel 3: no address\n```\n\n- A parcel is too heavy above 20 kilos. Exactly 20 is fine.\n- If a parcel has both problems, the weight goes first.\n- The first parcel is number 1.\n- If everything is fine, return `nil`.\n\nThe caller uses `errors.Is` to see if `ErrHeavy` or `ErrAddress` is one of the problems.",
    starter: `package main

import (
	"errors"
	"fmt"
)

var ErrHeavy = errors.New("too heavy")
var ErrAddress = errors.New("no address")

type Parcel struct {
	Kilos   int
	Address string
}

func main() {
	fmt.Println(checkAll([]Parcel{{25, "Ada"}, {3, "Linus"}, {30, ""}}))
}

func checkAll(parcels []Parcel) error {
	panic("todo")
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
)

var ErrHeavy = errors.New("too heavy")
var ErrAddress = errors.New("no address")

type Parcel struct {
	Kilos   int
	Address string
}

func main() {
	fmt.Println(checkAll([]Parcel{{25, "Ada"}, {3, "Linus"}, {30, ""}}))
}

func checkAll(parcels []Parcel) error {
	var errs []error
	for i, parcel := range parcels {
		if parcel.Kilos > 20 {
			errs = append(errs, fmt.Errorf("parcel %d: %w", i+1, ErrHeavy))
		}
		if parcel.Address == "" {
			errs = append(errs, fmt.Errorf("parcel %d: %w", i+1, ErrAddress))
		}
	}
	return errors.Join(errs...)
}
`,
    checks: {
      tests: [
        {
          label: "Returns nil if everything is fine",
          code: `expect(t, checkAll([]Parcel{{20, "Ada"}, {0, "Linus"}}) == nil, "There's an error, but the parcels are fine")
	expect(t, checkAll(nil) == nil, "There's an error, but there are no parcels")`,
        },
        {
          label: "Finds every problem, in order",
          code: `err := checkAll([]Parcel{{25, "Ada"}, {3, "Linus"}, {30, ""}})
	expect(t, err != nil, "There's no error")
	expectEqual(t, err.Error(), "parcel 1: too heavy\\nparcel 3: too heavy\\nparcel 3: no address")`,
        },
        {
          label: "Works with one problem",
          code: `err := checkAll([]Parcel{{3, "Ada"}, {21, "Linus"}})
	expect(t, err != nil, "There's no error for 21 kilos")
	expectEqual(t, err.Error(), "parcel 2: too heavy")`,
        },
        {
          label: "Lets the caller recognize the problems",
          code: `err := checkAll([]Parcel{{25, "Ada"}, {3, ""}})
	expect(t, errors.Is(err, ErrHeavy), "errors.Is doesn't find ErrHeavy")
	expect(t, errors.Is(err, ErrAddress), "errors.Is doesn't find ErrAddress")
	err = checkAll([]Parcel{{3, ""}})
	expect(t, !errors.Is(err, ErrHeavy), "errors.Is finds ErrHeavy, but nothing is too heavy")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "defer",
    title: "Defer",
    steps: [
      {
        text: "What you open, you have to close. With `defer` you write that right below it. Go waits, and runs the line when the function ends.",
        code: `package main

import "fmt"

func visit(name string) {
	fmt.Println("open the door")
	defer fmt.Println("close the door")
	fmt.Println("hello", name)
}

func main() {
	visit("Ada")
}`,
        focus: [6, 7, 8],
        seconds: 10,
      },
      {
        text: "It doesn't matter how the function ends. Here it returns early, because there's nobody, and the door still closes. In JavaScript you would use `finally`.",
        code: `package main

import "fmt"

func visit(name string) {
	fmt.Println("open the door")
	defer fmt.Println("close the door")
	if name == "" {
		return
	}
	fmt.Println("hello", name)
}

func main() {
	visit("")
}`,
        focus: [7, 8, 9, 15],
        seconds: 10,
      },
      {
        text: "With more than one, the last goes first. So the light goes off before the door closes. That's what you want: you undo things in reverse order.",
        code: `package main

import "fmt"

func visit(name string) {
	fmt.Println("open the door")
	defer fmt.Println("close the door")
	fmt.Println("light on")
	defer fmt.Println("light off")
	fmt.Println("hello", name)
}

func main() {
	visit("Ada")
}`,
        focus: [7, 9],
        seconds: 10,
      },
      {
        text: "The values are filled in right away, not at the end. `count` is 0 at the moment of the `defer`, so you see “visitors: 0”.",
        code: `package main

import "fmt"

func visit(name string) {
	count := 0
	defer fmt.Println("visitors:", count)
	count++
	fmt.Println("hello", name)
}

func main() {
	visit("Ada")
}`,
        focus: [6, 7, 8],
        seconds: 10,
      },
      {
        text: "And it waits for the end of the function, not of the block or the loop. All three doors stay open until the loop is done, and then they close from 3 to 1.",
        code: `package main

import "fmt"

func visit(doors int) {
	for door := 1; door <= doors; door++ {
		fmt.Println("open", door)
		defer fmt.Println("close", door)
	}
	fmt.Println("all open")
}

func main() {
	visit(3)
}`,
        focus: [6, 7, 8, 10],
        seconds: 11,
      },
      {
        text: "If you want to close each door before the next one, give one round its own function. Its `defer` runs at the end of every round.",
        code: `package main

import "fmt"

func visit(doors int) {
	for door := 1; door <= doors; door++ {
		visitOne(door)
	}
}

func visitOne(door int) {
	fmt.Println("open", door)
	defer fmt.Println("close", door)
	fmt.Println("hello")
}

func main() {
	visit(3)
}`,
        focus: [7, 11, 12, 13],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-cold-store",
    title: "The cold store",
    assignment:
      "`fetch` gets something out of the cold store. The warehouse complains: the door is sometimes open all night, and the light is on.\n\nFix `fetch`:\n\n- If the door was opened, it always closes again, also if something goes wrong. The same goes for the light.\n- The light stays on while you're inside, and goes off **before** the door closes.\n- For an amount below 1, the door doesn't have to open at all. Nothing gets logged then.\n\nThe errors and their texts stay the same. `Do` writes down what happens, so a good visit gives `[open door, light on, take fish, light off, close door]`.",
    starter: `package main

import "fmt"

type Store struct {
	Stock map[string]int
	Log   []string
}

func (s *Store) Do(action string) {
	s.Log = append(s.Log, action)
}

func main() {
	store := &Store{Stock: map[string]int{"fish": 3}}
	fmt.Println(fetch(store, "fish", 5))
	fmt.Println(store.Log)
}

func fetch(store *Store, product string, amount int) error {
	store.Do("open door")
	store.Do("light on")
	if amount < 1 {
		return fmt.Errorf("can't fetch %d", amount)
	}
	if store.Stock[product] < amount {
		return fmt.Errorf("not enough %s", product)
	}
	store.Do("take " + product)
	store.Stock[product] -= amount
	store.Do("close door")
	store.Do("light off")
	return nil
}
`,
    solution: `package main

import "fmt"

type Store struct {
	Stock map[string]int
	Log   []string
}

func (s *Store) Do(action string) {
	s.Log = append(s.Log, action)
}

func main() {
	store := &Store{Stock: map[string]int{"fish": 3}}
	fmt.Println(fetch(store, "fish", 5))
	fmt.Println(store.Log)
}

func fetch(store *Store, product string, amount int) error {
	if amount < 1 {
		return fmt.Errorf("can't fetch %d", amount)
	}
	store.Do("open door")
	defer store.Do("close door")
	store.Do("light on")
	defer store.Do("light off")
	if store.Stock[product] < amount {
		return fmt.Errorf("not enough %s", product)
	}
	store.Do("take " + product)
	store.Stock[product] -= amount
	return nil
}
`,
    checks: {
      tests: [
        {
          label: "Closes up after a good visit",
          code: `store := &Store{Stock: map[string]int{"fish": 3}}
	err := fetch(store, "fish", 3)
	expect(t, err == nil, "There's an error, but there was enough fish")
	expectEqual(t, store.Stock["fish"], 0)
	expectEqual(t, store.Log, []string{"open door", "light on", "take fish", "light off", "close door"})`,
        },
        {
          label: "Closes up if there isn't enough",
          code: `store := &Store{Stock: map[string]int{"fish": 3}}
	err := fetch(store, "fish", 5)
	expect(t, err != nil, "There's no error, but there wasn't enough fish")
	expectEqual(t, err.Error(), "not enough fish")
	expectEqual(t, store.Stock["fish"], 3)
	expectEqual(t, store.Log, []string{"open door", "light on", "light off", "close door"})`,
        },
        {
          label: "Leaves the door closed for a wrong amount",
          code: `store := &Store{Stock: map[string]int{"fish": 3}}
	err := fetch(store, "fish", 0)
	expect(t, err != nil, "There's no error for an amount of 0")
	expectEqual(t, err.Error(), "can't fetch 0")
	expectEqual(t, len(store.Log), 0)`,
        },
        {
          label: "Closes the door after every visit",
          code: `store := &Store{Stock: map[string]int{"fish": 3}}
	fetch(store, "fish", 1)
	fetch(store, "ice", 1)
	expectEqual(t, len(store.Log), 9)
	expectEqual(t, store.Log[4:6], []string{"close door", "open door"})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "errors-at-the-end",
    title: "Errors at the end",
    steps: [
      {
        text: "Closing can fail too. Some of a file may only be written when you close it. But `defer` throws the result away, so this prints `<nil>`.",
        code: `package main

import (
	"errors"
	"fmt"
)

func closeFile() error { return errors.New("disk is full") }

func save() error {
	defer closeFile()
	return nil
}

func main() {
	fmt.Println(save())
}`,
        focus: [8, 11, 16],
        seconds: 11,
      },
      {
        text: "To do more at the end, you defer a function without a name. The `()` behind it calls it. Now we at least see the error, but `save` still returns `nil`.",
        code: `package main

import (
	"errors"
	"fmt"
)

func closeFile() error { return errors.New("disk is full") }

func save() error {
	defer func() {
		fmt.Println("problem:", closeFile())
	}()
	return nil
}

func main() {
	fmt.Println(save())
}`,
        focus: [11, 12, 13],
        seconds: 11,
      },
      {
        text: "Give the result a name, and it's a variable: `err`. `return nil` puts `nil` in it, then the deferred function runs, and only then the caller gets what's in `err`.",
        code: `package main

import (
	"errors"
	"fmt"
)

func closeFile() error { return errors.New("disk is full") }

func save() (err error) {
	defer func() {
		err = closeFile()
	}()
	return nil
}

func main() {
	fmt.Println(save())
}`,
        focus: [10, 12, 14],
        seconds: 12,
      },
      {
        text: "There's one problem left. If something else went wrong first, we lose that error. This prints only “disk is full”.",
        code: `package main

import (
	"errors"
	"fmt"
)

func closeFile() error { return errors.New("disk is full") }

func save() (err error) {
	defer func() {
		err = closeFile()
	}()
	return errors.New("no paper")
}

func main() {
	fmt.Println(save())
}`,
        focus: [12, 14],
        seconds: 9,
      },
      {
        text: "`errors.Join` keeps both. It skips every `nil`, so it's also right if only one of them fails, or none.",
        code: `package main

import (
	"errors"
	"fmt"
)

func closeFile() error { return errors.New("disk is full") }

func save() (err error) {
	defer func() {
		err = errors.Join(err, closeFile())
	}()
	return errors.New("no paper")
}

func main() {
	fmt.Println(save())
}`,
        focus: [12],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "save-the-diary",
    title: "Save the diary",
    assignment:
      "Write `save`. It writes the lines of a diary to a file, one by one, and closes the file.\n\n- If `Write` fails, stop writing, and wrap its error: `line 3: file is full`. The first line is number 1.\n- Always close the file, exactly once. Do it after the last `Write`.\n- `Close` can fail as well. Never lose an error: if a line and `Close` both go wrong, the caller has to find both with `errors.Is`, with the line first.\n- If everything goes well, return `nil`.\n\nYou can give the result a name. Leave `File` and its methods as they are.",
    starter: `package main

import (
	"errors"
	"fmt"
)

var ErrFull = errors.New("file is full")

type File struct {
	Space      int   // how many lines fit
	CloseFails error // what Close returns
	Log        []string
}

func (f *File) Write(line string) error {
	if f.Space == 0 {
		return ErrFull
	}
	f.Space--
	f.Log = append(f.Log, line)
	return nil
}

func (f *File) Close() error {
	f.Log = append(f.Log, "(closed)")
	return f.CloseFails
}

func main() {
	file := &File{Space: 2, CloseFails: errors.New("disk is gone")}
	fmt.Println(save(file, []string{"Dear diary,", "It rains.", "Bye"}))
	fmt.Println(file.Log)
}

func save(file *File, lines []string) error {
	panic("todo")
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
)

var ErrFull = errors.New("file is full")

type File struct {
	Space      int   // how many lines fit
	CloseFails error // what Close returns
	Log        []string
}

func (f *File) Write(line string) error {
	if f.Space == 0 {
		return ErrFull
	}
	f.Space--
	f.Log = append(f.Log, line)
	return nil
}

func (f *File) Close() error {
	f.Log = append(f.Log, "(closed)")
	return f.CloseFails
}

func main() {
	file := &File{Space: 2, CloseFails: errors.New("disk is gone")}
	fmt.Println(save(file, []string{"Dear diary,", "It rains.", "Bye"}))
	fmt.Println(file.Log)
}

func save(file *File, lines []string) (err error) {
	defer func() {
		err = errors.Join(err, file.Close())
	}()
	for i, line := range lines {
		if err := file.Write(line); err != nil {
			return fmt.Errorf("line %d: %w", i+1, err)
		}
	}
	return nil
}
`,
    checks: {
      tests: [
        {
          label: "Writes every line, and closes the file",
          code: `file := &File{Space: 5}
	err := save(file, []string{"one", "two"})
	expect(t, err == nil, "There's an error, but nothing went wrong")
	expectEqual(t, file.Log, []string{"one", "two", "(closed)"})
	file = &File{}
	expect(t, save(file, nil) == nil, "There's an error for a diary without lines")
	expectEqual(t, file.Log, []string{"(closed)"})`,
        },
        {
          label: "Stops at the line that fails, and closes the file",
          code: `file := &File{Space: 2}
	err := save(file, []string{"one", "two", "three", "four"})
	expect(t, err != nil, "There's no error, but the file is full")
	expectEqual(t, err.Error(), "line 3: file is full")
	expect(t, errors.Is(err, ErrFull), "errors.Is doesn't find ErrFull")
	expectEqual(t, file.Log, []string{"one", "two", "(closed)"})`,
        },
        {
          label: "Returns the error of Close",
          code: `gone := errors.New("disk is gone")
	err := save(&File{Space: 5, CloseFails: gone}, []string{"one"})
	expect(t, errors.Is(err, gone), "errors.Is doesn't find the error of Close")`,
        },
        {
          label: "Keeps both errors",
          code: `gone := errors.New("disk is gone")
	err := save(&File{Space: 0, CloseFails: gone}, []string{"one"})
	expect(t, errors.Is(err, ErrFull), "errors.Is doesn't find ErrFull")
	expect(t, errors.Is(err, gone), "errors.Is doesn't find the error of Close")
	expect(t, strings.HasPrefix(err.Error(), "line 1: file is full"), "The error of the line should be first, but it's: "+err.Error())`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "panic-and-recover",
    title: "Panic and recover",
    steps: [
      {
        text: "This picks something from a menu. With `pick(menu, 5)`, there's nothing sensible to do, so Go would panic: the program stops, and prints where it was.",
        code: `package main

import "fmt"

func pick(menu []string, i int) string {
	return menu[i]
}

func main() {
	menu := []string{"tea"}
	fmt.Println(pick(menu, 0))
	fmt.Println("done")
}`,
        focus: [5, 6, 11],
        seconds: 11,
      },
      {
        text: "You can also start one yourself, with `panic`. It's meant for mistakes in the program, that should never happen if the code is right.",
        code: `package main

import "fmt"

func pick(menu []string, i int) string {
	if len(menu) == 0 {
		panic("pick needs a menu")
	}
	return menu[i]
}

func main() {
	menu := []string{"tea"}
	fmt.Println(pick(menu, 0))
	fmt.Println("done")
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "A panic ends one function after the other, but deferred functions still run. If one of them calls `recover`, the panic stops there. You get what went wrong, and `main` goes on.",
        code: `package main

import "fmt"

func pick(menu []string, i int) string {
	defer func() {
		if problem := recover(); problem != nil {
			fmt.Println("caught:", problem)
		}
	}()
	return menu[i]
}

func main() {
	menu := []string{"tea"}
	fmt.Println(pick(menu, 5))
	fmt.Println("done")
}`,
        focus: [6, 7, 8, 11, 16],
        seconds: 12,
      },
      {
        text: "`pick` never got to its `return`, so it returned an empty text. With a named result, the deferred function can choose another one. This prints water.",
        code: `package main

import "fmt"

func pick(menu []string, i int) (drink string) {
	defer func() {
		if problem := recover(); problem != nil {
			drink = "water"
		}
	}()
	return menu[i]
}

func main() {
	menu := []string{"tea"}
	fmt.Println(pick(menu, 5))
	fmt.Println("done")
}`,
        focus: [5, 8, 16],
        seconds: 10,
      },
      {
        text: "`recover` gives you an `any`, because you can panic with any value. Without a panic it's `nil`. It only works directly inside a deferred function.",
        code: `package main

import "fmt"

func pick(menu []string, i int) (drink string) {
	defer func() {
		if problem := recover(); problem != nil {
			drink = fmt.Sprintf("water (%v)", problem)
		}
	}()
	return menu[i]
}

func main() {
	menu := []string{"tea"}
	fmt.Println(pick(menu, 5))
	fmt.Println("done")
}`,
        focus: [6, 7, 8],
        seconds: 10,
      },
      {
        text: "But this isn't Go's `catch`. A wrong choice is normal, so check it, and return an error. Only use `recover` at the edge, like a web server that keeps running if one page crashes.",
        code: `package main

import "fmt"

func pick(menu []string, i int) (string, error) {
	if i < 0 || i >= len(menu) {
		return "", fmt.Errorf("there is no choice %d", i)
	}
	return menu[i], nil
}

func main() {
	menu := []string{"tea"}
	fmt.Println(pick(menu, 5))
	fmt.Println("done")
}`,
        focus: [5, 6, 7],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-safe-plugin",
    title: "A safe plugin",
    assignment:
      'An editor runs plugins that other people wrote. If one of them panics, the editor has to stay open.\n\nWrite `safely`. It gets a function, runs it, and returns an error if that went wrong:\n\n- If the plugin returns an error, or `nil`, return exactly that.\n- If it panics with `"boom"`, return the error `plugin crashed: boom`. You can panic with any value, so it could also be a number.\n- If it panics with an `error`, wrap it, so the caller can still find it with `errors.Is`. Go does this itself too: dividing by zero panics with an error.\n\n`plugin` is a function in a variable, like in JavaScript. You run it with `plugin()`.',
    starter: `package main

import (
	"errors"
	"fmt"
)

func main() {
	fmt.Println(safely(func() error { return nil }))
	fmt.Println(safely(func() error { return errors.New("no file open") }))
	fmt.Println(safely(func() error { panic("boom") }))
}

func safely(plugin func() error) error {
	return plugin()
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
)

func main() {
	fmt.Println(safely(func() error { return nil }))
	fmt.Println(safely(func() error { return errors.New("no file open") }))
	fmt.Println(safely(func() error { panic("boom") }))
}

func safely(plugin func() error) (err error) {
	defer func() {
		switch problem := recover().(type) {
		case nil:
			// There was no panic, so err is fine.
		case error:
			err = fmt.Errorf("plugin crashed: %w", problem)
		default:
			err = fmt.Errorf("plugin crashed: %v", problem)
		}
	}()
	return plugin()
}
`,
    checks: {
      tests: [
        {
          label: "Passes on what the plugin returns",
          code: `problem := errors.New("no file open")
	expect(t, safely(func() error { return nil }) == nil, "There's an error for a plugin that worked")
	expect(t, safely(func() error { return problem }) == problem, "It isn't the same error that the plugin returned")`,
        },
        {
          label: "Turns a panic into an error",
          code: `err := safely(func() error { panic("boom") })
	expect(t, err != nil, "There's no error, but the plugin crashed")
	expectEqual(t, err.Error(), "plugin crashed: boom")`,
        },
        {
          label: "Works with every kind of value",
          code: `err := safely(func() error { panic(42) })
	expect(t, err != nil, "There's no error after panic(42)")
	expectEqual(t, err.Error(), "plugin crashed: 42")`,
        },
        {
          label: "Wraps an error from a panic",
          code: `gone := errors.New("disk is gone")
	err := safely(func() error { panic(gone) })
	expect(t, err != nil, "There's no error, but the plugin crashed")
	expectEqual(t, err.Error(), "plugin crashed: disk is gone")
	expect(t, errors.Is(err, gone), "errors.Is doesn't find the error from the panic")`,
        },
        {
          label: "Survives a mistake in the plugin",
          code: `err := safely(func() error {
		zero := 0
		fmt.Println(1 / zero)
		return nil
	})
	expect(t, err != nil, "There's no error, but the plugin crashed")
	expectEqual(t, err.Error(), "plugin crashed: runtime error: integer divide by zero")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-night-shift",
    title: "The night shift",
    assignment:
      "The last one, and the hardest. Every night, a computer runs a list of tasks. Write `run`.\n\n**The lock.** Call `lock.Take()` first, so two computers don't do the same work.\n\n- If that fails, wrap the error: `night shift: already running`. Then run nothing, and don't release the lock either: it's someone else's.\n- If it worked, always call `lock.Release()` at the end, once. It can fail too.\n\n**The tasks.** Run them in order. If one fails, go on with the next.\n\n- A task can return an error, or panic. Turn a panic into the error `crashed: ` with what it said behind it. If it panicked with an `error`, wrap that.\n- Put both in a `TaskError` with the name of the task, so the text is `backup: disk is full` or `backup: crashed: boom`.\n- If a task returns `ErrStop`, also if it's wrapped, there's no work left. That isn't a failure. Skip the other tasks.\n\n**The result.** Return all the errors joined, in the order they happened, with the one of `Release` last. If there are none, return `nil`.\n\nGive `TaskError` its methods without a pointer as receiver. Next to `Error`, it needs `Unwrap() error`, which returns the error inside it. With that method, `errors.Is` can look further than your own type.",
    starter: `package main

import (
	"errors"
	"fmt"
)

var ErrLocked = errors.New("already running")
var ErrStop = errors.New("stop")

type Lock struct {
	Taken        bool
	ReleaseFails error // what Release returns
	Released     int   // how many times
}

func (l *Lock) Take() error {
	if l.Taken {
		return ErrLocked
	}
	l.Taken = true
	return nil
}

func (l *Lock) Release() error {
	l.Taken = false
	l.Released++
	return l.ReleaseFails
}

type Task struct {
	Name string
	Do   func() error
}

type TaskError struct {
	Task string
	Err  error
}

func main() {
	tasks := []Task{
		{"backup", func() error { return errors.New("disk is full") }},
		{"emails", func() error { panic("boom") }},
		{"report", func() error { return ErrStop }},
		{"cleanup", func() error { panic("shouldn't run") }},
	}
	fmt.Println(run(&Lock{}, tasks))
}

func run(lock *Lock, tasks []Task) error {
	panic("todo")
}
`,
    solution: `package main

import (
	"errors"
	"fmt"
)

var ErrLocked = errors.New("already running")
var ErrStop = errors.New("stop")

type Lock struct {
	Taken        bool
	ReleaseFails error // what Release returns
	Released     int   // how many times
}

func (l *Lock) Take() error {
	if l.Taken {
		return ErrLocked
	}
	l.Taken = true
	return nil
}

func (l *Lock) Release() error {
	l.Taken = false
	l.Released++
	return l.ReleaseFails
}

type Task struct {
	Name string
	Do   func() error
}

type TaskError struct {
	Task string
	Err  error
}

func (e TaskError) Error() string { return fmt.Sprintf("%s: %v", e.Task, e.Err) }

func (e TaskError) Unwrap() error { return e.Err }

func main() {
	tasks := []Task{
		{"backup", func() error { return errors.New("disk is full") }},
		{"emails", func() error { panic("boom") }},
		{"report", func() error { return ErrStop }},
		{"cleanup", func() error { panic("shouldn't run") }},
	}
	fmt.Println(run(&Lock{}, tasks))
}

func run(lock *Lock, tasks []Task) (err error) {
	if err := lock.Take(); err != nil {
		return fmt.Errorf("night shift: %w", err)
	}
	defer func() {
		err = errors.Join(err, lock.Release())
	}()

	var errs []error
	for _, task := range tasks {
		err := runOne(task)
		if errors.Is(err, ErrStop) {
			break
		}
		if err != nil {
			errs = append(errs, TaskError{task.Name, err})
		}
	}
	return errors.Join(errs...)
}

// runOne is a separate function, so a panic only ends this task.
func runOne(task Task) (err error) {
	defer func() {
		switch problem := recover().(type) {
		case nil:
		case error:
			err = fmt.Errorf("crashed: %w", problem)
		default:
			err = fmt.Errorf("crashed: %v", problem)
		}
	}()
	return task.Do()
}
`,
    checks: {
      tests: [
        {
          label: "Runs every task, and releases the lock",
          code: `log := ""
	lock := &Lock{}
	err := run(lock, []Task{
		{"a", func() error { log += "a"; return nil }},
		{"b", func() error { log += "b"; return nil }},
	})
	expect(t, err == nil, "There's an error, but every task worked")
	expectEqual(t, log, "ab")
	expectEqual(t, lock.Released, 1)
	expect(t, run(lock, nil) == nil, "There's an error for a night without tasks")
	expectEqual(t, lock.Released, 2)`,
        },
        {
          label: "Does nothing if the lock is taken",
          code: `ran := false
	lock := &Lock{Taken: true}
	err := run(lock, []Task{{"a", func() error { ran = true; return nil }}})
	expect(t, err != nil, "There's no error, but the lock was taken")
	expectEqual(t, err.Error(), "night shift: already running")
	expect(t, errors.Is(err, ErrLocked), "errors.Is doesn't find ErrLocked")
	expect(t, !ran, "It ran a task without the lock")
	expectEqual(t, lock.Released, 0)`,
        },
        {
          label: "Goes on after an error and a panic",
          code: `log := ""
	full, gone := errors.New("disk is full"), errors.New("network is gone")
	lock := &Lock{}
	err := run(lock, []Task{
		{"backup", func() error { return full }},
		{"emails", func() error { panic("boom") }},
		{"sync", func() error { panic(gone) }},
		{"report", func() error { log += "report"; return nil }},
	})
	expect(t, err != nil, "There's no error, but three tasks failed")
	expectEqual(t, err.Error(), "backup: disk is full\\nemails: crashed: boom\\nsync: crashed: network is gone")
	expect(t, errors.Is(err, full), "errors.Is doesn't find the error of a task")
	expect(t, errors.Is(err, gone), "errors.Is doesn't find the error from a panic")
	var failed TaskError
	expect(t, errors.As(err, &failed), "errors.As doesn't find a TaskError")
	expectEqual(t, failed.Task, "backup")
	expectEqual(t, log, "report")
	expectEqual(t, lock.Released, 1)`,
        },
        {
          label: "Stops at ErrStop, and keeps earlier errors",
          code: `ran := false
	last := Task{"last", func() error { ran = true; return nil }}
	lock := &Lock{}
	err := run(lock, []Task{{"a", func() error { return fmt.Errorf("all done: %w", ErrStop) }}, last})
	expect(t, err == nil, "ErrStop isn't a failure, but there's an error")
	err = run(lock, []Task{
		{"a", func() error { return errors.New("broken") }},
		{"b", func() error { return ErrStop }},
		last,
	})
	expect(t, err != nil, "The error from before ErrStop is gone")
	expectEqual(t, err.Error(), "a: broken")
	expect(t, !ran, "It ran a task after ErrStop")
	expectEqual(t, lock.Released, 2)`,
        },
        {
          label: "Adds the error of Release at the end",
          code: `lost := errors.New("lock is lost")
	err := run(&Lock{ReleaseFails: lost}, nil)
	expect(t, errors.Is(err, lost), "errors.Is doesn't find the error of Release")
	err = run(&Lock{ReleaseFails: lost}, []Task{{"a", func() error { return errors.New("broken") }}})
	expect(t, err != nil, "There's no error, but two things went wrong")
	expect(t, errors.Is(err, lost), "errors.Is doesn't find the error of Release")
	expect(t, strings.HasPrefix(err.Error(), "a: broken\\n"), "The error of the task should be first, but it's: "+err.Error())`,
        },
      ],
    },
  },
]
