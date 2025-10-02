function getDeepValue<T, K extends keyof T, L extends keyof T[K]>(
  obj: T,
  firstKey: K,
  secondKey: L
) {
  return obj[firstKey][secondKey];
}

const obj = {
  foo: {
    a: true,
    b: 20,
  },
  baz: {
    c: false,
    d: 30,
  },
};
getDeepValue(obj, "foo", "a"); // true