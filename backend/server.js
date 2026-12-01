import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

let todos = [
    { id: '1', task: 'Learn GraphQL', completed: false },
]

const typeDefs = `#graphql
    type Todo {
    id: ID!,
    task: String!,
    completed: Boolean!
    }

    type Query {
        todos: [Todo!]!
    }
    
    type Mutation {
        addTodo(task:String!): Todo!,
        deleteTodo(id: ID!): Todo!,
    }`;

const resolvers = {
    Query: {
        todos: () => todos
    },
    Mutation: {
        addTodo: (_, { task }) => {
            const newTodo = {
                id: String(todos.length + 1),
                task,
                completed: false
            };
            todos.push(newTodo);
            return newTodo;
        },
        deleteTodo: (_, { id }) => {
            const index = todos.findIndex(todo => todo.id === id);
            if (index === -1) return null;
            const [deletedTodo] = todos.splice(index, 1);
            console.log('Deleted todo:', deletedTodo);
            return deletedTodo;
        }
    }
}

const server = new ApolloServer({
    typeDefs,
    resolvers
});
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
});
console.log(`Server is running at ${url}`);
