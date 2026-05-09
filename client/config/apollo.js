import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { getStorageItem } from "../utils/storage";
import { TOKEN_KEY } from "../constants/storageKeys";

const httpLink = new HttpLink({
  uri: "https://ldkk67z6-4000.asse.devtunnels.ms/",
});

const authLink = setContext(async (_, { headers }) => {
  const token = await getStorageItem(TOKEN_KEY);

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;
