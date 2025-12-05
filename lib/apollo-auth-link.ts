import { storage } from "@/services/storage";
import { SetContextLink } from "@apollo/client/link/context";

function getAuthToken() {
  return storage.getItem("auth_token");
}

let token: string | null = null;

export const authLink = new SetContextLink(async (prevContext, operation) => {
  if (!token) {
    token = await getAuthToken();
  }
  return {
    headers: {
      ...prevContext.headers,
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});
