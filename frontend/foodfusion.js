const hamburger = document.querySelector("#menu-toggle");
const navigations = document.querySelector(".header__nav");
hamburger.addEventListener("click",() => {
        navigations.classList.toggle("show-links");
        console.log("just clicked")
    });

let foodtext=document.querySelector(".admin__food--name");
let pricetext=document.querySelector(".admin__food--price");
let food =document.querySelector(".food--type");
let price = document.querySelector(".food--price")
let edit = document.querySelector(".edit__btn");
let wipe = document.querySelector(".delete__btn");

let add =document.querySelector(".add");
add.addEventListener("click",(e) => {
    e.preventDefault();
    food.value;
    price.value;
    foodtext.append(food.value)
    pricetext.append(price.value)
    price.value="";
    food.value="";
})
wipe.addEventListener("click",() => {
    
    foodtext.textContent="";
    pricetext.textContent="";
})

const sidebarItems = document.querySelectorAll(".admin__sidebar li[data-target]");
const sections = document.querySelectorAll(".admin__section");

sidebarItems.forEach(item => {
    item.addEventListener("click", () => {

        sidebarItems.forEach(li=>li.classList.remove("active"))
        sections.forEach(section=>section.classList.remove("active"))

        item.classList.add("active")

        const targetId= item.dataset.target
        document.getElementById(targetId).classList.add("active")
    });
})