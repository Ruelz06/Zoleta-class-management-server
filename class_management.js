const express = require('express');
const app = express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send(`
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Class Management</title>
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            padding: 20px;
            font-family: Arial, sans-serif;
            background-color: #070606;
            text-align: center;
        }
        .maintenance-message {
            background: rgb(138, 136, 136);
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
            max-width: 550px;
            width: 80%;
            margin: 20px;
            border-top: 5px solid #fa78ae;
        }
        h1 {
            color: #f7edf2;
            margin-bottom: 25px;
            font-size: 2.2rem;
        }
        p {
            color: #050404;
            line-height: 1.6;
            margin-bottom: 20px;
            font-size: 1.1rem;
        }
    </style>
</head>
<body>
    <div class="maintenance-message">
        <h1>Class Management</h1>
    </div>
</body>
</html>

`);


    });

app.listen(PORT, ()=>{
    console.log('Server is running on http://localhost:${PORT}');

    });
