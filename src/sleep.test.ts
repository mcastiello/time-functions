import { sleep } from "./index";

describe("sleep", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  test("resolves when the requested delay elapses", async () => {
    const onResolve = jest.fn();
    const pending = sleep(50).then(onResolve);

    await jest.advanceTimersByTimeAsync(49);
    expect(onResolve).not.toHaveBeenCalled();

    await jest.advanceTimersByTimeAsync(1);
    expect(onResolve).toHaveBeenCalledTimes(1);
    await pending;
  });
});
