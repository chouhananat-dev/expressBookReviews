const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const axios = require('axios')

public_users.post("/register", (req,res) => {
  const {username, password} = req.body;
  if(!username || !password){
    res.status(400).send("Credentials not provided!");
  }
  else{
    if(!isValid(username)){
        users.push({"username":username,"password":password});
        res.status(200).send("The user with username: "+username+" has been registered. Now you can login.");
    }
    else{
        res.send("User with username: "+username+" already exists!");
    }
  }
});

// Get the book list available in the shop
public_users.get('/',async function (req, res){
 try{
    const getBooks = () => {
        return new Promise((resolve,reject)=>{
            if(books){
                resolve(books)
            }
            else{
                reject(new Error("Books not found"))
            }
        })
    }
    const booklist = await getBooks();
    res.send(booklist);
 }
 catch(err){
    res.status(500).send(err)
 }
});
// Get book details based on ISBN
public_users.get('/isbn/:isbn',async function (req, res) {
  const isbn = req.params.isbn;
  try{
    const getBooks = () => {
        return new Promise((resolve,reject)=>{
            if(books[isbn]){
                resolve(books[isbn])
            }
            else{
                reject(new Error("Books not found"))
            }
        })
    }
    const booklist = await getBooks();
    res.send(booklist);
 }
 catch(err){
    res.status(500).send(err)
 }
 });
  
// Get book details based on author
public_users.get('/author/:author',async function (req, res) {
  let author = req.params.author;
  author = author.split("_").join(" ");
 try{
    const getBooks = () =>{
        return new Promise((resolve,reject)=>{
            let response = {};
            for(let ISBN of Object.keys(books)){
              if(books[ISBN].author===author){
                  response[ISBN]=books[ISBN];
              }
              
            }
          if(Object.keys(response).length>0){
              resolve(JSON.stringify(response, null, 2));
          }
            else{
              reject("Book with the given author not found!")
            }
        })
    }
    const response = await getBooks();
    res.send(response)
 }
 catch(err){
    res.status(500).send(err)
 }
});

// Get all books based on title
public_users.get('/title/:title',async function (req, res) {
    let title = req.params.title;
    title = title.split('_').join(" ")
    try{
        const getBooks = () =>{
            return new Promise((resolve,reject)=>{
                let response = {};
                for(let ISBN of Object.keys(books)){
                    if(books[ISBN].title===title){
                        response[ISBN]=books[ISBN];
                    }
                  }
              if(Object.keys(response).length>0){
                  resolve(JSON.stringify(response, null, 2));
              }
                else{
                  reject("Book with the given title not found!")
                }
            })
        }
        const response = await getBooks();
        res.send(response)
     }
     catch(err){
        res.status(500).send(err)
     }
  }
);
//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  let isbn = req.params.isbn;
  if(books[isbn]){
    let response = books[isbn].reviews;
    res.send(JSON.stringify(response, null, 2));
  }
  else{
    res.status(404).send("Book review with given ISBN no. not found!")
  }
});

module.exports.general = public_users;
