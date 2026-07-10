//let image=document.querySelector(".img")
//image.addEventListener("mouseenter",function(){
//image.src="Tslogo.jpg"})
//
//image.addEventListener("mouseleave",function()
//{
//image.src="Tsimages.jpg"})


//let image=document.querySelector(".img")
//image.addEventListener("mousedown",function(){
//image.src="Tslogo.jpg"})
//
//image.addEventListener("mouseup",function()
//{
//image.src="Tsimages.jpg"})


let image=document.querySelector(".img")
image.addEventListener("mousemove",function(e){
let one=image.offsetWidth/2
if(e.offsetX > one){
image.src="Tsimages.jpg"
}
else
{
one.src="Tslogo.jpg"
}
})
image.addEventListener("mouseleave",function(){
image.src="Tslogo.jpg"
})

