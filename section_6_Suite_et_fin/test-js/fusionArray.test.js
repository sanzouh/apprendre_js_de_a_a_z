const fusionArray = require("./fusionArray");

test("Fusion de 2 tableaux", () => {
  const arr1 = [1, 3];
  const arr2 = [2, 4];

  expect(fusionArray(arr1, arr2)).toEqual([1, 3, 2, 4]);
  expect(fusionArray(arr1, arr2)).not.toBe([
    [1, 3],
    [2, 4],
  ]);
});
