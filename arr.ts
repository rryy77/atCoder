// const users = [
//   { id: 1, active: true },
//   { id: 2, active: false },
//   { id: 3, active: true },
// ];
// const newUser = users.filter((currentValue) => {
//   return currentValue.active == true;
// });
// console.log(newUser);

// const users = [
//   { id: 1, name: "Ken" },
//   { id: 2, name: "Yuki" },
//   { id: 3, name: "Sara" },
// ];
// const newUser = users.map((user) => {
//   return user.name;
// });
// console.log(newUser);

const companies = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Google" },
  { id: 3, name: "Meta" },
];

// const newCompany = companies.find((company) => {
//   return company.id == 2;
// });
// console.log(newCompany);

// const newCompany1 = companies.filter((company) => {
//   return company.id == 2;
// });
// console.log(newCompany1);
// companies.push({ id: 4, name: "OpenAI" });

const newCompany = [...companies, { id: 4, name: "OpenAI" }];
console.log(companies);
console.log(newCompany);
