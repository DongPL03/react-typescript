type ReplaceAll<
  S extends string,
  From extends string,
  To extends string
> = From extends ""
  ? S
  : S extends `${infer Left}${From}${infer Right}`
  ? `${Left}${To}${ReplaceAll<Right, From, To>}`
  : S;
type ResultReplace = ReplaceAll<"demo item demo", "demo", "item">;


// 'demo item demo'
// Left: ""
// To: "item"
// From: "demo"
// Right: " item demo"
