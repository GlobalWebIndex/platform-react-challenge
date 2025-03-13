/**
 * Constants for the application configuration.
 * The names of the environment variables to exist
 * only here as a single source of truth.
 */
export const ENV_VARS = {
  CAT_API_KEY: "VITE_CAT_API_KEY",
  CAT_SUB_ID: "VITE_CAT_SUB_ID"
} as const;

type EnvVars = Readonly<Record<string, string>>;
/**
 * The values of the environment variables.
 * The purpose of putting them in an object is to be able
 * to mock them in the tests.
 */
export const ENV_VARS_VALUES: EnvVars = {
  [ENV_VARS.CAT_API_KEY]: import.meta.env[ENV_VARS.CAT_API_KEY],
  [ENV_VARS.CAT_SUB_ID]: import.meta.env[ENV_VARS.CAT_SUB_ID]
};
