export const typeDefs = `#graphql

    type Author {
        id: ID!
        name: String!
        book: [Book]
    }


    type Book {
        id: ID!
        title: String!
        publishedYear: Int
        author: Author
    }

    type Query {
        books: [Book]
        authors: [Author]
    }


    type Mutation {
        addBook(title: String!, publishedYear: Int, authorId: ID! ): Book!
    }

`