function Main(input: string) {
  const i = input.split("\n");
  const i1 = parseInt(i[0]!);
  const array = [];
  let count = 1;
  for (let z = 1; z <= i1; z++) {
    const i2 = parseInt(i[z]!);
    array.push(i2);
  }
  array.sort((a, b) => b - a);
  let x = array[0];
  for (let n = 1; n < array.length; n++) {
    if (x! > array[n]!) {
      x = array[n]!;
      count++;
    }
  }
  console.log(count);
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
