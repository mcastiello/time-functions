import { retry } from "./index";

describe("retry", () => {
  let counter = 0;
  const delay: number = 5;
  const timeout: number = 50;
  const result: string = "Test";
  const errorMessage = "Callback failed";
  const mock = (returnValue: string, resolveAfter: number = 0): string => {
    if (counter < resolveAfter) {
      counter++;
      throw new Error(errorMessage);
    }
    return returnValue;
  };
  beforeEach(() => {
    counter = 0;
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
  });
  test("it return the expected value immediately", async () => {
    const callback = jest.fn(mock);

    const retriedCallback = retry(callback);

    const value = await retriedCallback(result);

    expect(value).toEqual(result);
  });
  test("it return the expected value after few retries", async () => {
    const callback = jest.fn(mock);
    const retries: number = 5;

    const retriedCallback = retry(callback, { delay });

    const response = retriedCallback(result, retries);
    await jest.advanceTimersByTimeAsync(delay * retries);

    await expect(response).resolves.toEqual(result);
    expect(callback).toHaveBeenCalledTimes(retries + 1);
  });
  test("it throws an error if it keeps receiving errors within the set timeout", async () => {
    const callback = jest.fn(mock);
    const retries: number = 50;

    const retriedCallback = retry(callback, { delay, timeout });

    const response = expect(retriedCallback(result, retries)).rejects.toThrow(errorMessage);
    await jest.advanceTimersByTimeAsync(timeout);
    await response;
  });
  test("it rejects if the return value never passes validation", async () => {
    const callback = jest.fn(mock);
    const validate = jest.fn().mockReturnValue(false);
    const retries: number = 0;

    const retriedCallback = retry(callback, { delay, timeout, validate });

    const response = expect(retriedCallback(result, retries)).rejects.toThrow(
      `Timeout Error: ${timeout}ms passed without a valid response`,
    );
    await jest.advanceTimersByTimeAsync(timeout);
    await response;

    expect(validate).toHaveBeenCalledWith(result);
  });
  test("reports a timeout if the callback rejects without an Error", async () => {
    const callback = jest.fn<Promise<string>, []>().mockRejectedValue(errorMessage);
    const retriedCallback = retry(callback, { delay, timeout });

    const response = expect(retriedCallback()).rejects.toThrow(
      `Timeout Error: ${timeout}ms passed without a valid response`,
    );
    await jest.advanceTimersByTimeAsync(timeout);
    await response;
  });
});
