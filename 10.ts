function Main(input: string) {
  const i = input.split(" ");
  const N = parseInt(i[0]!);
  const Y = parseInt(i[1]!);

  for (let x = N; x >= 0; x--) {
    for (let y = N - x; y >= 0; y--) {
      const z = N - x - y;
      const sum = 10000 * x + 5000 * y + 1000 * z;

      if (sum === Y) {
        console.log(`${x} ${y} ${z}`);
        return;
      }
    }
  }
  console.log("-1 -1 -1");
}

Main(require("fs").readFileSync(0, "utf8"));
