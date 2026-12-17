//var demoVar= "Hello Var"
//console.log(demoVar)

// var demoVar = 'Demo var 0.2'
// console.log(demoVar)

// let demoLet = 'Demo Let'
// console.log(demoLet)

// demoLet= "Demo Let 0.2"
// console.log(demoLet)

// const demoConst= 'Demo Const'
// console.log(demoConst)

// demoConst= "Demo Const 0.2"
// console.log(demoConst)

// let demo1= 1;
// let demo2= '1'
// let demo3= true

// let demo4= []
// let demo5= {}
// function declaration
function greet (name){
    console.log("Hey", name)
}

console.log(greet("Aditya"))
console.log(greet("Harsh"))

// function expression 
const greetAgain = function (){
    console.log("Greet Again")
}
console.log(greetAgain())

const product = [
    {item:"Shirt",price: 550},
    {item:"Pant",price: 1000},
    {item:"T-Shirt",price: 350}
]

console.log(product)

//map

const onlyItem = product.map((i)=> i.item)
const onlyPrice = product.map((i)=> i.price)

console.log(onlyItem)
console.log(onlyPrice)

const morethanFiveHundred = product.filter((i)=> i.price > 500)
console.log(morethanFiveHundred)


const productAgain = [
    {product:"Shirt",price: 550},
    {product:"Pant",price: 1000},
    {product:"T-Shirt",price: 350},
    {product:"Demo",price: 600}
]

const onlyItems = productAgain.map((i) => i.product)
const onlyPrices = productAgain.map((i) => i.price)

console.log(onlyItems)
console.log(onlyPrices)


const uptoFiveHundred = productAgain.filter((i)=> i.price > 500)
console.log(uptoFiveHundred)

/* 

- Ways to create components in React app
- class based and function based components
- Single page app
- JSX
- Props and state (Props: sharing data b/w components and state)
- Hooks -> func of class based component in func component
- useState -> update state inside the command
- useEffect -> handle lifecycle method

*/