import { ENV_VARS_VALUES } from "../constants/config";

export function getEnvVar(varName: string): string {
  return ENV_VARS_VALUES[varName] || "";
}

/**
 * Function to check if an environment variable exists.
 *
 * @param varName The name of the environment variable to check.
 * @returns Void.
 * @throws Error if the environment variable is not found.
 *
 * @remarks
 * Using: Object.prototype.hasOwnProperty.call(myObj, 'myKey');
 * The hasOwnProperty() method returns a boolean indicating
 * whether the object has the specified property as its own
 * property (as opposed to inheriting it).
 * Found it in the following StackOverflow answer:
 * @see https://stackoverflow.com/a/455340/6801068
 * Also, the MDN documentation can be found here:
 * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty
 */
export function checkIfEnvVarKeyExists(varName: string): void {
  const envObj = import.meta.env;
  if (!Object.prototype.hasOwnProperty.call(envObj, varName))
    throw new Error(
      `Environment variable ${varName} not found. Check your .env file.`
    );
}
