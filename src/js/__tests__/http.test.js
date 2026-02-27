import { httpGet } from "../http";
import { loadUser } from "../user";

jest.mock("../http");

test("should call loadUser once", () => {
  httpGet.mockReturnValue(JSON.stringify({}));

  const response = loadUser(1);

  expect(httpGet).toHaveBeenCalledTimes(1);
  expect(response).toEqual({});
});
