function Main(input: string) {
  const i = input.split("\n");
  const A = parseInt(i[0]!);
  const B = parseInt(i[1]!);
  const C = parseInt(i[2]!);
  const X = parseInt(i[3]!);
  let z = 0;
  for (let i = 0; i <= A; i++) {
    for (let t = 0; t <= B; t++) {
      for (let n = 0; n <= C; n++) {
        const sum = i * 500 + t * 100 + n * 50;
        if (X == sum) {
          z++;
        }
      }
    }
  }
  console.log(z);
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
