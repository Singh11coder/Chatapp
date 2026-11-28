import express from "express";
import env from "./config/env.js";
import morgan from "morgan";
import NotFound from "./middleware/notFound.middleware.js";
import errorMiddleware from "./middleware/errorHandler.middleware.js";

function createApp() {
    const app = express();
    if(env.Node_ENV === 'development'){
        app.use(morgan("dev"));
    }

    //use case of health route (for load balancer, jab routes healty hai
    // tabi request bhejta hai load balancer on server, by hitting req on 
    // health route )
    app.get("/health",(req,res) => {
        res.json({
            message:"healthy",
            uptime:process.uptime(),
            success:true
        })
    })

    app.use(NotFound);
    app.use(errorMiddleware);
    
    return app;
}