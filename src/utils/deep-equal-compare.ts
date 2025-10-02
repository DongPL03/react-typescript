function deepEqualCompare<T>(a: T extends unknown[] ? "dont compare arrays" : T, b: T extends unknown[] ? "dont compare arrays" : T): boolean {
  if (a === b) return true;
  return false;
}
deepEqualCompare(true, true); // true
// deepEqualCompare([1, 2], [1, 2]); // Error: Argument of type 'number[]' is not assignable to parameter of type '"dont compare arrays"'.