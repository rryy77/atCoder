function Main(input: string) {
  let S = input.trim();

  while (S.length > 0) {
    if (S.endsWith("dreamer")) S = S.slice(0, -7);
    else if (S.endsWith("dream")) S = S.slice(0, -5);
    else if (S.endsWith("eraser")) S = S.slice(0, -6);
    else if (S.endsWith("erase")) S = S.slice(0, -5);
    else {
      console.log("NO");
      return;
    }
  }
  console.log("YES");
}

Main(require("fs").readFileSync(0, "utf8"));
