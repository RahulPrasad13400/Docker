const express = require('express');
const redis = require('redis');
const process = require('process');

const app = express();

// create a redis client and connect to the redis server running in the docker container with the name 'redis-server'
const client = redis.createClient({
    host : 'redis-server',
    port : 6379 // default redis port
});
client.set('visits', 0);

app.get('/', (req, res) => {
    
    process.exit(0); // exit the process to trigger a restart by the container orchestrator 
    
    client.get('visits', (err, visits) => {
        res.send('Number of visits: ' + visits);
        client.set('visits', parseInt(visits) + 1);
    })
})

app.listen(8081, () => {
    console.log('Server is running on port 8081');
})