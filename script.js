let recipeObj = {
    title: "Tomato Pasta",
    imgSrc: "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/recipe-img.png",
    ingredients: ["Pasta", "Oil", "Onions", "Salt", "Tomato Pasta Sauce", "Cheese"]
};

// **********Creating Heading********************* 
let mainHeadingElement = document.getElementById("mainHeading");
mainHeadingElement.textContent = recipeObj["title"];
console.log(mainHeadingElement);

// ********** creating Pasta Image ****************
let imageElement = document.getElementById("image");
imageElement.src = recipeObj.imgSrc;


// ******************* ul *************************
let listingElements = document.getElementById("listing");

// *********** Listing Items ****************
for (let eachItem of recipeObj.ingredients) {
    let listItemsElements = document.createElement("li");
    listItemsElements.textContent = eachItem;
    listItemsElements.classList.add("text");
    listingElements.appendChild(listItemsElements);
}