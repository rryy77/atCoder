function Main(input: string) {
  // input 101
  // const i0 = input[0]!;
  // const i1 = input[1]!;
  // const i2 = input[2]!;
  let x = 0;
  // if (i0 == "a") {
  //   x++;
  // }
  // if (i1 == "a") {
  //   x++;
  // }
  // if (i2 == "a") {
  //   x++;
  // }
  for (let i = 0; i < input.length; i++) {
    if (input[i] == "a") {
      x++;
    }
  }

  console.log(x);

  // const a = parseInt(input[0]!, 2);
  // const b = parseInt(input[1]!, 2);
  // const c = parseInt(input[2]!, 2);
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
