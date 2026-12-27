import type { Item } from "@/lib/roadmaps/types"

export const generics: Item[] = [
  {
    kind: "lesson",
    slug: "one-function-many-types",
    title: "One function, many types",
    steps: [
      {
        text: "These two functions do exactly the same. Only the types are different, but Go checks types, so you need both.",
        code: `package main

import "fmt"

func lastInt(list []int) int {
	return list[len(list)-1]
}

func lastString(list []string) string {
	return list[len(list)-1]
}

func main() {
	fmt.Println(lastInt([]int{4, 8, 15}))
	fmt.Println(lastString([]string{"Ada", "Linus"}))
}`,
        focus: [5, 6, 7, 9, 10, 11],
        seconds: 9,
      },
      {
        text: "This one replaces both. `T` is a type parameter: a name for a type that is filled in later. `any` means that it can be every type. In TypeScript you would write `last<T>`.",
        code: `package main

import "fmt"

func last[T any](list []T) T {
	return list[len(list)-1]
}

func main() {
	fmt.Println(last[int]([]int{4, 8, 15}))
	fmt.Println(last[string]([]string{"Ada", "Linus"}))
}`,
        focus: [5, 6, 7],
        seconds: 13,
      },
      {
        text: "A function like this is called generic. When you call it, you say what `T` is. In the first call every `T` becomes `int`, in the second one `string`.",
        code: `package main

import "fmt"

func last[T any](list []T) T {
	return list[len(list)-1]
}

func main() {
	fmt.Println(last[int]([]int{4, 8, 15}))
	fmt.Println(last[string]([]string{"Ada", "Linus"}))
}`,
        focus: [10, 11],
        seconds: 11,
      },
      {
        text: "Usually you can leave that out. Go sees a list of `int`, so `T` has to be `int`. This is called type inference.",
        code: `package main

import "fmt"

func last[T any](list []T) T {
	return list[len(list)-1]
}

func main() {
	fmt.Println(last([]int{4, 8, 15}))
	fmt.Println(last([]string{"Ada", "Linus"}))
}`,
        focus: [10, 11],
        seconds: 9,
      },
      {
        text: "Go still checks everything. A list of numbers gives you a number back, so you can't put it in a `string`. This doesn't compile.",
        code: `package main

import "fmt"

func last[T any](list []T) T {
	return list[len(list)-1]
}

func main() {
	var name string = last([]int{4, 8, 15})
	fmt.Println(name)
}`,
        focus: [10],
        seconds: 10,
        fails: true,
      },
      {
        text: "What do you return if the list is empty? You can't write `0` or `\"\"`, because you don't know the type. `var zero T` gives you the zero value of whatever `T` is.",
        code: `package main

import "fmt"

func last[T any](list []T) (T, bool) {
	if len(list) == 0 {
		var zero T
		return zero, false
	}
	return list[len(list)-1], true
}

func main() {
	fmt.Println(last([]int{4, 8, 15}))
	fmt.Println(last([]int{}))
}`,
        focus: [5, 6, 7, 8, 9],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "not-only-texts",
    title: "Not only texts",
    assignment:
      '`itemAt` gets something from a list. If that place doesn\'t exist, it returns the fallback:\n\n- `itemAt([]string{"tea", "milk"}, 1, "none")` is `"milk"`.\n- `itemAt([]string{"tea", "milk"}, 5, "none")` is `"none"`.\n\nIt works, but only for texts. Make it generic, so that it works for a list of any type.\n\nThere is also a bug in it: an index below 0 should give the fallback too, and now the program crashes. Fix that as well.',
    starter: `package main

import "fmt"

func itemAt(list []string, index int, fallback string) string {
	if index < len(list) {
		return list[index]
	}
	return fallback
}

func main() {
	drinks := []string{"tea", "milk"}
	fmt.Println(itemAt(drinks, 1, "none"))
	fmt.Println(itemAt(drinks, 5, "none"))
}
`,
    solution: `package main

import "fmt"

func itemAt[T any](list []T, index int, fallback T) T {
	if index >= 0 && index < len(list) {
		return list[index]
	}
	return fallback
}

func main() {
	drinks := []string{"tea", "milk"}
	fmt.Println(itemAt(drinks, 1, "none"))
	fmt.Println(itemAt(drinks, 5, "none"))
}
`,
    checks: {
      tests: [
        {
          label: "Still works for texts",
          code: `drinks := []string{"tea", "milk"}
	expectEqual(t, itemAt(drinks, 0, "none"), "tea")
	expectEqual(t, itemAt(drinks, 1, "none"), "milk")`,
        },
        {
          label: "Works for other types",
          code: `expectEqual(t, itemAt([]int{7, 8, 9}, 2, 0), 9)
	expectEqual(t, itemAt([]bool{true}, 0, false), true)
	expectEqual(t, itemAt([][]int{{1}, {2, 3}}, 1, nil), []int{2, 3})`,
        },
        {
          label: "Gives the fallback after the end",
          code: `expectEqual(t, itemAt([]int{7, 8, 9}, 3, -1), -1)
	expectEqual(t, itemAt([]string{}, 0, "none"), "none")`,
        },
        {
          label: "Gives the fallback below 0",
          code: `expectEqual(t, itemAt([]int{7, 8, 9}, -1, 5), 5)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "constraints",
    title: "Constraints",
    steps: [
      {
        text: "This function counts how often something is in a list. It doesn't compile. `T` can be any type, and some types can't be compared with `==`, like slices.",
        code: `package main

import "fmt"

func count[T any](list []T, wanted T) int {
	found := 0
	for _, item := range list {
		if item == wanted {
			found++
		}
	}
	return found
}

func main() {
	fmt.Println(count([]int{3, 9, 5, 3}, 3))
}`,
        focus: [5, 8],
        seconds: 12,
        fails: true,
      },
      {
        text: "What comes after `T` is the constraint: it says which types are allowed. `comparable` allows every type that works with `==`. Now it compiles, and prints 2.",
        code: `package main

import "fmt"

func count[T comparable](list []T, wanted T) int {
	found := 0
	for _, item := range list {
		if item == wanted {
			found++
		}
	}
	return found
}

func main() {
	fmt.Println(count([]int{3, 9, 5, 3}, 3))
}`,
        focus: [5, 8],
        seconds: 11,
      },
      {
        text: "A constraint works in two directions. Inside the function you can do more with `T`. In return, the caller can use fewer types. A list of slices doesn't compile.",
        code: `package main

import "fmt"

func count[T comparable](list []T, wanted T) int {
	found := 0
	for _, item := range list {
		if item == wanted {
			found++
		}
	}
	return found
}

func main() {
	fmt.Println(count([][]int{{3}, {9}}, []int{3}))
}`,
        focus: [5, 16],
        seconds: 12,
        fails: true,
      },
      {
        text: "Now we want to count what is larger than `wanted`. `comparable` only gives you `==` and `!=`, so `>` doesn't compile.",
        code: `package main

import "fmt"

func count[T comparable](list []T, wanted T) int {
	found := 0
	for _, item := range list {
		if item > wanted {
			found++
		}
	}
	return found
}

func main() {
	fmt.Println(count([]int{3, 9, 5, 3}, 3))
}`,
        focus: [8],
        seconds: 9,
        fails: true,
      },
      {
        text: "`cmp.Ordered` is a constraint from the `cmp` package. It allows all types that have an order: numbers and texts. This prints 2, for the 9 and the 5.",
        code: `package main

import (
	"cmp"
	"fmt"
)

func count[T cmp.Ordered](list []T, wanted T) int {
	found := 0
	for _, item := range list {
		if item > wanted {
			found++
		}
	}
	return found
}

func main() {
	fmt.Println(count([]int{3, 9, 5, 3}, 3))
}`,
        focus: [4, 8, 11],
        seconds: 11,
      },
      {
        text: "Choose the loosest constraint that works: `any` if you only move values around, `comparable` for `==` and for the keys of a map, and `cmp.Ordered` for `<` and `>`.",
        code: `package main

import (
	"cmp"
	"fmt"
)

func count[T cmp.Ordered](list []T, wanted T) int {
	found := 0
	for _, item := range list {
		if item > wanted {
			found++
		}
	}
	return found
}

func main() {
	fmt.Println(count([]string{"b", "a", "c"}, "a"))
}`,
        focus: [8, 19],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-coldest-day",
    title: "The coldest day",
    assignment:
      'Write `extremes`. It returns the lowest and the highest value in a list, and whether there are any values at all.\n\n- `extremes([]int{4, -2, 7})` gives `-2`, `7` and `true`.\n- `extremes([]string{"pear", "apple"})` gives `"apple"`, `"pear"` and `true`.\n- For an empty list, it gives the zero value twice, and `false`.\n\nThe constraint is still `any`. That one allows too much for this function, so choose a better one. Do it with a loop, without functions from the `slices` package.',
    starter: `package main

import "fmt"

func extremes[T any](list []T) (T, T, bool) {
	var zero T
	return zero, zero, false
}

func main() {
	low, high, ok := extremes([]int{4, -2, 7})
	fmt.Println(low, high, ok)
}
`,
    solution: `package main

import (
	"cmp"
	"fmt"
)

func extremes[T cmp.Ordered](list []T) (T, T, bool) {
	if len(list) == 0 {
		var zero T
		return zero, zero, false
	}
	low, high := list[0], list[0]
	for _, item := range list {
		if item < low {
			low = item
		}
		if item > high {
			high = item
		}
	}
	return low, high, true
}

func main() {
	low, high, ok := extremes([]int{4, -2, 7})
	fmt.Println(low, high, ok)
}
`,
    checks: {
      tests: [
        {
          label: "Finds the lowest and the highest number",
          code: `low, high, ok := extremes([]int{4, -2, 7})
	expectEqual(t, []any{low, high, ok}, []any{-2, 7, true})`,
        },
        {
          label: "Works if all numbers are on one side of 0",
          code: `low, high, _ := extremes([]float64{3.5, 1.5, 2})
	expectEqual(t, []float64{low, high}, []float64{1.5, 3.5})
	low, high, _ = extremes([]float64{-3.5, -1.5, -2})
	expectEqual(t, []float64{low, high}, []float64{-3.5, -1.5})`,
        },
        {
          label: "Works for texts",
          code: `low, high, _ := extremes([]string{"pear", "apple", "plum"})
	expectEqual(t, []string{low, high}, []string{"apple", "plum"})`,
        },
        {
          label: "Works with one value, and with none",
          code: `low, high, ok := extremes([]int{5})
	expectEqual(t, []any{low, high, ok}, []any{5, 5, true})
	low, high, ok = extremes([]int{})
	expectEqual(t, []any{low, high, ok}, []any{0, 0, false})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-first-double",
    title: "The first double",
    assignment:
      'Lucky numbers, names, codes: sometimes you need to know if something is in a list twice. Write `firstDouble`, including its type parameter.\n\nIt walks through the list and returns the first value that it has **seen before**, and `true`. If all values are different, it returns the zero value and `false`.\n\n- `firstDouble([]int{3, 8, 5, 8, 3})` gives `8` and `true`. The 3 comes back too, but later.\n- `firstDouble([]string{"a", "b"})` gives `""` and `false`.\n\nIt has to be fast for a list with 200,000 values, so a loop inside a loop is too slow. The function in the starting code only accepts numbers.',
    starter: `package main

import "fmt"

func firstDouble(list []int) (int, bool) {
	panic("todo")
}

func main() {
	fmt.Println(firstDouble([]int{3, 8, 5, 8, 3}))
}
`,
    solution: `package main

import "fmt"

func firstDouble[T comparable](list []T) (T, bool) {
	seen := map[T]bool{}
	for _, item := range list {
		if seen[item] {
			return item, true
		}
		seen[item] = true
	}
	var zero T
	return zero, false
}

func main() {
	fmt.Println(firstDouble([]int{3, 8, 5, 8, 3}))
}
`,
    checks: {
      tests: [
        {
          label: "Finds what comes back first",
          code: `got, ok := firstDouble([]int{3, 8, 5, 8, 3})
	expectEqual(t, []any{got, ok}, []any{8, true})`,
        },
        {
          label: "Works for texts and structs",
          code: `type seat struct{ row, number int }
	text, ok := firstDouble([]string{"b", "a", "a", "b"})
	expectEqual(t, []any{text, ok}, []any{"a", true})
	place, ok := firstDouble([]seat{{1, 2}, {2, 1}, {1, 2}})
	expectEqual(t, []any{place, ok}, []any{seat{1, 2}, true})`,
        },
        {
          label: "Says so if there are no doubles",
          code: `text, ok := firstDouble([]string{"a", "b"})
	expectEqual(t, []any{text, ok}, []any{"", false})
	number, ok := firstDouble([]int{})
	expectEqual(t, []any{number, ok}, []any{0, false})`,
        },
        {
          label: "Is fast for a long list",
          code: `list := make([]int, 200_000)
	for i := range list {
		list[i] = i
	}
	start := time.Now()
	_, ok := firstDouble(list)
	expect(t, !ok, "Every number in this list is different")
	expect(t, time.Since(start) < time.Second, "This took more than a second. Can you remember what you have seen?")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "your-own-constraints",
    title: "Your own constraints",
    steps: [
      {
        text: "`cmp.Ordered` also allows texts, and you can't add up names in a useful way. So here we list the types ourselves. The `|` means or, like a union in TypeScript.",
        code: `package main

import "fmt"

func total[T int | float64](list []T) T {
	var sum T
	for _, item := range list {
		sum += item
	}
	return sum
}

func main() {
	fmt.Println(total([]int{250, 199}))
	fmt.Println(total([]float64{2.5, 0.25}))
}`,
        focus: [5],
        seconds: 12,
      },
      {
        text: "If you need it more than once, give it a name. A constraint is an interface, but with a list of types in it instead of methods.",
        code: `package main

import "fmt"

type Number interface {
	int | float64
}

func total[T Number](list []T) T {
	var sum T
	for _, item := range list {
		sum += item
	}
	return sum
}

func main() {
	fmt.Println(total([]int{250, 199}))
	fmt.Println(total([]float64{2.5, 0.25}))
}`,
        focus: [5, 6, 7, 9],
        seconds: 10,
      },
      {
        text: "`Cents` is a type of our own, built on `int`. This doesn't compile: `Number` allows `int`, and `Cents` is another type.",
        code: `package main

import "fmt"

type Number interface {
	int | float64
}

type Cents int

func total[T Number](list []T) T {
	var sum T
	for _, item := range list {
		sum += item
	}
	return sum
}

func main() {
	fmt.Println(total([]Cents{250, 199}))
}`,
        focus: [6, 9, 20],
        seconds: 10,
        fails: true,
      },
      {
        text: "`~int` means: `int`, and every type that is built on it. The type below is called the underlying type. Now `Cents` is allowed too.",
        code: `package main

import "fmt"

type Number interface {
	~int | ~float64
}

type Cents int

func total[T Number](list []T) T {
	var sum T
	for _, item := range list {
		sum += item
	}
	return sum
}

func main() {
	fmt.Println(total([]Cents{250, 199}))
}`,
        focus: [6, 9],
        seconds: 10,
      },
      {
        text: "`T` is `Cents` here, so the sum is `Cents` as well. Its own `String` method still works, and this prints €4.49. With a plain `int` that would be lost.",
        code: `package main

import "fmt"

type Number interface {
	~int | ~float64
}

type Cents int

func (c Cents) String() string {
	return fmt.Sprintf("€%.2f", float64(c)/100)
}

func total[T Number](list []T) T {
	var sum T
	for _, item := range list {
		sum += item
	}
	return sum
}

func main() {
	fmt.Println(total([]Cents{250, 199}))
}`,
        focus: [11, 12, 13, 24],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "steps-per-day",
    title: "Steps per day",
    assignment:
      "A watch counts steps, and you want the average per day. Write `average`, and complete the constraint `Number`.\n\n- `average([]Steps{4000, 5001})` is `4500.5`. The answer is always a `float64`, and keeps what comes after the decimal point.\n- It has to work for `int`, `int64` and `float64`, and for types that are built on those, like `Steps`.\n- For an empty list, the average is 0.\n\nWith `float64(value)` you can turn a `T` into a `float64`, if every type in the constraint allows it.",
    starter: `package main

import "fmt"

type Steps int

type Number interface {
	int
}

func average[T Number](list []T) float64 {
	panic("todo")
}

func main() {
	fmt.Println(average([]int{4000, 5001}))

	// This one should compile too:
	// fmt.Println(average([]Steps{4000, 5001}))
}
`,
    solution: `package main

import "fmt"

type Steps int

type Number interface {
	~int | ~int64 | ~float64
}

func average[T Number](list []T) float64 {
	if len(list) == 0 {
		return 0
	}
	var sum T
	for _, item := range list {
		sum += item
	}
	return float64(sum) / float64(len(list))
}

func main() {
	fmt.Println(average([]int{4000, 5001}))
	fmt.Println(average([]Steps{4000, 5001}))
}
`,
    checks: {
      tests: [
        {
          label: "Keeps what comes after the decimal point",
          code: `expectEqual(t, average([]int{4000, 5001}), 4500.5)
	expectEqual(t, average([]int64{1, 2, 3, 4}), 2.5)`,
        },
        {
          label: "Works for numbers with decimals",
          code: `expectEqual(t, average([]float64{0.5, 1, 0.75}), 0.75)`,
        },
        {
          label: "Works for types built on a number",
          code: `type Grams int64
	type Liters float64
	expectEqual(t, average([]Steps{10, 5}), 7.5)
	expectEqual(t, average([]Grams{10, 5}), 7.5)
	expectEqual(t, average([]Liters{1.5, 0.5}), 1.0)`,
        },
        {
          label: "Is 0 for an empty list",
          code: `expectEqual(t, average([]int{}), 0.0)
	expectEqual(t, average([]Steps{}), 0.0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "two-type-parameters",
    title: "Two type parameters",
    steps: [
      {
        text: "Go's slices don't have `map`, `filter` or `reduce`, but you can write them. `change` is a function that you pass in, like a callback in JavaScript.",
        code: `package main

import (
	"fmt"
	"strings"
)

func Map[T any](list []T, change func(T) T) []T {
	result := make([]T, 0, len(list))
	for _, item := range list {
		result = append(result, change(item))
	}
	return result
}

func main() {
	names := []string{"Ada", "Linus"}
	fmt.Println(Map(names, strings.ToUpper))
}`,
        focus: [8, 11, 18],
        seconds: 12,
      },
      {
        text: "It's called `Map` with a capital, because `map` is a word of the language. This one has a limit: a `T` goes in, and a `T` has to come out.",
        code: `package main

import (
	"fmt"
	"strings"
)

func Map[T any](list []T, change func(T) T) []T {
	result := make([]T, 0, len(list))
	for _, item := range list {
		result = append(result, change(item))
	}
	return result
}

func main() {
	names := []string{"Ada", "Linus"}
	fmt.Println(Map(names, strings.ToUpper))
}`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "So you can't turn names into their lengths. `T` would have to be a `string` and an `int` at the same time, and this doesn't compile.",
        code: `package main

import "fmt"

func Map[T any](list []T, change func(T) T) []T {
	result := make([]T, 0, len(list))
	for _, item := range list {
		result = append(result, change(item))
	}
	return result
}

func main() {
	names := []string{"Ada", "Linus"}
	size := func(name string) int { return len(name) }
	fmt.Println(Map(names, size))
}`,
        focus: [5, 14, 15],
        seconds: 10,
        fails: true,
      },
      {
        text: "With a second type parameter, it works. `T` is what goes in, and `U` is what comes out. Both can be any type.",
        code: `package main

import "fmt"

func Map[T, U any](list []T, change func(T) U) []U {
	result := make([]U, 0, len(list))
	for _, item := range list {
		result = append(result, change(item))
	}
	return result
}

func main() {
	names := []string{"Ada", "Linus"}
	size := func(name string) int { return len(name) }
	fmt.Println(Map(names, size))
}`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "Go still finds both types by itself. `names` tells it that `T` is `string`, and the result of `size` tells it that `U` is `int`.",
        code: `package main

import "fmt"

func Map[T, U any](list []T, change func(T) U) []U {
	result := make([]U, 0, len(list))
	for _, item := range list {
		result = append(result, change(item))
	}
	return result
}

func main() {
	names := []string{"Ada", "Linus"}
	size := func(name string) int { return len(name) }
	fmt.Println(Map(names, size))
}`,
        focus: [14, 15, 16],
        seconds: 10,
      },
      {
        text: "If you only need it once, a plain loop is just as good. Most Go code does it like this, and everyone can read it right away.",
        code: `package main

import "fmt"

func main() {
	names := []string{"Ada", "Linus"}
	var sizes []int
	for _, name := range names {
		sizes = append(sizes, len(name))
	}
	fmt.Println(sizes)
}`,
        focus: [7, 8, 9, 10],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "yes-and-no",
    title: "Yes and no",
    assignment:
      "Write `partition`. It splits a list in two: first everything for which `ok` returns true, and then the rest. Both keep their order.\n\nWith a function that checks if a number is even, `[]int{1, 2, 3, 4}` becomes `[2 4]` and `[1 3]`.\n\n- It works for every type.\n- Call `ok` only once for each item.\n- The list that you get must stay as it is.\n\nThis time you write the whole first line yourself. Look at `main` to see what goes in and what comes out.",
    starter: `package main

import "fmt"

// Write partition here.

func main() {
	even := func(n int) bool { return n%2 == 0 }
	yes, no := partition([]int{1, 2, 3, 4}, even)
	fmt.Println(yes, no)
}
`,
    solution: `package main

import "fmt"

func partition[T any](list []T, ok func(T) bool) ([]T, []T) {
	var yes, no []T
	for _, item := range list {
		if ok(item) {
			yes = append(yes, item)
		} else {
			no = append(no, item)
		}
	}
	return yes, no
}

func main() {
	even := func(n int) bool { return n%2 == 0 }
	yes, no := partition([]int{1, 2, 3, 4}, even)
	fmt.Println(yes, no)
}
`,
    checks: {
      tests: [
        {
          label: "Splits the list, in the same order",
          code: `yes, no := partition([]int{5, 2, 8, 1, 4}, func(n int) bool { return n > 3 })
	expectEqual(t, yes, []int{5, 8, 4})
	expectEqual(t, no, []int{2, 1})`,
        },
        {
          label: "Works for other types",
          code: `short, long := partition([]string{"a", "tea", "b"}, func(s string) bool { return len(s) == 1 })
	expectEqual(t, short, []string{"a", "b"})
	expectEqual(t, long, []string{"tea"})
	_, rest := partition([][]int{{1}, {}}, func(l []int) bool { return len(l) > 0 })
	expectEqual(t, len(rest), 1)`,
        },
        {
          label: "Leaves the list as it is",
          code: `list := []int{1, 2, 3, 4}
	partition(list, func(n int) bool { return n%2 == 0 })
	expectEqual(t, list, []int{1, 2, 3, 4})`,
        },
        {
          label: "Asks only once for each item",
          code: `calls := 0
	partition([]int{1, 2, 3}, func(int) bool { calls++; return true })
	expectEqual(t, calls, 3)`,
        },
        {
          label: "Works if one side is empty",
          code: `yes, no := partition([]int{1, 3}, func(n int) bool { return n%2 == 0 })
	expect(t, len(yes) == 0, "There are no even numbers here")
	expectEqual(t, no, []int{1, 3})`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "down-to-one-value",
    title: "Down to one value",
    assignment:
      "Write two functions.\n\n`reduce` turns a list into one value, like `reduce` in JavaScript. It begins with `start`. Then it calls `combine` for each item from left to right, with the value so far and the item. The result is the new value so far. For an empty list, you get `start` back.\n\nThe value so far can have another type than the items, so you need two type parameters.\n\n`stock` uses `reduce` to add up deliveries. It returns a map with how many you have of each product. A delivery with a negative `Count` takes something away. Products that end up at exactly 0 stay in the map.\n\nFor the deliveries in `main`, that's `map[lamp:4 rug:2]`.",
    starter: `package main

import "fmt"

type Delivery struct {
	Product string
	Count   int
}

// Write reduce here.

func stock(deliveries []Delivery) map[string]int {
	panic("todo")
}

func main() {
	fmt.Println(stock([]Delivery{
		{"lamp", 5}, {"rug", 2}, {"lamp", -1},
	}))
}
`,
    solution: `package main

import "fmt"

type Delivery struct {
	Product string
	Count   int
}

func reduce[T, U any](list []T, start U, combine func(U, T) U) U {
	value := start
	for _, item := range list {
		value = combine(value, item)
	}
	return value
}

func stock(deliveries []Delivery) map[string]int {
	add := func(counts map[string]int, d Delivery) map[string]int {
		counts[d.Product] += d.Count
		return counts
	}
	return reduce(deliveries, map[string]int{}, add)
}

func main() {
	fmt.Println(stock([]Delivery{
		{"lamp", 5}, {"rug", 2}, {"lamp", -1},
	}))
}
`,
    checks: {
      tests: [
        {
          label: "Reduces a list to one value",
          code: `add := func(sum, n int) int { return sum + n }
	expectEqual(t, reduce([]int{1, 2, 3}, 10, add), 16)
	expectEqual(t, reduce([]int{}, 10, add), 10)`,
        },
        {
          label: "Goes from left to right, to another type",
          code: `join := func(text string, n int) string { return text + strconv.Itoa(n) }
	expectEqual(t, reduce([]int{1, 2, 3}, ">", join), ">123")`,
        },
        {
          label: "Adds up the deliveries",
          code: `got := stock([]Delivery{{"lamp", 5}, {"rug", 2}, {"lamp", -1}, {"rug", 1}})
	expectEqual(t, got, map[string]int{"lamp": 4, "rug": 3})`,
        },
        {
          label: "Keeps products at 0, and works without deliveries",
          code: `expectEqual(t, stock([]Delivery{{"rug", 2}, {"rug", -2}}), map[string]int{"rug": 0})
	expect(t, len(stock(nil)) == 0, "Without deliveries the map should be empty")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "generic-types",
    title: "Generic types",
    steps: [
      {
        text: "A type can have type parameters too. This is a stack: a pile where you put things on top, and take them off the top. What's in it is up to you.",
        code: `package main

import "fmt"

type Stack[T any] struct {
	items []T
}

func main() {
	plates := Stack[string]{}
	fmt.Println(len(plates.items))
}`,
        focus: [5, 6, 7],
        seconds: 11,
      },
      {
        text: "`Stack[string]` and `Stack[int]` are two different types. For a type, Go can't guess `T`. If you leave it out, it doesn't compile.",
        code: `package main

import "fmt"

type Stack[T any] struct {
	items []T
}

func main() {
	plates := Stack{}
	fmt.Println(len(plates.items))
}`,
        focus: [10],
        seconds: 10,
        fails: true,
      },
      {
        text: "In a method, you repeat the name of the type parameter: `*Stack[T]`. Without the constraint, because that's already in the type.",
        code: `package main

import "fmt"

type Stack[T any] struct {
	items []T
}

func (s *Stack[T]) Push(item T) {
	s.items = append(s.items, item)
}

func main() {
	plates := Stack[string]{}
	plates.Push("blue")
	plates.Push("white")
	fmt.Println(len(plates.items))
}`,
        focus: [9, 10, 11],
        seconds: 10,
      },
      {
        text: "A list of `any` could hold everything too, but then you don't know what comes out. Here Go knows it's a `string`, and pushing a number doesn't compile.",
        code: `package main

import "fmt"

type Stack[T any] struct {
	items []T
}

func (s *Stack[T]) Push(item T) {
	s.items = append(s.items, item)
}

func main() {
	plates := Stack[string]{}
	plates.Push("blue")
	plates.Push(12)
	fmt.Println(len(plates.items))
}`,
        focus: [14, 16],
        seconds: 11,
        fails: true,
      },
      {
        text: "Such a type often gets a function to make one. That is a generic function, so there `T` can be inferred. It sees two texts, and makes a `Stack[string]`.",
        code: `package main

import "fmt"

type Stack[T any] struct {
	items []T
}

func newStack[T any](items ...T) *Stack[T] {
	return &Stack[T]{items: items}
}

func (s *Stack[T]) Push(item T) {
	s.items = append(s.items, item)
}

func main() {
	plates := newStack("blue", "white")
	plates.Push("green")
	fmt.Println(len(plates.items))
}`,
        focus: [9, 10, 11, 18],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "undo",
    title: "Undo",
    assignment:
      "Finish `History`. It remembers all the earlier versions of something, so you can undo changes. It works for every type.\n\n- `newHistory(start)` makes one, with `start` as the current version.\n- `Current()` returns the current version.\n- `Set(value)` makes `value` the current version.\n- `Undo()` goes back one version and returns `true`. If you are at the start already, nothing changes and it returns `false`.\n- `Redo()` takes back the last undo and returns `true`. If there is nothing to redo, it returns `false`.\n\nAfter a `Set`, you can't redo what you had undone before. That's how your editor works too.\n\nChoose the fields of the struct yourself.",
    starter: `package main

import "fmt"

type History[T any] struct {
}

func newHistory[T any](start T) *History[T] {
	panic("todo")
}

func (h *History[T]) Current() T {
	panic("todo")
}

func (h *History[T]) Set(value T) {
	panic("todo")
}

func (h *History[T]) Undo() bool {
	panic("todo")
}

func (h *History[T]) Redo() bool {
	panic("todo")
}

func main() {
	title := newHistory("Draft")
	title.Set("My trip")
	title.Set("My trp")
	title.Undo()
	fmt.Println(title.Current())
}
`,
    solution: `package main

import "fmt"

type History[T any] struct {
	versions []T
	current  int
}

func newHistory[T any](start T) *History[T] {
	return &History[T]{versions: []T{start}}
}

func (h *History[T]) Current() T {
	return h.versions[h.current]
}

func (h *History[T]) Set(value T) {
	// Everything after the current version is gone now.
	h.versions = append(h.versions[:h.current+1], value)
	h.current++
}

func (h *History[T]) Undo() bool {
	if h.current == 0 {
		return false
	}
	h.current--
	return true
}

func (h *History[T]) Redo() bool {
	if h.current == len(h.versions)-1 {
		return false
	}
	h.current++
	return true
}

func main() {
	title := newHistory("Draft")
	title.Set("My trip")
	title.Set("My trp")
	title.Undo()
	fmt.Println(title.Current())
}
`,
    checks: {
      tests: [
        {
          label: "Remembers the current version",
          code: `h := newHistory("a")
	expectEqual(t, h.Current(), "a")
	h.Set("b")
	h.Set("c")
	expectEqual(t, h.Current(), "c")`,
        },
        {
          label: "Goes back, until the start",
          code: `h := newHistory(1)
	h.Set(2)
	h.Set(3)
	expectEqual(t, []any{h.Undo(), h.Current()}, []any{true, 2})
	expectEqual(t, []any{h.Undo(), h.Current()}, []any{true, 1})
	expectEqual(t, []any{h.Undo(), h.Current()}, []any{false, 1})`,
        },
        {
          label: "Goes forward again",
          code: `h := newHistory(1)
	expectEqual(t, h.Redo(), false)
	h.Set(2)
	h.Set(3)
	h.Undo()
	h.Undo()
	expectEqual(t, []any{h.Redo(), h.Current()}, []any{true, 2})
	expectEqual(t, []any{h.Redo(), h.Current()}, []any{true, 3})
	expectEqual(t, []any{h.Redo(), h.Current()}, []any{false, 3})`,
        },
        {
          label: "Can't redo after a new change",
          code: `h := newHistory([]string{"a"})
	h.Set([]string{"b"})
	h.Set([]string{"c"})
	h.Undo()
	h.Undo()
	h.Set([]string{"d"})
	expectEqual(t, []any{h.Redo(), h.Current()}, []any{false, []string{"d"}})
	h.Undo()
	expectEqual(t, h.Current(), []string{"a"})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-generic-set",
    title: "A generic set",
    steps: [
      {
        text: "JavaScript has `Set`, Go doesn't. But a map can do the job: the items are the keys, and each key is in there only once.",
        code: `package main

import "fmt"

type Set[T comparable] map[T]bool

func main() {
	fruit := Set[string]{}
	fruit["pear"] = true
	fruit["pear"] = true
	fmt.Println(len(fruit))
}`,
        focus: [5, 9, 10],
        seconds: 10,
      },
      {
        text: "We don't need the values. `struct{}` is a struct without fields, which takes no memory. `struct{}{}` is the only value it has. You'll see this a lot in Go.",
        code: `package main

import "fmt"

type Set[T comparable] map[T]struct{}

func main() {
	fruit := Set[string]{}
	fruit["pear"] = struct{}{}
	fruit["pear"] = struct{}{}
	fmt.Println(len(fruit))
}`,
        focus: [5, 9, 10],
        seconds: 12,
      },
      {
        text: "With two methods, it's nice to use. `Has` only looks whether the key is there. This prints 1, and then true.",
        code: `package main

import "fmt"

type Set[T comparable] map[T]struct{}

func (s Set[T]) Add(item T) {
	s[item] = struct{}{}
}

func (s Set[T]) Has(item T) bool {
	_, ok := s[item]
	return ok
}

func main() {
	fruit := Set[string]{}
	fruit.Add("pear")
	fruit.Add("pear")
	fmt.Println(len(fruit), fruit.Has("pear"))
}`,
        focus: [7, 8, 9, 11, 12, 13, 14],
        seconds: 11,
      },
      {
        text: "The keys of a map have to work with `==`, so the constraint has to be `comparable`. With `any`, the type itself doesn't compile.",
        code: `package main

import "fmt"

type Set[T any] map[T]struct{}

func (s Set[T]) Add(item T) {
	s[item] = struct{}{}
}

func (s Set[T]) Has(item T) bool {
	_, ok := s[item]
	return ok
}

func main() {
	fruit := Set[string]{}
	fruit.Add("pear")
	fruit.Add("pear")
	fmt.Println(len(fruit), fruit.Has("pear"))
}`,
        focus: [5],
        seconds: 10,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-day-for-everyone",
    title: "A day for everyone",
    assignment:
      "A group of friends wants to have dinner. Everyone sends the days they can, as a `Set`. Write `inAll`, which returns a new set with only the items that are in **every** set.\n\nIf Ada can on Monday and Friday, Linus on Friday and Sunday, and Grace on Friday, the answer is Friday.\n\n- It gets any number of sets, and works for every type that a set can hold.\n- Without any sets, the answer is an empty set.\n- The sets you get must not change, not even later when someone changes your answer.",
    starter: `package main

import "fmt"

type Set[T comparable] map[T]struct{}

func newSet[T comparable](items ...T) Set[T] {
	set := Set[T]{}
	for _, item := range items {
		set[item] = struct{}{}
	}
	return set
}

func (s Set[T]) Has(item T) bool {
	_, ok := s[item]
	return ok
}

func inAll[T comparable](sets ...Set[T]) Set[T] {
	panic("todo")
}

func main() {
	ada := newSet("Mon", "Fri")
	linus := newSet("Fri", "Sun")
	grace := newSet("Fri")
	for day := range inAll(ada, linus, grace) {
		fmt.Println(day)
	}
}
`,
    solution: `package main

import "fmt"

type Set[T comparable] map[T]struct{}

func newSet[T comparable](items ...T) Set[T] {
	set := Set[T]{}
	for _, item := range items {
		set[item] = struct{}{}
	}
	return set
}

func (s Set[T]) Has(item T) bool {
	_, ok := s[item]
	return ok
}

func inAll[T comparable](sets ...Set[T]) Set[T] {
	result := Set[T]{}
	if len(sets) == 0 {
		return result
	}
	for item := range sets[0] {
		everywhere := true
		for _, set := range sets[1:] {
			if !set.Has(item) {
				everywhere = false
			}
		}
		if everywhere {
			result[item] = struct{}{}
		}
	}
	return result
}

func main() {
	ada := newSet("Mon", "Fri")
	linus := newSet("Fri", "Sun")
	grace := newSet("Fri")
	for day := range inAll(ada, linus, grace) {
		fmt.Println(day)
	}
}
`,
    checks: {
      tests: [
        {
          label: "Finds what is in every set",
          code: `got := inAll(newSet("Mon", "Tue", "Fri"), newSet("Tue", "Fri", "Sun"), newSet("Fri", "Tue"))
	expectEqual(t, got, newSet("Tue", "Fri"))`,
        },
        {
          label: "Leaves out what is missing in one set",
          code: `expectEqual(t, inAll(newSet(1, 2), newSet(2), newSet(1, 2)), newSet(2))
	expect(t, len(inAll(newSet(1, 2), newSet(1, 2), newSet(3))) == 0, "Nothing is in all three sets here")`,
        },
        {
          label: "Works with one set, and with none",
          code: `expectEqual(t, inAll(newSet(1, 2)), newSet(1, 2))
	got := inAll[int]()
	expect(t, got != nil && len(got) == 0, "Without sets, the answer should be an empty set, and not nil")`,
        },
        {
          label: "Leaves the other sets alone",
          code: `one, two := newSet(1, 2, 3), newSet(3, 4)
	inAll(one, two)
	expectEqual(t, []Set[int]{one, two}, []Set[int]{newSet(1, 2, 3), newSet(3, 4)})
	inAll(one)[9] = struct{}{}
	expect(t, !one.Has(9), "Changing the answer also changed one of the sets")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "generic-methods",
    title: "Generic methods",
    steps: [
      {
        text: "`List` is a type of our own, built on a slice. Its method knows `T`, because that belongs to the type.",
        code: `package main

import "fmt"

type List[T any] []T

func (l List[T]) First(count int) List[T] {
	return l[:min(count, len(l))]
}

func main() {
	names := List[string]{"Ada", "Linus", "Grace"}
	fmt.Println(names.First(2))
}`,
        focus: [5, 7, 8, 9],
        seconds: 9,
      },
      {
        text: "A method can also have a type parameter of its own. `U` comes after its name, and Go finds out what it is when you call it. Here that's `int`.",
        code: `package main

import "fmt"

type List[T any] []T

func (l List[T]) Map[U any](change func(T) U) List[U] {
	var result List[U]
	for _, item := range l {
		result = append(result, change(item))
	}
	return result
}

func main() {
	names := List[string]{"Ada", "Linus", "Grace"}
	size := func(name string) int { return len(name) }
	fmt.Println(names.Map(size))
}`,
        focus: [7, 17, 18],
        seconds: 12,
      },
      {
        text: "This is new in Go 1.27. In older code you'll see a function for this, like the `Map(names, size)` you saw before.",
        code: `package main

import "fmt"

type List[T any] []T

func (l List[T]) Map[U any](change func(T) U) List[U] {
	var result List[U]
	for _, item := range l {
		result = append(result, change(item))
	}
	return result
}

func main() {
	names := List[string]{"Ada", "Linus", "Grace"}
	size := func(name string) int { return len(name) }
	fmt.Println(names.Map(size))
}`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "As a method, you can put them one after another, and read from left to right. First the lengths, then twice as much.",
        code: `package main

import "fmt"

type List[T any] []T

func (l List[T]) Map[U any](change func(T) U) List[U] {
	var result List[U]
	for _, item := range l {
		result = append(result, change(item))
	}
	return result
}

func main() {
	names := List[string]{"Ada", "Linus", "Grace"}
	size := func(name string) int { return len(name) }
	double := func(n int) int { return n * 2 }
	fmt.Println(names.Map(size).Map(double))
}`,
        focus: [18, 19],
        seconds: 9,
      },
      {
        text: "There is one limit: an interface can't ask for a method with its own type parameters. This doesn't compile.",
        code: `package main

import "fmt"

type List[T any] []T

type Mapper[T any] interface {
	Map[U any](change func(T) U) List[U]
}

func main() {
	names := List[string]{"Ada", "Linus", "Grace"}
	fmt.Println(names)
}`,
        focus: [7, 8, 9],
        seconds: 9,
        fails: true,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "sort-the-parcels",
    title: "Sort the parcels",
    assignment:
      'Parcels have to be put together per city, or per weight, or per anything else. Write the method `GroupBy` for `List`.\n\nIt gets a function that returns the key of an item. The result is a map, with a `List` of all items for each key. The items in a group keep their order.\n\n`List[string]{"kiwi", "fig", "plum"}`, grouped by length, becomes `map[3:[fig] 4:[kiwi plum]]`.\n\nThe key can have any type that a map allows. So the method needs a type parameter of its own, and you write the whole first line yourself.',
    starter: `package main

import "fmt"

type List[T any] []T

// Write the method GroupBy here.

func main() {
	fruit := List[string]{"kiwi", "fig", "plum"}
	size := func(name string) int { return len(name) }
	fmt.Println(fruit.GroupBy(size))
}
`,
    solution: `package main

import "fmt"

type List[T any] []T

func (l List[T]) GroupBy[K comparable](key func(T) K) map[K]List[T] {
	groups := map[K]List[T]{}
	for _, item := range l {
		k := key(item)
		groups[k] = append(groups[k], item)
	}
	return groups
}

func main() {
	fruit := List[string]{"kiwi", "fig", "plum"}
	size := func(name string) int { return len(name) }
	fmt.Println(fruit.GroupBy(size))
}
`,
    checks: {
      tests: [
        {
          label: "Groups the items, in the same order",
          code: `fruit := List[string]{"kiwi", "fig", "plum", "nut", "pear"}
	got := fruit.GroupBy(func(name string) int { return len(name) })
	expectEqual(t, got, map[int]List[string]{3: {"fig", "nut"}, 4: {"kiwi", "plum", "pear"}})`,
        },
        {
          label: "Works with other items and keys",
          code: `type parcel struct {
		city  string
		grams int
	}
	parcels := List[parcel]{{"Delft", 200}, {"Breda", 900}, {"Delft", 700}}
	perCity := parcels.GroupBy(func(p parcel) string { return p.city })
	expectEqual(t, perCity, map[string]List[parcel]{
		"Delft": {{"Delft", 200}, {"Delft", 700}},
		"Breda": {{"Breda", 900}},
	})
	heavy := parcels.GroupBy(func(p parcel) bool { return p.grams > 500 })
	expectEqual(t, []int{len(heavy[true]), len(heavy[false])}, []int{2, 1})`,
        },
        {
          label: "Works for an empty list",
          code: `got := List[int]{}.GroupBy(func(n int) int { return n })
	expect(t, len(got) == 0, "An empty list has no groups")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "generics-or-an-interface",
    title: "Generics or an interface",
    steps: [
      {
        text: "An interface with methods can be a constraint too. `fmt.Stringer` asks for a `String` method, so `T` can be every type that has one.",
        code: `package main

import "fmt"

type Room int

func (r Room) String() string {
	return fmt.Sprintf("room %d", int(r))
}

func announce[T fmt.Stringer](item T) {
	fmt.Println("Now in " + item.String())
}

func main() {
	announce(Room(4))
}`,
        focus: [11, 12, 13],
        seconds: 11,
      },
      {
        text: "But here `T` adds nothing. A normal parameter with the interface as its type does the same, and is easier to read.",
        code: `package main

import "fmt"

type Room int

func (r Room) String() string {
	return fmt.Sprintf("room %d", int(r))
}

func announce(item fmt.Stringer) {
	fmt.Println("Now in " + item.String())
}

func main() {
	announce(Room(4))
}`,
        focus: [11],
        seconds: 9,
      },
      {
        text: "It changes if you want to give the item back. The caller only gets a `fmt.Stringer`. Go doesn't know anymore that it's a `Room`, so `+ 1` doesn't compile.",
        code: `package main

import "fmt"

type Room int

func (r Room) String() string {
	return fmt.Sprintf("room %d", int(r))
}

func announce(item fmt.Stringer) fmt.Stringer {
	fmt.Println("Now in " + item.String())
	return item
}

func main() {
	next := announce(Room(4)) + 1
	fmt.Println("Next in", next)
}`,
        focus: [11, 13, 17],
        seconds: 12,
        fails: true,
      },
      {
        text: "With a type parameter, a `Room` goes in and a `Room` comes out. So this works, and prints room 5 on the last line.",
        code: `package main

import "fmt"

type Room int

func (r Room) String() string {
	return fmt.Sprintf("room %d", int(r))
}

func announce[T fmt.Stringer](item T) T {
	fmt.Println("Now in " + item.String())
	return item
}

func main() {
	next := announce(Room(4)) + 1
	fmt.Println("Next in", next)
}`,
        focus: [11, 17],
        seconds: 10,
      },
      {
        text: "So use an interface if you only call methods. Use a type parameter if the same type has to be in several places: two parameters, a list, or the result.",
        code: `package main

import "fmt"

type Room int

func (r Room) String() string {
	return fmt.Sprintf("room %d", int(r))
}

func announce[T fmt.Stringer](item T) T {
	fmt.Println("Now in " + item.String())
	return item
}

func main() {
	next := announce(Room(4)) + 1
	fmt.Println("Next in", next)
}`,
        focus: [11],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-small-cache",
    title: "A small cache",
    assignment:
      "The last one. A cache keeps answers that were hard to get, so you don't have to get them again. But it can't grow forever. If it's full, the item that wasn't used for the longest time has to go. That's called an LRU cache, for least recently used.\n\nFinish `Cache`. It has keys of one type and values of another, so choose the type parameters and their constraints yourself.\n\n- `newCache[string, int](2)` makes a cache for at most 2 items. That number is always at least 1.\n- `Put(key, value)` stores a value. If the key is there already, it gets the new value. If the key is new and the cache is full, the least recently used item is removed first.\n- `Get(key)` returns the value and `true`, or the zero value and `false`.\n\nAn item is used when you `Put` it, and also when you `Get` it.\n\nIt doesn't have to be fast. `slices.Index(list, item)` and `slices.Delete(list, from, to)` from the `slices` package can help. `slices.Delete` returns the new list.",
    starter: `package main

import "fmt"

type Cache struct {
}

func newCache(size int) *Cache {
	panic("todo")
}

// Write the methods Put and Get here.

func main() {
	cache := newCache[string, int](2)
	cache.Put("a", 1)
	cache.Put("b", 2)
	cache.Get("a")
	cache.Put("c", 3)
	fmt.Println(cache.Get("a"))
	fmt.Println(cache.Get("b"))
}
`,
    solution: `package main

import (
	"fmt"
	"slices"
)

type Cache[K comparable, V any] struct {
	size   int
	values map[K]V
	// The key that was used last is at the end.
	order []K
}

func newCache[K comparable, V any](size int) *Cache[K, V] {
	return &Cache[K, V]{size: size, values: map[K]V{}}
}

func (c *Cache[K, V]) use(key K) {
	if i := slices.Index(c.order, key); i >= 0 {
		c.order = slices.Delete(c.order, i, i+1)
	}
	c.order = append(c.order, key)
}

func (c *Cache[K, V]) Put(key K, value V) {
	_, known := c.values[key]
	if !known && len(c.values) == c.size {
		delete(c.values, c.order[0])
		c.order = c.order[1:]
	}
	c.values[key] = value
	c.use(key)
}

func (c *Cache[K, V]) Get(key K) (V, bool) {
	value, ok := c.values[key]
	if ok {
		c.use(key)
	}
	return value, ok
}

func main() {
	cache := newCache[string, int](2)
	cache.Put("a", 1)
	cache.Put("b", 2)
	cache.Get("a")
	cache.Put("c", 3)
	fmt.Println(cache.Get("a"))
	fmt.Println(cache.Get("b"))
}
`,
    checks: {
      tests: [
        {
          label: "Remembers values of any type",
          code: `cache := newCache[int, []string](2)
	cache.Put(7, []string{"a", "b"})
	got, ok := cache.Get(7)
	expectEqual(t, []any{got, ok}, []any{[]string{"a", "b"}, true})
	got, ok = cache.Get(8)
	expect(t, got == nil && !ok, "Get should give the zero value and false for a key that isn't there")`,
        },
        {
          label: "Removes the oldest item if it's full",
          code: `cache := newCache[string, int](2)
	cache.Put("a", 1)
	cache.Put("b", 2)
	cache.Put("c", 3)
	_, a := cache.Get("a")
	_, b := cache.Get("b")
	_, c := cache.Get("c")
	expectEqual(t, []bool{a, b, c}, []bool{false, true, true})`,
        },
        {
          label: "Keeps what you used with Get",
          code: `cache := newCache[string, int](3)
	cache.Get("nothing")
	cache.Put("a", 1)
	cache.Put("b", 2)
	cache.Put("c", 3)
	cache.Get("a")
	cache.Get("b")
	cache.Get("a")
	cache.Put("d", 4)
	cache.Put("e", 5)
	_, a := cache.Get("a")
	_, b := cache.Get("b")
	_, c := cache.Get("c")
	expectEqual(t, []bool{a, b, c}, []bool{true, false, false})`,
        },
        {
          label: "Replaces a value without removing another",
          code: `cache := newCache[string, int](2)
	cache.Put("a", 1)
	cache.Put("b", 2)
	cache.Put("a", 10)
	b, ok := cache.Get("b")
	expectEqual(t, []any{b, ok}, []any{2, true})
	a, ok := cache.Get("a")
	expectEqual(t, []any{a, ok}, []any{10, true})`,
        },
        {
          label: "Counts replacing a value as using it",
          code: `cache := newCache[string, int](2)
	cache.Put("a", 1)
	cache.Put("b", 2)
	cache.Put("a", 10)
	cache.Put("c", 3)
	_, a := cache.Get("a")
	_, b := cache.Get("b")
	expectEqual(t, []bool{a, b}, []bool{true, false})`,
        },
      ],
    },
  },
]
