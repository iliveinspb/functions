import checkStatus from "../checkStatus";

test.each([
  [90, "healthy"],
  [50, "wounded"],
  [15, "wounded"],
  [10, "critical"],
])("checkStatus with health %i returns %s", (health, expected) => {
  const result = checkStatus({ name: "Маг", health });
  expect(result).toBe(expected);
});
