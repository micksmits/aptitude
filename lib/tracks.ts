export type Language = "rust" | "go" | "blood" | "typescript"

/** The file each language is written in, and what it starts with. */
export const languages: Record<
  Language,
  { fileName: string; starter: string }
> = {
  rust: {
    fileName: "main.rs",
    starter: `fn main() {
    println!("Hello from Rust");
}
`,
  },
  go: {
    fileName: "main.go",
    starter: `package main

import "fmt"

func main() {
	fmt.Println("Hello from Go")
}
`,
  },
  blood: {
    fileName: "main.blood",
    starter: `namespace lab

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello from Blood\\n")?
}
`,
  },
  typescript: {
    fileName: "main.ts",
    starter: `function sum(numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0)
}

console.log(sum([1, 2, 3]))
`,
  },
}

export type Track = { slug: string; name: string; language: Language }

export const tracks: Track[] = [
  { slug: "rust", name: "Rust", language: "rust" },
  { slug: "go", name: "Go", language: "go" },
  { slug: "blood", name: "Blood", language: "blood" },
  {
    slug: "dsa",
    name: "Data structures and algorithms",
    language: "typescript",
  },
]
