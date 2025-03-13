import { describe, it, vi, expect } from "vitest";
import { getUserId } from "../../src/utils/helpers";
import { getEnvVar } from "../../src/utils/envHelpers";

vi.mock("../../src/utils/envHelpers");

describe("getUserId", () => {
  it("should return the userId if variable exists", () => {
    const userId = "user123";

    vi.mocked(getEnvVar).mockReturnValue(userId);

    expect(getUserId()).toBe(userId);
  });
});
