//let one=document.getElementsByClassName("c")[0]
//one.innerText="Insert Student"
//console.log(one)

//let one=document.getElementsById("b")
//one.innerText="Next batch"--not working

//let one=document.getElementsByTagName("i")[0]
//one.innerText="Skill Development"

//let two=document.getElementsByClassName("d")
//for(let i=0;i<two.length;i++){
//two[i].textContent="company"}

//let two=document.getElementsByClassName("d")
//for(let i=0;i<two.length;i++){
//two[i].innerHTML="<h3>company</h3>"}


//let one=document.querySelector(".d")
//for(let i=0;i<one.length;i++){
//one[i].innerText="Admin"
//}--not working


//let demo=document.querySelector("h4");
//demo.setAttribute("style","color:red")
//
//let o=document.querySelector("h3");
//o.setAttribute("style","color:red")


//remove the attribute without disturbing html:
//let d=document.querySelector(".side-navbar")
//d.removeAttribute("class")


//let r=document.querySelector(".side-navbar")
//r.style="color:blue"
//r.style="border:10px solid red"

//to modify img logo
//let i=document.querySelector(".navbar").src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTbUIgQQPtK6A7pMRo4ZSq3tbAMrkFptB24SRMZHHVEg&s"
//
//let t=document.createElement("title")
//t.innerText="new element"
//document.body.appendChild(t)

//inline event
//function clk()
//{
//alert("submitted successfully")}

//dom property event
//let e=document.querySelector(".btn")
//e.onclick =function ()
//{
//alert("two submitted successfully")}

//event listener
//let f=document.querySelector(".thri")
//f.addEventListener("click",function()
//{
//alert("submitted")
//})


//function dark()
//{
//document.querySelector("head").style.backgroundColor="black"
//document.querySelector("body").style.backgroundColor="black"
//document.querySelector(".navbar").style.backgroundColor="black"
//document.querySelector(".side-navbar").style.backgroundColor="black"}
//
//function light()
//{
//document.querySelector("head").style.backgroundColor="white"
//document.querySelector("body").style.backgroundColor="white"
//document.querySelector(".navbar").style.backgroundColor="white"
//document.querySelector(".side-navbar").style.backgroundColor="white"}


//event.html:
//increment using inline events
let count=0;
function increment()
{
count++;
document.querySelector(".c").innerHTML=count
document.querySelector(".c").style.color="red"}

//decrement using inline events
function decrement()
{
if(count>0)
count--
document.querySelector(".c").innerHTML=count
document.querySelector(".c").style.color="blue"
}
function reset(){
count=0
document.querySelector(".c").innerHTML=count}

