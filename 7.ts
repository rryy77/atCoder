function Main(input: string) {
  const i = input.split("\n");
  const a1 = i[1]!.split(" ");
  const a2 = a1.map((value) => parseInt(value));
  const a = a2.sort((a, b) => b - a);
  let x1 = 0;
  let x2 = 0;
  for (let z = 0; z < a.length; z++) {
    if (z % 2 == 0) {
      x1 = x1 + a[z]!;
    } else {
      x2 = x2 + a[z]!;
    }
  }
  console.log(x1 - x2);
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
