import express from "express";
import { graphqlHTTP } from "express-graphql";
import { schema } from "./src/schema/typeDefs.js";
import { root } from "./src/resolvers/index.js";

const app = express();
app.use("/graphql", graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true, // IDE web para pruebas
  customFormatErrorFn: (err) => ({ message: err.message, path: err.path })
}));

const PORT = 4000;
app.listen(PORT, () => console.log(`GraphQL en http://localhost:${PORT}/graphql`));