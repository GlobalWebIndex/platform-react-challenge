import { useEffect } from "react";
import { ENV_VARS } from "../constants/config";
import { checkIfEnvVarKeyExists } from "../utils/envHelpers";

export function useCheckEnvFile(): void {
  useEffect(() => {
    try {
      checkIfEnvVarKeyExists(ENV_VARS.CAT_API_KEY);
    } catch (error) {
      // Here, in a production app, you would want to
      // show a message to the user and also log the error to a logging service
      console.error(error);
    }
  }, []);
}
