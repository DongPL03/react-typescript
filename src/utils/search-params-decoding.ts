import type { String, Union } from "ts-toolbelt";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const query = "/home?name=dongpl&age=20";
// const objQueryResults = { name: "dongpl", age: "20" };
type Query = typeof query;
type SecondQueryPart = String.Split<Query, "?">[1]; // "name=dongpl&age=20"
type QueryElements = String.Split<SecondQueryPart, "&">; // ["name=dongpl", "age=20"]
type QueryParams = {
  [Q in QueryElements[number]]: {
    [K in String.Split<Q, "=">[0]]: String.Split<Q, "=">[1];
  };
}[QueryElements[number]];
const objQueryResults: Union.Merge<QueryParams> = { name: "dongpl", age: "20" };
console.log(objQueryResults); // { name: 'dongpl', age: '20' }
// Q = "name=dongpl" => ["name", "dongpl"] name: "evondev"
// Q = "age=20" => ["age", "20"] age: "20"
// QueryElements[number]
// const objQueryResults: ABCType = {
//   name: "dongpl",
//   age: 20,
// };
// const obj2 = {
//   "name=dongpl": {
//       name: "dongpl";
//   };
//   "age=20": {
//       age: "20";
//   };
// }
// obj2["name=dongpl"] => {name: "dongpl"}
// {
//   name: "dongpl";
// } | {
//   age: "20";
// }
// => {name: "dongpl", age: "20"}