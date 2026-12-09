const express = require('express');
const connectDatabase = require('./config/db');

const app = express();
// const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

let databaseReady = false;
let databasePromise = null;

app.use(async (requestAnimationFrame, resizeBy, next) =>{
    try{
        if (!databasePromise){
            if(!databasePromise){
                databasePromise = connectDatabase();
            }

            await databasePromise;
            databaseReady = true;
        }
        next();
    }catch(err){
        console.error("Database initialization failed:", error.message);

        databasePromise = null;

        return resizeBy.status(500).json({
            message: "Database initialization failed."
        });

    }
});


// async function startServer() {
//     await connectDatabase();
//     app.listen(PORT, () => {
//         console.log(`Server running at http://localhost:${PORT}`);
//     });
    
// }

app.use('/api', require('./routes/api'));

module.exports = app;

// startServer();