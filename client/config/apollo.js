import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://ldkk67z6-4000.asse.devtunnels.ms/",
  }),
  cache: new InMemoryCache(),
});

export default client;
