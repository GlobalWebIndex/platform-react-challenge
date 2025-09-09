"use server";
import { cookies } from "next/headers";
/**
 * Gets or creates a user ID stored in an HTTP-only cookie.
 * This ID is used to associate favorite cats with a specific user.
 * If no user ID cookie is found, a new UUID is generated and set as a cookie.
 *
 * @returns {Promise<string>} The user ID.
 */
export async function getUserId() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;

  if (!userId) {
    console.log("No user id cookie, generating new one");
    const newId = crypto.randomUUID();
    cookieStore.set("user_id", newId, { httpOnly: true, path: "/" });
    return newId;
  }

  return userId;
}
