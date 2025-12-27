function Main(input: string) {
  const i = input.split("\n");
  if (i[0] == undefined || i[1] == undefined || i[2] == undefined) return;

  const tmp = i[1].split(" ");
  if (tmp[0] == undefined || tmp[1] == undefined) return;
  const a = parseInt(i[0]);
  const b = parseInt(tmp[0]);
  const c = parseInt(tmp[1]);
  const sum = a + b + c;
  const s = i[2];
  const z = sum + " " + s;
  console.log(z);
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
