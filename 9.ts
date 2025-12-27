function Main(input: string) {
  const i = input.split(" ");
  const N = parseInt(i[0]!);
  const tmp = parseInt(i[1]!);
  const Y = tmp / 10000;
  let t = 0;
  if (Math.floor(Y * 10) % 10) {
    t = Math.floor(Y * 10) % 10;
  }
  const Y1 = Math.trunc(Y);
  for (let x = Y1; x > 0; x--) {
    if (x * 10000 == tmp) {
      console.log(x * 10000);
      return;
    } else if (Y1 - x !== 0) {
      for (let y = Y1; y > 0; y--) {
        let h = Y1 - x;
        let j = Y1 - (Y1 - x);
        if (h * 10000 + j * 5000 == tmp) {
          console.log(h * 10000 + j * 5000);
        }
      }
    }
  }
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
