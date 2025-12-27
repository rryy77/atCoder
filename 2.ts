import zlib = require("zlib");

function Main(input: string) {
  const i = input.split(" ");
  const a = parseInt(i[0]!);
  const b = parseInt(i[1]!);
  if ((a * b) % 2 == 0) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
