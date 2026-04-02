use('ecommerce');

db.product.insertMany([
  {
    name:"Wireless Mouse",
    price:799,
    category:"Electronics",
    stock:120,
    ratings:4.5,
    tags:["computer", "accessory", "wireless"],
    createdAt: new Date()
  },
   {
    name:"Mechanical Keyboard",
    price:2499,
    category:"Electronics",
    stock:80,
    ratings:4.8,
    tags:["keyboard", "mechanical"],
    createdAt: new Date()
  },
   {
    name:"Gaming Laptop",
    price:85999,
    category:"Computers",
    stock:30,
    ratings:4.6,
    tags:["gaming", "laptop"],
    createdAt: new Date()
  }
])


db.contacts.insertMany([
  {name: "hlw", message: "i love website!",phone: "78349574957",createdAt:new Date()},
  {name: "hi", message: "Do you have discount on laptop",phone: "123456789",createdAt:new Date()},
  {name: "hope", message: "i love website!",phone: "0987654321",createdAt:new Date()}
])

db.orders.insertMany([{
  
}])