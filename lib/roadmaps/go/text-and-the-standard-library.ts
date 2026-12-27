import type { Item } from "@/lib/roadmaps/types"

export const textAndTheStandardLibrary: Item[] = [
  {
    kind: "lesson",
    slug: "bytes-and-runes",
    title: "Bytes and runes",
    steps: [
      {
        text: "`crème` has 5 letters, but this prints 6. A `string` in Go is a row of bytes, and `len` counts those. The `è` takes two of them.",
        code: `package main

import "fmt"

func main() {
	word := "crème"
	fmt.Println(len(word))
}`,
        focus: [6, 7],
        seconds: 10,
      },
      {
        text: "With an index, you get one byte. This prints 195, which is only the first half of the `è`. So never cut a text at a place you just guessed.",
        code: `package main

import "fmt"

func main() {
	word := "crème"
	fmt.Println(word[2])
}`,
        focus: [7],
        seconds: 10,
      },
      {
        text: "`range` does read whole characters. Look at the places: after 2 comes 4, because the `è` is on 2 and 3.",
        code: `package main

import "fmt"

func main() {
	word := "crème"
	for i, letter := range word {
		fmt.Println(i, string(letter))
	}
}`,
        focus: [7, 8],
        seconds: 10,
      },
      {
        text: "`letter` is a `rune`: the number of a character in Unicode. If you print it as it is, you see that number. For the `è` it's 232. `string` turns it into text.",
        code: `package main

import "fmt"

func main() {
	word := "crème"
	for _, letter := range word {
		fmt.Println(letter, string(letter))
	}
}`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "Do you need the third character? Turn the text into a slice of runes first. Now the length is 5, and place 2 has the whole `è`.",
        code: `package main

import "fmt"

func main() {
	word := "crème"
	letters := []rune(word)
	fmt.Println(len(letters), string(letters[2]))
}`,
        focus: [7, 8],
        seconds: 10,
      },
      {
        text: "A string never changes, just like in JavaScript. This doesn't compile. Single quotes are for one rune, by the way, and double quotes for a string.",
        code: `package main

import "fmt"

func main() {
	word := "crème"
	word[0] = 'C'
	fmt.Println(word)
}`,
        focus: [7],
        seconds: 10,
        fails: true,
      },
      {
        text: "But you can change the slice, and make a new string out of that. This prints Crème.",
        code: `package main

import "fmt"

func main() {
	word := "crème"
	letters := []rune(word)
	letters[0] = 'C'
	fmt.Println(string(letters))
}`,
        focus: [7, 8, 9],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-first-letter",
    title: "The first letter",
    assignment:
      "If you have no photo, an app shows the first letter of your name. That works for Ada, but Émile sees `Ã`.\n\nFind out what goes wrong in `initial`, and fix it. Also return `?` for an empty name, because now that crashes.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(initial("Ada"))
	fmt.Println(initial("Émile"))
}

func initial(name string) string {
	return string(name[0])
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(initial("Ada"))
	fmt.Println(initial("Émile"))
}

func initial(name string) string {
	for _, letter := range name {
		return string(letter)
	}
	return "?"
}
`,
    checks: {
      tests: [
        {
          label: "Works for simple letters",
          code: `expectEqual(t, initial("Ada"), "A")
	expectEqual(t, initial("x"), "x")`,
        },
        {
          label: "Works for every other letter",
          code: `expectEqual(t, initial("Émile"), "É")
	expectEqual(t, initial("Øystein"), "Ø")
	expectEqual(t, initial("李小龙"), "李")`,
        },
        {
          label: "Returns a question mark for an empty name",
          code: `expectEqual(t, initial(""), "?")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "fit-on-a-button",
    title: "Fit on a button",
    assignment:
      'There\'s room for only a few characters on a button. Write `shorten`. If the text is too long, it cuts it off and puts `…` at the end.\n\n- The result has at most `max` characters, and the `…` is one of them. So `shorten("Download", 5)` is `Down…`.\n- A text that fits stays as it is, also if it fits exactly.\n- Count characters, not bytes: `één` is 3 long.\n\n`max` is at least 1.',
    starter: `package main

import "fmt"

func main() {
	fmt.Println(shorten("Download", 5))
	fmt.Println(shorten("Save", 5))
}

func shorten(text string, max int) string {
	panic("todo")
}
`,
    solution: `package main

import "fmt"

func main() {
	fmt.Println(shorten("Download", 5))
	fmt.Println(shorten("Save", 5))
}

func shorten(text string, max int) string {
	letters := []rune(text)
	if len(letters) <= max {
		return text
	}
	return string(letters[:max-1]) + "…"
}
`,
    checks: {
      tests: [
        {
          label: "Cuts off a long text",
          code: `expectEqual(t, shorten("Download", 5), "Down…")
	expectEqual(t, shorten("Download", 7), "Downlo…")`,
        },
        {
          label: "Keeps a text that fits",
          code: `expectEqual(t, shorten("Save", 5), "Save")
	expectEqual(t, shorten("Save", 4), "Save")
	expectEqual(t, shorten("", 3), "")`,
        },
        {
          label: "Counts characters, not bytes",
          code: `expectEqual(t, shorten("één", 3), "één")
	expectEqual(t, shorten("crème brûlée", 4), "crè…")
	expectEqual(t, shorten("日本語です", 3), "日本…")`,
        },
        {
          label: "Works if there's room for one character",
          code: `expectEqual(t, shorten("Save", 1), "…")
	expectEqual(t, shorten("é", 1), "é")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-strings-package",
    title: "The strings package",
    steps: [
      {
        text: 'In JavaScript you write `line.split(",")`. In Go, these are functions in the package `strings`. `%q` prints a text with quotes, so you can see the spaces.',
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	line := " tea, green tea ,milk"
	items := strings.Split(line, ",")
	fmt.Printf("%q\\n", items)
}`,
        focus: [10, 11],
        seconds: 11,
      },
      {
        text: "`TrimSpace` removes the spaces and new lines around a text. It can't change the text itself, so you have to use what it returns.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	line := " tea, green tea ,milk"
	items := strings.Split(line, ",")
	for i, item := range items {
		items[i] = strings.TrimSpace(item)
	}
	fmt.Printf("%q\\n", items)
}`,
        focus: [11, 12, 13],
        seconds: 10,
      },
      {
        text: "`Join` does the opposite of `Split`. This prints “tea + green tea + milk”.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	line := " tea, green tea ,milk"
	items := strings.Split(line, ",")
	for i, item := range items {
		items[i] = strings.TrimSpace(item)
	}
	fmt.Println(strings.Join(items, " + "))
}`,
        focus: [14],
        seconds: 7,
      },
      {
        text: "For words, `Fields` is easier. It splits at spaces, tabs and new lines, and it doesn't matter how many there are.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	line := "  tea   cake milk "
	items := strings.Fields(line)
	fmt.Println(strings.Join(items, " + "))
}`,
        focus: [9, 10],
        seconds: 9,
      },
      {
        text: "`Cut` splits a text in two at the first place where it finds something. The last result tells you if it was there.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	line := "tea=3"
	name, amount, ok := strings.Cut(line, "=")
	fmt.Println(name, amount, ok)
}`,
        focus: [9, 10],
        seconds: 9,
      },
      {
        text: "One trap: `Trim` removes all the characters you name, in any order. So this also eats the first `w` of wow, and you get `ow.nl`.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	line := "www.wow.nl"
	fmt.Println(strings.Trim(line, "www."))
}`,
        focus: [9, 10],
        seconds: 10,
      },
      {
        text: "`TrimPrefix` removes exactly that text, once. Other useful ones are `Contains`, `HasPrefix`, `ReplaceAll`, `ToLower` and `Repeat`. They do what their name says.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	line := "www.wow.nl"
	fmt.Println(strings.TrimPrefix(line, "www."))
}`,
        focus: [10],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-title-in-a-link",
    title: "A title in a link",
    assignment:
      "A blog makes a link out of the title of an article. Write `slug`, which turns `Don't panic: 10 tips!` into `dont-panic-10-tips`.\n\n- All letters become small.\n- An apostrophe (`'`) just disappears.\n- Everything else that isn't a letter or a digit separates words, like a space does. That goes for a `-` in the title too.\n- There is exactly one `-` between two words, and none at the start or the end.\n- Letters like `é` stay. If there are no letters or digits at all, you return an empty text.\n\n`unicode.IsLetter(r)` and `unicode.IsDigit(r)` tell you what a rune is. They're in the package `unicode`. Remember to import the packages you use.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(slug("Don't panic: 10 tips!"))
	fmt.Println(slug("  Crème   brûlée - for two "))
}

func slug(title string) string {
	panic("todo")
}
`,
    solution: `package main

import (
	"fmt"
	"strings"
	"unicode"
)

func main() {
	fmt.Println(slug("Don't panic: 10 tips!"))
	fmt.Println(slug("  Crème   brûlée - for two "))
}

func slug(title string) string {
	text := ""
	for _, letter := range strings.ToLower(title) {
		if unicode.IsLetter(letter) || unicode.IsDigit(letter) {
			text += string(letter)
		} else if letter != '\\'' {
			text += " "
		}
	}
	return strings.Join(strings.Fields(text), "-")
}
`,
    checks: {
      tests: [
        {
          label: "Puts a dash between words",
          code: `expectEqual(t, slug("Hello World"), "hello-world")
	expectEqual(t, slug("tea"), "tea")`,
        },
        {
          label: "Removes an apostrophe",
          code: `expectEqual(t, slug("Don't panic"), "dont-panic")`,
        },
        {
          label: "Uses one dash, however much is in between",
          code: `expectEqual(t, slug("Rock & Roll:  10 songs"), "rock-roll-10-songs")
	expectEqual(t, slug("jack-in-the-box"), "jack-in-the-box")
	expectEqual(t, slug("tea,cake"), "tea-cake")`,
        },
        {
          label: "Has no dash at the start or the end",
          code: `expectEqual(t, slug("  (Really?) No! "), "really-no")
	expectEqual(t, slug("?!"), "")
	expectEqual(t, slug(""), "")`,
        },
        {
          label: "Keeps letters like é",
          code: `expectEqual(t, slug("Crème BRÛLÉE"), "crème-brûlée")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "building-a-text",
    title: "Building a text",
    steps: [
      {
        text: "This works, but because a string can't change, every `+=` makes a new one and copies everything. With 100,000 lines, that gets very slow.",
        code: `package main

import "fmt"

func main() {
	text := ""
	for _, name := range []string{"Ada", "Linus"} {
		text += name + "\\n"
	}
	fmt.Print(text)
}`,
        focus: [6, 8],
        seconds: 10,
      },
      {
        text: "A `strings.Builder` collects the pieces, and has room to grow, like a slice. You don't have to set it up. At the end, `String` gives you the text.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	var b strings.Builder
	for _, name := range []string{"Ada", "Linus"} {
		b.WriteString(name + "\\n")
	}
	fmt.Print(b.String())
}`,
        focus: [9, 11, 13],
        seconds: 11,
      },
      {
        text: "`Fprintf` works like `Printf`, but you say first where the text has to go. The builder changes, so you pass its address.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	var b strings.Builder
	for i, name := range []string{"Ada", "Linus"} {
		fmt.Fprintf(&b, "%d. %s\\n", i+1, name)
	}
	fmt.Print(b.String())
}`,
        focus: [11],
        seconds: 10,
      },
      {
        text: "`%-8s` makes a text 8 characters wide, with the spaces behind it. So the bars line up. `%8s` puts the spaces in front.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	var b strings.Builder
	for i, name := range []string{"Ada", "Linus"} {
		fmt.Fprintf(&b, "%-8s| %d\\n", name, i+1)
	}
	fmt.Print(b.String())
}`,
        focus: [11],
        seconds: 9,
      },
      {
        text: "If you only know the width while the program runs, write a `*`. The number then comes from the values, just before the text itself.",
        code: `package main

import (
	"fmt"
	"strings"
)

func main() {
	width := 6
	var b strings.Builder
	for i, name := range []string{"Ada", "Linus"} {
		fmt.Fprintf(&b, "%-*s| %d\\n", width, name, i+1)
	}
	fmt.Print(b.String())
}`,
        focus: [9, 12],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "count-the-votes",
    title: "Count the votes",
    assignment:
      'The class chose a name for the hamster. Write `chart`, which shows the votes like this:\n\n```\nFluffy ### 3\nZoë    # 1\nBob     0\n```\n\n- The names take as much room as the longest one, in characters. Then a space, a `#` for every vote, another space, and the number.\n- Without votes there\'s nothing between those two spaces.\n- Every line ends with `\\n`, also the last one. Without names, you return an empty text.\n\n`strings.Repeat("#", 3)` is `###`.',
    starter: `package main

import "fmt"

type Vote struct {
	Name  string
	Count int
}

func main() {
	fmt.Print(chart([]Vote{{"Fluffy", 3}, {"Zoë", 1}, {"Bob", 0}}))
}

func chart(votes []Vote) string {
	panic("todo")
}
`,
    solution: `package main

import (
	"fmt"
	"strings"
)

type Vote struct {
	Name  string
	Count int
}

func main() {
	fmt.Print(chart([]Vote{{"Fluffy", 3}, {"Zoë", 1}, {"Bob", 0}}))
}

func chart(votes []Vote) string {
	width := 0
	for _, vote := range votes {
		width = max(width, len([]rune(vote.Name)))
	}
	var b strings.Builder
	for _, vote := range votes {
		bar := strings.Repeat("#", vote.Count)
		fmt.Fprintf(&b, "%-*s %s %d\\n", width, vote.Name, bar, vote.Count)
	}
	return b.String()
}
`,
    checks: {
      tests: [
        {
          label: "Lines up the bars",
          code: `got := chart([]Vote{{"Fluffy", 3}, {"Rex", 1}, {"Bob", 12}})
	expectEqual(t, got, "Fluffy ### 3\\nRex    # 1\\nBob    ############ 12\\n")`,
        },
        {
          label: "Shows names without votes",
          code: `expectEqual(t, chart([]Vote{{"Bob", 0}, {"Fluffy", 1}}), "Bob     0\\nFluffy # 1\\n")`,
        },
        {
          label: "Measures names in characters",
          code: `expectEqual(t, chart([]Vote{{"Zoë", 2}, {"Bob", 1}}), "Zoë ## 2\\nBob # 1\\n")`,
        },
        {
          label: "Works without names",
          code: `expectEqual(t, chart(nil), "")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "text-and-numbers",
    title: "Text and numbers",
    steps: [
      {
        text: "To turn a number into text, `string` looks right, but it isn't. It makes the character with that number in Unicode. This prints A.",
        code: `package main

import "fmt"

func main() {
	number := 65
	text := string(rune(number))
	fmt.Println(text)
}`,
        focus: [6, 7],
        seconds: 9,
      },
      {
        text: "The package `strconv` is for this, short for string conversion. `Itoa` makes a text out of a whole number. Now you get “65”.",
        code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	number := 65
	text := strconv.Itoa(number)
	fmt.Println(text)
}`,
        focus: [10],
        seconds: 9,
      },
      {
        text: "`Atoi` does the opposite. That can go wrong, so it also returns an error.",
        code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	number, err := strconv.Atoi("65")
	if err != nil {
		fmt.Println("Problem:", err)
		return
	}
	fmt.Println(number + 1)
}`,
        focus: [9, 10],
        seconds: 7,
      },
      {
        text: "It's strict. `parseInt(\"65px\")` in JavaScript gives you 65, but `Atoi` gives an error. It doesn't accept spaces either, so use `TrimSpace` first.",
        code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	number, err := strconv.Atoi("65px")
	if err != nil {
		fmt.Println("Problem:", err)
		return
	}
	fmt.Println(number + 1)
}`,
        focus: [9, 11],
        seconds: 10,
      },
      {
        text: "For other types there are `ParseFloat`, `ParseBool` and `ParseInt`. The 64 is the number of bits, so here you get a `float64`.",
        code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	number, err := strconv.ParseFloat("6.5", 64)
	if err != nil {
		fmt.Println("Problem:", err)
		return
	}
	fmt.Println(number + 1)
}`,
        focus: [9, 14],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "how-long-is-the-video",
    title: "How long is the video",
    assignment:
      "A video site shows how long a video is as `3:05` or `1:02:30`. Write `seconds`, which turns that into a number of seconds. Those are 185 and 3750.\n\n- There are two or three parts: minutes and seconds, with or without hours.\n- The first part can be any number, so `90:00` is fine. The others go from 0 to 59.\n- Nothing is negative, and every part has to be a number. `3:5` counts as `3:05`.\n\nIf something isn't right, return 0 and the error `can't read \"3:75\"`, with the text you got between quotes. `%q` does that for you.",
    starter: `package main

import "fmt"

func main() {
	fmt.Println(seconds("3:05"))
	fmt.Println(seconds("1:02:30"))
	fmt.Println(seconds("3:75"))
}

func seconds(text string) (int, error) {
	panic("todo")
}
`,
    solution: `package main

import (
	"fmt"
	"strconv"
	"strings"
)

func main() {
	fmt.Println(seconds("3:05"))
	fmt.Println(seconds("1:02:30"))
	fmt.Println(seconds("3:75"))
}

func seconds(text string) (int, error) {
	problem := fmt.Errorf("can't read %q", text)
	parts := strings.Split(text, ":")
	if len(parts) != 2 && len(parts) != 3 {
		return 0, problem
	}
	total := 0
	for i, part := range parts {
		number, err := strconv.Atoi(part)
		if err != nil || number < 0 {
			return 0, problem
		}
		if i > 0 && number > 59 {
			return 0, problem
		}
		total = total*60 + number
	}
	return total, nil
}
`,
    checks: {
      tests: [
        {
          label: "Reads minutes and seconds",
          code: `for text, want := range map[string]int{"3:05": 185, "3:5": 185, "0:00": 0, "90:00": 5400, "0:59": 59} {
		got, err := seconds(text)
		expect(t, err == nil, "There's an error for "+text)
		expect(t, got == want, fmt.Sprintf("%s gave %d, expected %d", text, got, want))
	}`,
        },
        {
          label: "Reads hours too",
          code: `for text, want := range map[string]int{"1:02:30": 3750, "100:00:01": 360001} {
		got, err := seconds(text)
		expect(t, err == nil, "There's an error for "+text)
		expect(t, got == want, fmt.Sprintf("%s gave %d, expected %d", text, got, want))
	}`,
        },
        {
          label: "Refuses parts that are too big or negative",
          code: `for _, text := range []string{"3:75", "3:60", "1:60:00", "1:00:60", "-3:05", "3:-5"} {
		got, err := seconds(text)
		expect(t, err != nil, "There's no error for "+text)
		expectEqual(t, got, 0)
	}`,
        },
        {
          label: "Refuses everything else",
          code: `for _, text := range []string{"", "5", "a:10", "3:", ":30", "3: 5", "1:2:3:4"} {
		got, err := seconds(text)
		expect(t, err != nil, fmt.Sprintf("There's no error for %q", text))
		expectEqual(t, got, 0)
		expectEqual(t, err.Error(), fmt.Sprintf("can't read %q", text))
	}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "sorting",
    title: "Sorting",
    steps: [
      {
        text: "`slices.Sort` puts a slice in order, from low to high. It changes the slice itself. JavaScript sorts numbers as if they are text, but Go doesn't.",
        code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	list := []int{30, 4, 200}
	slices.Sort(list)
	fmt.Println(list)
}`,
        focus: [10, 11],
        seconds: 10,
      },
      {
        text: "Texts are compared by their bytes, and every capital goes before every small letter. So `bob` is last here, after `Linus`.",
        code: `package main

import (
	"fmt"
	"slices"
)

func main() {
	list := []string{"Linus", "bob", "Ada"}
	slices.Sort(list)
	fmt.Println(list)
}`,
        focus: [9, 10, 11],
        seconds: 9,
      },
      {
        text: "For any other order, you pass a function to `SortFunc`. It gets two values, and returns a negative number if `a` goes first, as in JavaScript. `cmp.Compare` does that for you.",
        code: `package main

import (
	"cmp"
	"fmt"
	"slices"
)

func main() {
	list := []string{"Linus", "bob", "Ada"}
	slices.SortFunc(list, func(a, b string) int {
		return cmp.Compare(len(a), len(b))
	})
	fmt.Println(list)
}`,
        focus: [11, 12, 13],
        seconds: 12,
      },
      {
        text: "To go from high to low, swap `a` and `b`. Now the longest name is first.",
        code: `package main

import (
	"cmp"
	"fmt"
	"slices"
)

func main() {
	list := []string{"Linus", "bob", "Ada"}
	slices.SortFunc(list, func(a, b string) int {
		return cmp.Compare(len(b), len(a))
	})
	fmt.Println(list)
}`,
        focus: [12],
        seconds: 7,
      },
      {
        text: "`bob` and `Ada` are equally long. `cmp.Or` returns the first of its values that isn't 0. So the second comparison only counts if the first says they're equal.",
        code: `package main

import (
	"cmp"
	"fmt"
	"slices"
)

func main() {
	list := []string{"Linus", "bob", "Ada"}
	slices.SortFunc(list, func(a, b string) int {
		return cmp.Or(
			cmp.Compare(len(b), len(a)),
			cmp.Compare(a, b),
		)
	})
	fmt.Println(list)
}`,
        focus: [12, 13, 14],
        seconds: 12,
      },
      {
        text: "If two values are equal, `SortFunc` may put them in any order. `SortStableFunc` keeps them as they were: `bob` was before `Ada`, and stays there.",
        code: `package main

import (
	"cmp"
	"fmt"
	"slices"
)

func main() {
	list := []string{"Linus", "bob", "Ada"}
	slices.SortStableFunc(list, func(a, b string) int {
		return cmp.Compare(len(b), len(a))
	})
	fmt.Println(list)
}`,
        focus: [11, 12],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-medal-table",
    title: "The medal table",
    assignment:
      "Write `ranking`, which makes the medal table of the Olympic Games. It returns one text per country, like `1. Norway`.\n\n- The country with the most gold goes first. If that's equal, silver decides, and then bronze.\n- If all three are equal, the countries get the **same number**, and are in alphabetical order. The next one gets the number of its place in the list. So after two countries with a 1 comes a 3.\n- The list you get must stay in the same order.\n\nFor Italy with 1 gold, Japan with 2 gold, and Chile with 1 gold, that's `1. Japan`, `2. Chile` and `2. Italy`.",
    starter: `package main

import "fmt"

type Country struct {
	Name                 string
	Gold, Silver, Bronze int
}

func main() {
	countries := []Country{
		{"Italy", 1, 0, 0}, {"Japan", 2, 0, 0},
		{"Chile", 1, 0, 0}, {"Kenya", 0, 9, 9},
	}
	for _, line := range ranking(countries) {
		fmt.Println(line)
	}
}

func ranking(countries []Country) []string {
	panic("todo")
}
`,
    solution: `package main

import (
	"cmp"
	"fmt"
	"slices"
)

type Country struct {
	Name                 string
	Gold, Silver, Bronze int
}

func main() {
	countries := []Country{
		{"Italy", 1, 0, 0}, {"Japan", 2, 0, 0},
		{"Chile", 1, 0, 0}, {"Kenya", 0, 9, 9},
	}
	for _, line := range ranking(countries) {
		fmt.Println(line)
	}
}

func ranking(countries []Country) []string {
	sorted := slices.Clone(countries)
	slices.SortFunc(sorted, func(a, b Country) int {
		return cmp.Or(compareMedals(a, b), cmp.Compare(a.Name, b.Name))
	})
	var lines []string
	place := 1
	for i, country := range sorted {
		if i > 0 && compareMedals(sorted[i-1], country) != 0 {
			place = i + 1
		}
		lines = append(lines, fmt.Sprintf("%d. %s", place, country.Name))
	}
	return lines
}

func compareMedals(a, b Country) int {
	return cmp.Or(
		cmp.Compare(b.Gold, a.Gold),
		cmp.Compare(b.Silver, a.Silver),
		cmp.Compare(b.Bronze, a.Bronze),
	)
}
`,
    checks: {
      tests: [
        {
          label: "Sorts by gold, then silver, then bronze",
          code: `got := ranking([]Country{{"Italy", 1, 2, 3}, {"Kenya", 0, 9, 9}, {"Japan", 2, 0, 0}, {"Chile", 1, 2, 4}, {"Norway", 1, 3, 0}})
	expectEqual(t, got, []string{"1. Japan", "2. Norway", "3. Chile", "4. Italy", "5. Kenya"})`,
        },
        {
          label: "Gives equal countries the same number",
          code: `got := ranking([]Country{{"Japan", 1, 0, 0}, {"Italy", 2, 1, 0}, {"Chile", 2, 1, 0}})
	expectEqual(t, got, []string{"1. Chile", "1. Italy", "3. Japan"})
	got = ranking([]Country{{"D", 0, 0, 1}, {"C", 0, 0, 1}, {"B", 0, 0, 1}, {"A", 0, 0, 0}, {"E", 5, 0, 0}})
	expectEqual(t, got, []string{"1. E", "2. B", "2. C", "2. D", "5. A"})`,
        },
        {
          label: "Leaves the original list as it is",
          code: `countries := []Country{{"Italy", 1, 0, 0}, {"Japan", 2, 0, 0}}
	ranking(countries)
	expectEqual(t, countries, []Country{{"Italy", 1, 0, 0}, {"Japan", 2, 0, 0}})`,
        },
        {
          label: "Works without countries",
          code: `expectEqual(t, len(ranking(nil)), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "readers-and-writers",
    title: "Readers and writers",
    steps: [
      {
        text: "A `bufio.Scanner` reads line by line. Every `Scan` goes to the next line, and says if there is one. `Text` gives you that line, without the `\\n`.",
        code: `package main

import (
	"bufio"
	"fmt"
	"strings"
)

func main() {
	in := strings.NewReader("tea\\ngreen tea\\n")
	scanner := bufio.NewScanner(in)
	for scanner.Scan() {
		fmt.Println("-", scanner.Text())
	}
}`,
        focus: [11, 12, 13],
        seconds: 11,
      },
      {
        text: "It never has everything in memory, only one line at a time. So it also works for a file that's larger than your memory.",
        code: `package main

import (
	"bufio"
	"fmt"
	"strings"
)

func main() {
	in := strings.NewReader("tea\\ngreen tea\\n")
	scanner := bufio.NewScanner(in)
	for scanner.Scan() {
		fmt.Println("-", scanner.Text())
	}
}`,
        focus: [12, 13],
        seconds: 9,
      },
      {
        text: "It reads from an `io.Reader`: an interface with one method, `Read`. A file is one, and so is a request to your server. `strings.NewReader` makes one from a text, which is ideal for tests.",
        code: `package main

import (
	"bufio"
	"fmt"
	"io"
	"strings"
)

func list(in io.Reader) {
	scanner := bufio.NewScanner(in)
	for scanner.Scan() {
		fmt.Println("-", scanner.Text())
	}
}

func main() {
	list(strings.NewReader("tea\\ngreen tea\\n"))
}`,
        focus: [10, 11, 18],
        seconds: 12,
      },
      {
        text: "With `Split` you choose what a piece is. `ScanWords` gives you word by word, so now there are three.",
        code: `package main

import (
	"bufio"
	"fmt"
	"io"
	"strings"
)

func list(in io.Reader) {
	scanner := bufio.NewScanner(in)
	scanner.Split(bufio.ScanWords)
	for scanner.Scan() {
		fmt.Println("-", scanner.Text())
	}
}

func main() {
	list(strings.NewReader("tea\\ngreen tea\\n"))
}`,
        focus: [12],
        seconds: 9,
      },
      {
        text: "`Scan` also stops if reading fails, for example because the connection is gone. So ask `Err` after the loop. At a normal end, it's `nil`.",
        code: `package main

import (
	"bufio"
	"fmt"
	"io"
	"strings"
)

func list(in io.Reader) error {
	scanner := bufio.NewScanner(in)
	for scanner.Scan() {
		fmt.Println("-", scanner.Text())
	}
	return scanner.Err()
}

func main() {
	fmt.Println(list(strings.NewReader("tea\\ngreen tea\\n")))
}`,
        focus: [10, 15],
        seconds: 10,
      },
      {
        text: "`io.Writer` is the other side, with only `Write`. Your screen is one: `os.Stdout`. `Fprintln` writes to whatever you give it.",
        code: `package main

import (
	"fmt"
	"io"
	"os"
)

func list(out io.Writer) {
	fmt.Fprintln(out, "- tea")
	fmt.Fprintln(out, "- green tea")
}

func main() {
	list(os.Stdout)
}`,
        focus: [9, 10, 15],
        seconds: 9,
      },
      {
        text: "A `*strings.Builder` is one too. So the same function can print, fill a file, or give you a text to check. This prints 18, the number of bytes.",
        code: `package main

import (
	"fmt"
	"io"
	"strings"
)

func list(out io.Writer) {
	fmt.Fprintln(out, "- tea")
	fmt.Fprintln(out, "- green tea")
}

func main() {
	var b strings.Builder
	list(&b)
	fmt.Println(len(b.String()))
}`,
        focus: [15, 16, 17],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "favorite-words",
    title: "Favorite words",
    assignment:
      "Every writer has words they use too often. Write `favorites`. It reads a text from `in`, and writes the most used words to `out`, with how often they were used:\n\n```\nthe 3\ncat 2\n```\n\n- `count` is how many words you show at most. There can be fewer.\n- The most used word goes first. If two are used equally often, they're in alphabetical order.\n- `The` and `the` are the same word. Show it with small letters.\n- Remove `.`, `,`, `!` and `?` at the start and the end of a word. If nothing is left, it isn't a word.\n- If reading fails, return that error, and write nothing. Otherwise, return `nil`.",
    starter: `package main

import (
	"fmt"
	"io"
	"os"
	"strings"
)

func main() {
	in := strings.NewReader("The cat and the dog. The cat!")
	err := favorites(in, os.Stdout, 2)
	fmt.Println(err)
}

func favorites(in io.Reader, out io.Writer, count int) error {
	panic("todo")
}
`,
    solution: `package main

import (
	"bufio"
	"cmp"
	"fmt"
	"io"
	"maps"
	"os"
	"slices"
	"strings"
)

func main() {
	in := strings.NewReader("The cat and the dog. The cat!")
	err := favorites(in, os.Stdout, 2)
	fmt.Println(err)
}

func favorites(in io.Reader, out io.Writer, count int) error {
	used := map[string]int{}
	scanner := bufio.NewScanner(in)
	scanner.Split(bufio.ScanWords)
	for scanner.Scan() {
		word := strings.ToLower(strings.Trim(scanner.Text(), ".,!?"))
		if word != "" {
			used[word]++
		}
	}
	if err := scanner.Err(); err != nil {
		return err
	}

	words := slices.Sorted(maps.Keys(used))
	slices.SortStableFunc(words, func(a, b string) int {
		return cmp.Compare(used[b], used[a])
	})
	for _, word := range words[:min(count, len(words))] {
		fmt.Fprintln(out, word, used[word])
	}
	return nil
}
`,
    checks: {
      tests: [
        {
          label: "Writes the most used words",
          code: `var out strings.Builder
	err := favorites(strings.NewReader("the cat and the dog\\nand the bird"), &out, 2)
	expect(t, err == nil, "There's an error, but nothing went wrong")
	expectEqual(t, out.String(), "the 3\\nand 2\\n")`,
        },
        {
          label: "Uses the alphabet if words are equal",
          code: `var out strings.Builder
	favorites(strings.NewReader("pear fig apple pear kiwi fig"), &out, 4)
	expectEqual(t, out.String(), "fig 2\\npear 2\\napple 1\\nkiwi 1\\n")`,
        },
        {
          label: "Ignores capitals and punctuation",
          code: `var out strings.Builder
	favorites(strings.NewReader("Stop! stop, STOP... ?! Don't stop. don't"), &out, 5)
	expectEqual(t, out.String(), "stop 4\\ndon't 2\\n")`,
        },
        {
          label: "Works with fewer words than you ask for",
          code: `var out strings.Builder
	favorites(strings.NewReader("tea"), &out, 10)
	expectEqual(t, out.String(), "tea 1\\n")
	out.Reset()
	err := favorites(strings.NewReader(""), &out, 10)
	expect(t, err == nil, "There's an error for an empty text")
	expectEqual(t, out.String(), "")`,
        },
        {
          label: "Returns the error if reading fails",
          code: `gone := errors.New("connection is gone")
	broken, end := io.Pipe()
	end.CloseWithError(gone)
	var out strings.Builder
	err := favorites(io.MultiReader(strings.NewReader("tea tea "), broken), &out, 5)
	expect(t, errors.Is(err, gone), "The error of the reader is lost")
	expectEqual(t, out.String(), "")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "json",
    title: "JSON",
    steps: [
      {
        text: "`json.Marshal` turns a value into JSON. You get bytes, so make a string of them to print it. Leave out the error only in an example like this.",
        code: `package main

import (
	"encoding/json"
	"fmt"
)

type Tea struct {
	Name    string
	Minutes int
}

func main() {
	data, _ := json.Marshal(Tea{"Mint", 5})
	fmt.Println(string(data))
}`,
        focus: [14, 15],
        seconds: 10,
      },
      {
        text: "Most JSON uses small letters. The text behind a field is a tag, and it says which name to use in JSON. You write it between backticks.",
        code: `package main

import (
	"encoding/json"
	"fmt"
)

type Tea struct {
	Name    string \`json:"name"\`
	Minutes int    \`json:"minutes"\`
}

func main() {
	data, _ := json.Marshal(Tea{"Mint", 5})
	fmt.Println(string(data))
}`,
        focus: [9, 10],
        seconds: 10,
      },
      {
        text: "Why not just write the fields with a small letter? Because other packages can't see those, and `json` is another package. `minutes` is silently missing now.",
        code: `package main

import (
	"encoding/json"
	"fmt"
)

type Tea struct {
	Name    string \`json:"name"\`
	minutes int
}

func main() {
	data, _ := json.Marshal(Tea{"Mint", 5})
	fmt.Println(string(data))
}`,
        focus: [10, 15],
        seconds: 11,
      },
      {
        text: "`Unmarshal` goes the other way. It has to fill your variable, so you pass its address.",
        code: `package main

import (
	"encoding/json"
	"fmt"
)

type Tea struct {
	Name    string \`json:"name"\`
	Minutes int    \`json:"minutes"\`
}

func main() {
	data := []byte(\`{"name": "Mint", "minutes": 5}\`)
	var tea Tea
	err := json.Unmarshal(data, &tea)
	fmt.Println(tea.Name, tea.Minutes, err)
}`,
        focus: [14, 15, 16],
        seconds: 9,
      },
      {
        text: "Fields that Go doesn't know are skipped, and fields that are missing keep their zero value. So here you can't see if someone really wrote 0 minutes.",
        code: `package main

import (
	"encoding/json"
	"fmt"
)

type Tea struct {
	Name    string \`json:"name"\`
	Minutes int    \`json:"minutes"\`
}

func main() {
	data := []byte(\`{"name": "Mint", "color": "green"}\`)
	var tea Tea
	err := json.Unmarshal(data, &tea)
	fmt.Println(tea.Name, tea.Minutes, err)
}`,
        focus: [14, 17],
        seconds: 10,
      },
      {
        text: "If you need to know that, use a pointer. It stays `nil` if the field is missing, or if it's `null`. This prints true.",
        code: `package main

import (
	"encoding/json"
	"fmt"
)

type Tea struct {
	Name    string \`json:"name"\`
	Minutes *int   \`json:"minutes"\`
}

func main() {
	data := []byte(\`{"name": "Mint", "color": "green"}\`)
	var tea Tea
	err := json.Unmarshal(data, &tea)
	fmt.Println(tea.Name, tea.Minutes == nil, err)
}`,
        focus: [10, 17],
        seconds: 9,
      },
      {
        text: "In TypeScript, a type says nothing about what's really in the JSON. In Go it does: a text where you expect a number gives you an error.",
        code: `package main

import (
	"encoding/json"
	"fmt"
)

type Tea struct {
	Name    string \`json:"name"\`
	Minutes int    \`json:"minutes"\`
}

func main() {
	data := []byte(\`{"name": "Mint", "minutes": "five"}\`)
	var tea Tea
	err := json.Unmarshal(data, &tea)
	fmt.Println(err)
}`,
        focus: [10, 14, 17],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-recipe-from-a-website",
    title: "A recipe from a website",
    assignment:
      'A website sends you a recipe as JSON:\n\n```json\n{\n  "title": "Pancakes",\n  "steps": 4,\n  "ingredients": [\n    {"name": "flour", "amount": {"value": 250, "unit": "g"}},\n    {"name": "salt"},\n    {"name": "milk", "amount": {"value": 0.5, "unit": "l"}},\n    {"name": "sugar", "needed": false}\n  ]\n}\n```\n\nWrite `shoppingList`. It returns what to buy, in the same order: `250 g flour`, `salt` and `0.5 l milk`.\n\n- `amount` can be missing or `null`. Then you only show the name. But an amount of 0 is a real one: `0 g butter`.\n- `needed` can be missing too, and then you do need it. Skip an ingredient only if it\'s `false`.\n- If the JSON is broken, or has the wrong types, return `nil` and an error that starts with `read recipe: `. Wrap the error from the `json` package.\n\nYou make the structs yourself. A struct can be a field in another one, and so can a slice of structs or a pointer to one. `%v` shows a `float64` without extra zeros.',
    starter: `package main

import "fmt"

func main() {
	data := \`{"title": "Toast", "ingredients": [
		{"name": "bread", "amount": {"value": 2, "unit": "slices"}},
		{"name": "butter"}, {"name": "jam", "needed": false}
	]}\`
	fmt.Println(shoppingList([]byte(data)))
}

func shoppingList(data []byte) ([]string, error) {
	panic("todo")
}
`,
    solution: `package main

import (
	"encoding/json"
	"fmt"
)

type Recipe struct {
	Ingredients []Ingredient \`json:"ingredients"\`
}

type Ingredient struct {
	Name   string  \`json:"name"\`
	Amount *Amount \`json:"amount"\`
	Needed *bool   \`json:"needed"\`
}

type Amount struct {
	Value float64 \`json:"value"\`
	Unit  string  \`json:"unit"\`
}

func main() {
	data := \`{"title": "Toast", "ingredients": [
		{"name": "bread", "amount": {"value": 2, "unit": "slices"}},
		{"name": "butter"}, {"name": "jam", "needed": false}
	]}\`
	fmt.Println(shoppingList([]byte(data)))
}

func shoppingList(data []byte) ([]string, error) {
	var recipe Recipe
	if err := json.Unmarshal(data, &recipe); err != nil {
		return nil, fmt.Errorf("read recipe: %w", err)
	}
	var list []string
	for _, item := range recipe.Ingredients {
		if item.Needed != nil && !*item.Needed {
			continue
		}
		text := item.Name
		if item.Amount != nil {
			text = fmt.Sprintf("%v %s %s", item.Amount.Value, item.Amount.Unit, item.Name)
		}
		list = append(list, text)
	}
	return list, nil
}
`,
    checks: {
      tests: [
        {
          label: "Lists the amounts, in order",
          code: `got, err := shoppingList([]byte(\`{"title": "Pancakes", "steps": 4, "ingredients": [
		{"name": "flour", "amount": {"value": 250, "unit": "g"}},
		{"name": "milk", "amount": {"value": 0.5, "unit": "l"}}]}\`))
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, got, []string{"250 g flour", "0.5 l milk"})`,
        },
        {
          label: "Knows a missing amount from 0",
          code: `got, err := shoppingList([]byte(\`{"ingredients": [
		{"name": "salt"}, {"name": "pepper", "amount": null},
		{"name": "butter", "amount": {"value": 0, "unit": "g"}}]}\`))
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, got, []string{"salt", "pepper", "0 g butter"})`,
        },
        {
          label: "Skips only what you don't need",
          code: `got, err := shoppingList([]byte(\`{"ingredients": [
		{"name": "sugar", "needed": false}, {"name": "eggs", "needed": true}, {"name": "salt"}]}\`))
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, got, []string{"eggs", "salt"})`,
        },
        {
          label: "Works without ingredients",
          code: `got, err := shoppingList([]byte(\`{"title": "Water"}\`))
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, len(got), 0)`,
        },
        {
          label: "Wraps the error if the JSON is wrong",
          code: `got, err := shoppingList([]byte(\`{"ingredients": [\`))
	expect(t, err != nil, "There's no error for broken JSON")
	expect(t, strings.HasPrefix(err.Error(), "read recipe: "), "The error is: "+err.Error())
	expect(t, errors.Unwrap(err) != nil, "The error from the json package isn't wrapped")
	expect(t, got == nil, "There's a list next to the error")
	got, err = shoppingList([]byte(\`{"ingredients": [{"name": "salt"}, {"name": 5}]}\`))
	expect(t, err != nil, "There's no error for a name that is a number")
	expect(t, got == nil, "There's a list next to the error")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "lengths-of-time",
    title: "Lengths of time",
    steps: [
      {
        text: "In JavaScript, is `90` a number of seconds or milliseconds? In Go you can't mix that up. A length of time has its own type, `time.Duration`, and prints as `1m30s`.",
        code: `package main

import (
	"fmt"
	"time"
)

func main() {
	wait := 90 * time.Second
	fmt.Println(wait)
}`,
        focus: [9, 10],
        seconds: 12,
      },
      {
        text: "Inside, it's a whole number of nanoseconds. So you can add, subtract and compare durations like numbers. This prints `2m0s true`.",
        code: `package main

import (
	"fmt"
	"time"
)

func main() {
	wait := 90*time.Second + 30*time.Second
	fmt.Println(wait, wait > time.Minute)
}`,
        focus: [9, 10],
        seconds: 10,
      },
      {
        text: "With an `int` variable it doesn't compile, because that's another type. The 90 before was fine, because a number you write in your code fits any number type.",
        code: `package main

import (
	"fmt"
	"time"
)

func main() {
	rounds := 3
	wait := rounds * time.Minute
	fmt.Println(wait)
}`,
        focus: [9, 10],
        seconds: 11,
        fails: true,
      },
      {
        text: "So turn it into a `time.Duration` first. That makes it 3 nanoseconds, but you multiply that with a minute, so you do get 3 minutes.",
        code: `package main

import (
	"fmt"
	"time"
)

func main() {
	rounds := 3
	wait := time.Duration(rounds) * time.Minute
	fmt.Println(wait)
}`,
        focus: [10, 11],
        seconds: 10,
      },
      {
        text: "`ParseDuration` reads the same kind of text. The unit is required, so `75` alone gives an error.",
        code: `package main

import (
	"fmt"
	"time"
)

func main() {
	wait, err := time.ParseDuration("1h15m")
	fmt.Println(wait, err)
	_, err = time.ParseDuration("75")
	fmt.Println(err)
}`,
        focus: [9, 11],
        seconds: 9,
      },
      {
        text: "`Minutes`, `Seconds` and `Hours` give you a `float64` in that unit. This prints 75. `Round` rounds to a multiple of something, so to the hour it's `1h0m0s`.",
        code: `package main

import (
	"fmt"
	"time"
)

func main() {
	wait, err := time.ParseDuration("1h15m")
	fmt.Println(wait, err)
	fmt.Println(wait.Minutes())
	fmt.Println(wait.Round(time.Hour))
}`,
        focus: [11, 12],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "plan-the-workout",
    title: "Plan the workout",
    assignment:
      "You write down a workout as `5m, 4x30s, 1m30s`: five minutes of warming up, four times 30 seconds, and a minute and a half of rest. Write `workout`, which returns how long that takes in total. Here it's `8m30s`.\n\n- There's a comma between the parts, and there can be spaces around them.\n- A part is a length of time that `time.ParseDuration` can read, with or without `4x` in front. That number is at least 1.\n- A length of time can't be negative.\n\nIf a part isn't right, return 0 and an error with its place and the part itself, without the spaces around it: `part 2: can't read \"4x\"`. An empty part isn't right either, so an empty text gives `part 1: can't read \"\"`.",
    starter: `package main

import (
	"fmt"
	"time"
)

func main() {
	fmt.Println(workout("5m, 4x30s, 1m30s"))
	fmt.Println(workout("5m, 4x"))
}

func workout(plan string) (time.Duration, error) {
	panic("todo")
}
`,
    solution: `package main

import (
	"fmt"
	"strconv"
	"strings"
	"time"
)

func main() {
	fmt.Println(workout("5m, 4x30s, 1m30s"))
	fmt.Println(workout("5m, 4x"))
}

func workout(plan string) (time.Duration, error) {
	var total time.Duration
	for i, part := range strings.Split(plan, ",") {
		part = strings.TrimSpace(part)
		length, ok := partLength(part)
		if !ok {
			return 0, fmt.Errorf("part %d: can't read %q", i+1, part)
		}
		total += length
	}
	return total, nil
}

func partLength(part string) (time.Duration, bool) {
	times := 1
	text := part
	if before, after, ok := strings.Cut(part, "x"); ok {
		number, err := strconv.Atoi(before)
		if err != nil || number < 1 {
			return 0, false
		}
		times, text = number, after
	}
	length, err := time.ParseDuration(text)
	if err != nil || length < 0 {
		return 0, false
	}
	return time.Duration(times) * length, true
}
`,
    checks: {
      tests: [
        {
          label: "Adds up the parts",
          code: `got, err := workout("5m, 1m30s,45s")
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, got, 7*time.Minute+15*time.Second)
	got, err = workout(" 1h ")
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, got, time.Hour)`,
        },
        {
          label: "Repeats a part",
          code: `got, err := workout("5m, 4x30s, 1m30s")
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, got, 8*time.Minute+30*time.Second)
	got, err = workout("10x1m30s, 1x5s")
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, got, 15*time.Minute+5*time.Second)`,
        },
        {
          label: "Says which part is wrong",
          code: `for plan, want := range map[string]string{
		"5m, 4x":       "part 2: can't read \\"4x\\"",
		"30":           "part 1: can't read \\"30\\"",
		"1m, 1m, soon": "part 3: can't read \\"soon\\"",
		"1m, x30s":     "part 2: can't read \\"x30s\\"",
	} {
		got, err := workout(plan)
		expect(t, err != nil, "There's no error for "+plan)
		expectEqual(t, err.Error(), want)
		expectEqual(t, got, time.Duration(0))
	}`,
        },
        {
          label: "Refuses 0 times and negative lengths",
          code: `for plan, want := range map[string]string{
		"0x30s":    "part 1: can't read \\"0x30s\\"",
		"5m, -2m":  "part 2: can't read \\"-2m\\"",
		"3x-10s":   "part 1: can't read \\"3x-10s\\"",
		"-2x10s":   "part 1: can't read \\"-2x10s\\"",
	} {
		_, err := workout(plan)
		expect(t, err != nil, "There's no error for "+plan)
		expectEqual(t, err.Error(), want)
	}`,
        },
        {
          label: "Refuses empty parts",
          code: `for plan, want := range map[string]string{
		"":         "part 1: can't read \\"\\"",
		"5m, , 2m": "part 2: can't read \\"\\"",
		"5m,":      "part 2: can't read \\"\\"",
	} {
		_, err := workout(plan)
		expect(t, err != nil, fmt.Sprintf("There's no error for %q", plan))
		expectEqual(t, err.Error(), want)
	}`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "screen-time",
    title: "Screen time",
    assignment:
      'The last one, and you need almost everything from this topic. A phone writes a line of JSON every time you close an app:\n\n```\n{"app": "Mail", "time": "4m10s"}\n{"app": "Radio", "time": "1h15m"}\n{"app": "Mail", "time": "50s"}\n```\n\nWrite `report`. It reads those lines from `in`, and writes this to `out`:\n\n```\nRadio  1h15m0s   94%\nMail      5m0s    6%\n```\n\n- There\'s one line per app, with the longest total time first. If two are equal, use alphabetical order.\n- The names take as much room as the longest one, in characters. Then two spaces, the time in 7 characters with the spaces in front, two spaces, the percentage in 3 characters with the spaces in front, and a `%`. In `Fprintf`, `%7s` also works for a `time.Duration`, and you write `%%` for a `%`.\n- The percentage is the part of the time of all apps together, rounded to the nearest whole number.\n- Skip empty lines, and lines with only spaces.\n- If a line can\'t be read, because of the JSON or the time in it, return an error that starts with its number, like `line 3: `, and wraps the error you got. Empty lines count for the number. If reading itself fails, return that error.\n- If there\'s an error, or nothing to report, write nothing at all.\n\nEvery time is longer than 0. Do it in steps: first read the lines, then add up, then sort, then write.',
    starter: `package main

import (
	"fmt"
	"io"
	"os"
	"strings"
)

func main() {
	in := strings.NewReader(\`{"app": "Mail", "time": "4m10s"}
{"app": "Radio", "time": "1h15m"}

{"app": "Mail", "time": "50s"}
\`)
	if err := report(in, os.Stdout); err != nil {
		fmt.Println("Problem:", err)
	}
}

func report(in io.Reader, out io.Writer) error {
	panic("todo")
}
`,
    solution: `package main

import (
	"bufio"
	"cmp"
	"encoding/json"
	"fmt"
	"io"
	"maps"
	"math"
	"os"
	"slices"
	"strings"
	"time"
)

func main() {
	in := strings.NewReader(\`{"app": "Mail", "time": "4m10s"}
{"app": "Radio", "time": "1h15m"}

{"app": "Mail", "time": "50s"}
\`)
	if err := report(in, os.Stdout); err != nil {
		fmt.Println("Problem:", err)
	}
}

type visit struct {
	App  string \`json:"app"\`
	Time string \`json:"time"\`
}

func report(in io.Reader, out io.Writer) error {
	totals, err := readTotals(in)
	if err != nil {
		return err
	}

	apps := slices.SortedFunc(maps.Keys(totals), func(a, b string) int {
		return cmp.Or(cmp.Compare(totals[b], totals[a]), cmp.Compare(a, b))
	})
	var all time.Duration
	width := 0
	for app, total := range totals {
		all += total
		width = max(width, len([]rune(app)))
	}
	for _, app := range apps {
		percent := math.Round(100 * float64(totals[app]) / float64(all))
		fmt.Fprintf(out, "%-*s  %7s  %3.0f%%\\n", width, app, totals[app], percent)
	}
	return nil
}

func readTotals(in io.Reader) (map[string]time.Duration, error) {
	totals := map[string]time.Duration{}
	scanner := bufio.NewScanner(in)
	for number := 1; scanner.Scan(); number++ {
		line := scanner.Text()
		if strings.TrimSpace(line) == "" {
			continue
		}
		var v visit
		if err := json.Unmarshal([]byte(line), &v); err != nil {
			return nil, fmt.Errorf("line %d: %w", number, err)
		}
		length, err := time.ParseDuration(v.Time)
		if err != nil {
			return nil, fmt.Errorf("line %d: %w", number, err)
		}
		totals[v.App] += length
	}
	return totals, scanner.Err()
}
`,
    checks: {
      tests: [
        {
          label: "Makes the report from the example",
          code: `var out strings.Builder
	err := report(strings.NewReader(\`{"app": "Mail", "time": "4m10s"}
{"app": "Radio", "time": "1h15m"}
{"app": "Mail", "time": "50s"}\`), &out)
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, strings.Split(out.String(), "\\n"), []string{
		"Radio  1h15m0s   94%",
		"Mail      5m0s    6%",
		"",
	})`,
        },
        {
          label: "Sorts by time, then by name",
          code: `var out strings.Builder
	err := report(strings.NewReader(\`{"app": "Zen", "time": "9m"}
{"app": "Maps", "time": "30s"}
{"app": "Café", "time": "10m"}
{"app": "Maps", "time": "9m30s"}\`), &out)
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, strings.Split(out.String(), "\\n"), []string{
		"Café    10m0s   34%",
		"Maps    10m0s   34%",
		"Zen      9m0s   31%",
		"",
	})`,
        },
        {
          label: "Skips empty lines, and works without any",
          code: `var out strings.Builder
	err := report(strings.NewReader("\\n{\\"app\\": \\"Mail\\", \\"time\\": \\"5s\\"}\\n   \\n\\n"), &out)
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, out.String(), "Mail       5s  100%\\n")
	out.Reset()
	err = report(strings.NewReader("\\n"), &out)
	expect(t, err == nil, fmt.Sprint("There's an error: ", err))
	expectEqual(t, out.String(), "")`,
        },
        {
          label: "Says which line is wrong",
          code: `good := "{\\"app\\": \\"Mail\\", \\"time\\": \\"5s\\"}\\n"
	for text, start := range map[string]string{
		good + "\\n" + "{\\"app\\": \\n":                   "line 3: ",
		good + "{\\"app\\": \\"Mail\\", \\"time\\": \\"soon\\"}": "line 2: ",
		"{\\"app\\": \\"Mail\\", \\"time\\": 5}\\n" + good:     "line 1: ",
	} {
		var out strings.Builder
		err := report(strings.NewReader(text), &out)
		expect(t, err != nil, "There's no error for: "+text)
		expect(t, strings.HasPrefix(err.Error(), start), "Expected "+start+"but the error is: "+err.Error())
		expect(t, errors.Unwrap(err) != nil, "The error isn't wrapped: "+err.Error())
		expectEqual(t, out.String(), "")
	}`,
        },
        {
          label: "Returns the error if reading fails",
          code: `gone := errors.New("connection is gone")
	broken, end := io.Pipe()
	end.CloseWithError(gone)
	var out strings.Builder
	in := io.MultiReader(strings.NewReader("{\\"app\\": \\"Mail\\", \\"time\\": \\"5s\\"}\\n"), broken)
	err := report(in, &out)
	expect(t, errors.Is(err, gone), "The error of the reader is lost")
	expectEqual(t, out.String(), "")`,
        },
      ],
    },
  },
]
