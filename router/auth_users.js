const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ 
    let user = users.find((item)=>item.username===username);
    if(user){
        return true;
    }
    else{
        return false;
    }
}

const authenticatedUser = (username,password)=>{ 
    let user = users.find((user)=>user.username===username && user.password===password);
    if(user){
        return true;
    }
    else{
        return false;
    }
}

//only registered users can login
regd_users.post("/login", (req,res) => {
  const {username, password} = req.body;
  if(username && password){
    if(authenticatedUser(username,password)){
        const token = jwt.sign({"username":username},"access",{"expiresIn":60*60});
        req.session.authorization={
            "accesstoken":token,
            "username":username
        }
        res.send("User: "+username+" logged-in")
    }
    else{
        res.status(401).send("User "+username+" not registered!");
    }
  }
  else{
    res.status(400).send("User credentials not provided!")
  }
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const review = req.query.review;
  if(books[isbn]){
    const user = req.session.authorization.username;
    if(books[isbn].reviews[user]){
        books[isbn].reviews[user]=review;
        res.send("Review Updated by "+user);
    }
    else if(!books[isbn].reviews[user]){
        books[isbn].reviews[user]=review;
        res.send("Review Added by "+user);
    }
  }
  else{
    res.status(404).send("Book with given isbn not found!");
  }
});

regd_users.delete("/auth/review/:isbn",(req,res)=>{
    let isbn = req.params.isbn;
    if(isbn){
        let user = req.session.authorization.username;
        if(user){
            if(books[isbn].reviews[user]){
                delete books[isbn].reviews[user];
                res.status(200).send("Your review deleted!");
            }
            else{
                res.status(404).send("Your review on this ISBN book not found!")
            }
        }
        else{
            res.status(401).send("Unauthorized User!");
        }
    }
    else{
        res.status(400).send("Isbn not provided!");
    }
})

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
