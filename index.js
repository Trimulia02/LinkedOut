const {apololoServer} = require('apollo-server');
const{startStandaloneServer} = require('@apollo/server/standalone');

const server = new apololoServer({})

async function startServer(){
    const {url} = await startStandaloneServer(server,{
        listen:{port:4000}
    })
    console.log(`Server ready at ${url}`)
}

startServer()