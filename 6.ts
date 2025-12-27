function Main(input: string) {
  const i: string[] = input.split(" ");
  const N = parseInt(i[0]!);
  const A = parseInt(i[1]!);
  const B = parseInt(i[2]!);
  let sum = 0;
  for (let i = 1; i <= N; i++) {
    let x = 0;
    if (i >= 10) {
      let s = String(i).split("");
      const t = s.map((currentValue) => parseInt(currentValue));
      for (let index = 0; index < t.length; index++) {
        x = x + t[index]!;
      }
      if (A <= x && x <= B) {
        sum = sum + i;
      }
    } else if (A <= i && i <= B) {
      sum = sum + i;
    }
  }
  console.log(sum);
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
