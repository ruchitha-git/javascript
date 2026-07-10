//objects
//let person={
// name:'ajay',
// age:22}
//console.log(person)
//
//
//let dog={
//name:'charlie',
//color:'white',
//age:2
//}
//console.log(dog)

//complex objects
//let persson={
//id:1,
//namee:
//{
//fname:"Ruchitha",
//lname:"N"
//},
//age:18
//}
//console.log(persson.namee.fname)


//let order={
//oid:1,
//orderstatus:"shipped",
//product:{pname:"chain",pprice:123},
//customer:{cname:"ani",caddress:"manyata"}
//}
//console.log(order.product.pname)

//arrays
//let arr=[1,"array"]
//console.log(arr)

/*let array=[1,"arr",{name:"ajay"}]
console.log(array[2])*/

//alert("enter the details")
// let name=prompt("enter name")
// let age=prompt("enter your age")
// alert("submitted successfully")
// document.write("name is"+" "+name,"<br>")
// document.write("age is"+" "+age)


// let d=confirm("are you developer")
// if(d)
// {
// document.write("<b>design application</b>")
// }else{
// alert("are you intrested in software")
// document.write("upgrade to IT")}


//let a=1
//console.log(a,typeof a)
//let b=Boolean(a)
//console.log(b,typeof b)

//let a="rn"
//console.log(a,typeof a)
//let b=Number(a)
//console.log(b,typeof b)


//let a=2
//console.log(a,typeof a)
//let b=String(a)
//console.log(b,typeof b)


//Fucntions
//function js()
//{
//document.write("java script","<br>")
//}
//js()
//function add(a,b)
//{
//return a+b;
//}
//document.write(add(3,2))


//global scope
//let a=10
//function js(){
//document.write(a+" "+"global")}
//js()

//local scpe
//function js()
//{
//const b=20
//document.write("local scope"+" "+b)
//}
//js()


//block scope
//function js(){
//if(true){
//var a=10 // var preferable for only block scope
//}
//console.log(a)
//}js()


//function expression
//let a=function js(a)
//{
//document.write("function expression"+" "+ a)}
//a(3)

//anonomus function-fun without name
//let a=function(a)
//{
//document.write("anofun"+" "+a)}
//a(4)

//anonomus reduced to lamdaa
//let l=(n) => document.write("lamda"+" "+n)
//l(12)


//let a= n=> document.write("js"+" "+n)
//let b=(a,b) => a+b
//a(3)
//document.write(3,1)

// array methods
//let arr=[23,"ruchi",12,33,44,78]
//arr.push(1)
//console.log(arr)
//arr.pop()
//console.log(arr)
//arr.shift()
//arr.unshift()
//console.log(arr.slice(1,3))
//arr.splice(3,3)
//arr.splice(2,3,45,55)
//console.log(arr)
//console.log(arr,typeof arr)
//console.log(arr.join("$"),typeof arr)
//console.log(arr.indexOf(12))

//filter
//arr.forEach(function demo(n){console.log(n)})
//let one=arr.filter(n => n%2==0)
//console.log(one)

//map
//let two=arr.map(n => n*2)
//console.log(two)

//reduce
//let three=arr.reduce((a,b) => a+b)
//console.log(three)


//string methods
let a="Java Full Stack Development"
let b="Python Full Stack Development"
console.log(a,typeof a)
console.log(a.split())
console.log(a.trim())
console.log(a.toUpperCase())
console.log(a.toLowerCase())
console.log(a.charAt(3))
console.log(a.concat(b))
console.log(a.replace("Java","React"))
console.log(a.substring(2,7))