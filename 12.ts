function Main(input: string) {
  const i = input.split("\n");
  const N = parseInt(i[0]!);
  for (let n = 1; n < N; n++) {
    const a1 = i[n]!.split(" ");
    const t = parseInt(a1[0]!);
    const x = parseInt(a1[1]!);
    const y = parseInt(a1[2]!);
    for (let z = 0; z < t; z++) {}
  }
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
