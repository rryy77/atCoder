function Main(input: string) {
  const i0 = input.split("\n");
  const i1 = parseInt(i0[0]!);
  const tmp = i0[1]!.split(" ");
  const A = tmp.map((currentvalue) => parseInt(currentvalue));
  let x = Infinity;
  for (let i = 0; i < i1!; i++) {
    let t = A[i];
    let count = 0;
    while (t! % 2 == 0) {
      t! = t! % 2;
      count++;
    }
    if (x > count) {
      x = count;
    }
  }
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
