function Main(input: string) {
  const i = input.split(" ");
  const H = parseInt(i[0]!);
  const B = parseInt(i[1]!);
  if (H > B) {
    console.log(H - B);
  } else {
    console.log(0);
  }
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
