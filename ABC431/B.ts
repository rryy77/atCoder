function Main(input: string) {
  const i = input.split("\n");
  let first_weight = parseInt(i[0]!);
  let N = parseInt(i[1]!);
  const weight_list = i[2]!
    .split(" ")
    .map((currentValue) => parseInt(currentValue));
  const Q = parseInt(i[3]!);
  const question_index = 4;
  const question_list: number[] = [];
  for (let t = 0; t < Q; t++) {
    question_list.push(parseInt(i[question_index + t]!));
  }
  const attached_list: boolean[] = new Array(N).fill(false);
  for (let m = 0; m < Q; m++) {
    const item_num = question_list[m];
    const weight = weight_list[item_num! - 1]!;
    if (attached_list[item_num! - 1] == false) {
      first_weight = first_weight + weight;
      attached_list[item_num! - 1] = true;
    } else {
      first_weight = first_weight - weight;
      attached_list[item_num! - 1] = false;
    }
    console.log(first_weight);
  }
}

Main(require("fs").readFileSync("/dev/stdin", "utf8"));
