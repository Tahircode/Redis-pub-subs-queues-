
import express from 'express'
import { createClient } from 'redis'

const app = express();

app.use(express.json());

const client = createClient();
client.connect();

client.on('error', (err) => console.log('Redis Client Error', err));

app.post('/submit', async ( req, res)=>{

const { problemId, userId, code, language} = req.body;

try {
    await client.lPush("submissions", JSON.stringify({ problemId, userId, code, language}))
   res.json({
     message: "Submission Recieved!"
   })
}catch(e){
    res.json({
        msg: "submission failed!"
    })
    console.log("error",e);
}

})

app.listen(3000);



