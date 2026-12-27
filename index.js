const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session')
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();

app.use(express.json());

app.use("/customer",session({secret:"fingerprint_customer",resave: true, saveUninitialized: true}))

app.use("/customer/auth/*", function auth(req,res,next){
    const token = req.session.authorization[accesstoken];
    if(token){
        const decoded = jwt.verify(token, 'access');
        if(docded){
            res.status(200).send("Authorized user!");
            req.user=decoded;
            next();
        }
        else{
            res.status(401).send("Unauthorized user! Please login again");
    }
        }
    else{
        res.status(401).send("Unauthorized user!");
    }
});
 
const PORT =5000;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT,()=>console.log("Server is running"));
