import { describe, it, vi, expect } from "vitest";
import { ENV_VARS } from "../../src/constants/config";

describe("getEnvVar", () => {
  vi.doMock("../../src/constants/config", () => ({
    ENV_VARS_VALUES: {
      [ENV_VARS.CAT_API_KEY]: "catApiKey",
      [ENV_VARS.CAT_SUB_ID]: "catSubId"
    }
  }));
  it("should return the correct mocked environment variable", async () => {
    const { getEnvVar } = await import("../../src/utils/envHelpers");

    expect(getEnvVar(ENV_VARS.CAT_API_KEY)).toBe("catApiKey");
    expect(getEnvVar(ENV_VARS.CAT_SUB_ID)).toBe("catSubId");
  });

  it("should return an empty string if the variable is not found", async () => {
    const { getEnvVar } = await import("../../src/utils/envHelpers");
    expect(getEnvVar("NON_EXISTENT_VAR")).toBe("");
  });
});

describe("checkIfEnvVarKeyExists", () => {
  it("should throw an error by providing variable name that does not exist", async () => {
    const { checkIfEnvVarKeyExists } = await import(
      "../../src/utils/envHelpers"
    );

    expect(() => checkIfEnvVarKeyExists("NON_EXISTENT_VAR")).toThrowError(
      /variable NON_EXISTENT_VAR not found/
    );
  });
});
