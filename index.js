const express = require('express');
const app = express();
//const port = process.env.PORT || 3000;
const mongoose = require('mongoose');
const fs = require('node:fs');
const { fileURLToPath } = require('node:url');
require('dotenv').config();
 

app.use(express.json());


// middleware of jokes
app.use('/',(req,res,next)=>{
  console.log(`its done`);
fs.appendFileSync('requests.log', `${new Date().toISOString()} - ${req.method} ${req.url}
  ${req.path}  \n ${JSON.stringify(req.body)} \n ${Date.now()}`); 
  next();
}); 


app.use("/dashboard",(req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
  next();
});


const jokes = {
id : 22323 ,
name : "funny joke",
}

app.get('/jokes', (req, res) => {
  res.send(jokes);
});


 const context = fs.readFileSync("./laiba.txt","utf-8",)

 console.log(context);

const filewrite = fs.writeFileSync('copy22', "laiba43256" ,'utf-8');
console.log(filewrite ,"done");


const filewrite2 = fs.writeFileSync('copy33', "ahmad1234" ,'utf-8');
console.log(filewrite2 ,"done");


//fs.readFile('./laiba.txt','utf-8',(err,data)=>{
  //  if (err){
    //    console.log("error", err);
    //} 
    //else {
      //  console.log("data", data);
    //}
//});

//fs.rmdirSync('laiba', { recursive: true });








app.get('/dashboard', (req, res) => {
    res.send('This is the dashboard page.');
});



app.listen(3000, () => {
 console.log(`Example app listening at http://localhost:${port}`);
});



// mongodb+srv://Laiba:<db_password>@cluster0.xsldlda.mongodb.net/?appName=Cluster0



mongoose.connect (process.env.MongoDB_URI)
 .then(() => {
      console.log("db Connected");
    })
  //  .catch((err) => {
   //     console.log("Error", err);
   // });






const http = require('http');

const logFile = 'app.log';
/**
 * synchronously appends a log message to the log file 
 * @param {string} message - The log message to append
 */
function logSync(message) {
    const timestamp = new Date().toISOString();
    const logEntry = `${timestamp} - ${message}\n`;
    try {
        //use.appendFileSync to synchronously append data
        fs.appendFileSync(logFile, logEntry, 'utf8');
    } catch (err) {
        console.error('failed to write log file synchronously', err);
        //in a real application you might want to handle this error gracefully
        //perhaps logging to the console as a fallback
    }
}
// --- Example Usage with an HTTP server context ---

const server = http.createServer((req, res) => {
    // extract client IP address from the request object
    // Note: in production environments, behind a proxy use req.headers['x-forwarded-for'] or similar
    const clientIp = req.connection.remoteAddress;

    const logMessage = 'Ip: ${clientIp}, Method: ${req.method}, url: ${req.url}';

    // Log the request details synchronously
    logSync(logMessage);

    res.writeHeader(200,{'Content-Type': 'text/plain'});
    res.end('Request logged.\n');
});


const port = 3000;

server.listen(port,() => {
    console.log(`Server running at http://localhost:${port}/`);
    logSync('Server started');//log server start event
});

