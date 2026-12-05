/**
 * Week 9 - Data
 * Luciana Garcia Cadillo
 * 
 * 
 */

"use strict";


let flowerOne = {
    x : 100,
    width : 20,
    height : 150,
    y : 500 - 150,
    petal_width : 75,
    fillStem: 'DarkMagenta',
    strokePetal : 'DarkTurquoise',
    fillPetal: 'HotPink'

}

let flowerTwo = {
    x : 200,
    width : 20,
    height : 80,
    y : 500 - 80,
    petal_width : 75,
    fillStem: 'DarkMagenta',
    strokePetal : 'DarkTurquoise',
    fillPetal: 'HotPink'

}

let flowerThree = {
    x : 350,
    width : 20,
    height : 120,
    y : 500 - 120,
    petal_width : 75,
    fillStem: 'DarkMagenta',
    strokePetal : 'DarkTurquoise',
    fillPetal: 'HotPink'

}




function setup() {
    createCanvas(500, 500);

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background('Dodgerblue')
    
//stem
push();
noStroke();
fill(flowerOne, fillStem);
rect(flowerOne.x, flowerOne.y, flowerOne.width, flowerOne.height);
pop();
//petal
push();
stroke(flowerOne.strokePetal);
fill('DeepPink');
ellipse(flowerOne.x + flowerOne.widht/2, 
    flowerOne.y- ,
    f1_petal_width)
pop();

//stem
push();
noStroke();
fill('DarkMagenta');
rect(x_f2, y_f2, f2_width, f2_height);
pop();
//petal
push();
stroke('DarkTurquoise');
fill('DeepPink');
ellipse(x_f2+f2_width/2, 
    y_f2-f2_petal_width/2,
    f2_petal_width)
pop();

}








//Welcome to UNQUALIFIED 
//By Luciana Garcia Cadillo

//An interactive collage game where player catch and assemble falling body parts to create a "human"

"use strict";

//arrays to store the images 
let heads = [];
let chest = [];
let legs = [];

let headX = [];
let headY = [];

let chestX = [];
let chestY = [];

let legsX = [];
let legsY = [];

let assemblyCard;
let cardWidth = 500;
let cardHeight;
let cardX;
let cardY;

let assembledHeadHeight = 100;
let assembledChestHeight = 160;
let assembledLegsHeight = 200;

//stores the image that the user catches 
let selectedImage= null;
// this will help identify and manipulate the coordinates in the arrays
let selectedIndex= null; 
//identifies which categorythe caught image belongs to 
let selectedCategory= null;

//this is to store the distance between the mouse and the images corner
let offsetX = 0;
let offsetY = 0;

//stores the body parts that has been succesfully placed inside the card 
let assembledHead= null;
let assembledChest= null;
let assembledLegs= null;

let fontJim; 
//this controls the transparency of the prompt
let promptAlpha = 255;
//track wheter the user hast started the game 
let gameStarted = false;

//stotes the json files
let descriptionsData;
let moodsData;

//stores the randomly selected words
let selectedDescription;
let selectedMood;

//this will track whether the character as been completed
let gameCompleted = false;
let gameRestarting = false;

//this controls the horizontal movement of the portrait 
let cardOffset = 0;
//fade in of outcome
let outcomeAlpha = 0;

//dimensions and position of the relay button
let replayWidth = 300;
let replayHeight = 50;
let replayX;
let replayY;

//this store the doors imgs
let door1;
let door2;

//controls the horizontal movement of the doors 
let doorOffset = 0;

//tracks the state of the opening animation 
let doorsOpening = false;
let doorsOpened = false;

let cursorImg;

let backgroundImg;




//load all images before the sketch starts 
function preload() {

    
    //load the 6 head images in random starting position
    for (let i = 1; i<=6; i++){
        heads.push(loadImage("assets/images/head/head" + i + ".png"));
        chest.push(loadImage("assets/images/chest/torso" + i + ".png"
        ));
    }

    //load the 7 legs images 
    for (let i = 1; i <= 7; i++){
        legs.push (loadImage("assets/images/legs/leg" + i + ".png"));
    }

    assemblyCard = loadImage("assets/images/canvas/frame.png");


    fontJim = loadFont("assets/fonts/Lacquer-Regular.ttf");

    //load the json files befor the game starts 
    descriptionsData = loadJSON("assets/data/descriptions.json");
    moodsData = loadJSON("assets/data/moods.json");

    //load door images 
    door1 = loadImage("assets/images/doors/door1.png");
    door2 = loadImage("assets/images/doors/door2.png");

    cursorImg = loadImage("assets/images/cursor/curss.png");
    backgroundImg = loadImage("assets/images/background/background.png");
}


function setup() {
    createCanvas(windowWidth, windowHeight);

    randomPositions();

    noCursor();

}

function randomPositions(){
    //loop + array- random starting position 
    for (let i = 0; i < heads.length; i++) {
        headX[i] = randomSideX();
        headY[i] = random(-height, 0);
    }

    for (let i = 0; i < chest.length; i++) {
        chestX[i] = randomSideX();
        chestY[i] = random(-height, 0);
    }

    for (let i = 0; i < legs.length; i++) {
        legsX[i] = randomSideX();
        legsY[i] = random(-height, 0);
    }
}


function draw() {
    background('Dodgerblue');

    displayBackground();

    //calculate the proportinal height of the tarot card/ now frame
    cardHeight = cardWidth * assemblyCard.height / assemblyCard.width;

    
    //move the portrait to the left when assembled completed
    //move 5 pixels per frame with a limit of 18% of the canvas width
    if (gameRestarting === true) {
        cardOffset = max(cardOffset - 5, 0);

        if (cardOffset === 0) {
            resetGame();
            gameRestarting = false;
        }
    }   
     else if (gameCompleted === true) {
        cardOffset = min(cardOffset + 5, width * 0.18);
    }              
    //min() prevents the frame from moving too far

     //position to center the tarot card
    cardX = (width -  cardWidth) / 2 - cardOffset;
    cardY = (height - cardHeight) / 2;

    //display the card
    image(assemblyCard, cardX, cardY, cardWidth, cardHeight);

   
    let assembledHeadWidth = 110;
    let assembledChestWidth = 150;
    let assembledLegsWidth = 140;
    

    
    if (assembledHead !== null) {
        
        assembledHeadWidth = assembledHeadHeight * assembledHead.width / assembledHead.height;
    }

    if (assembledChest !== null) {
        
        assembledChestWidth = assembledChestHeight * assembledChest.width / assembledChest.height;
    }
    

    if (assembledLegs !== null) {
    
        assembledLegsWidth = assembledLegsHeight * assembledLegs.width / assembledLegs.height;
    }

    //vertical position of each assembled body part 
    let assembledHeadY = cardY + cardHeight * 0.16;
    let assembledChestY = assembledHeadY + assembledHeadHeight - 35;
    let assembledLegsY = assembledChestY + assembledChestHeight - 40; 

    //display the assembled images

    if (assembledLegs !== null) {
        let assembledX = cardX + (cardWidth - assembledLegsWidth) / 2;

        image(assembledLegs, assembledX, assembledLegsY, assembledLegsWidth, assembledLegsHeight);
    }

    if (assembledChest !== null) {
        let assembledX = cardX + (cardWidth - assembledChestWidth) / 2;

        image(assembledChest, assembledX, assembledChestY, assembledChestWidth, assembledChestHeight);
    }


    if (assembledHead !== null) {
        let assembledX = cardX + (cardWidth - assembledHeadWidth) / 2;

        image(assembledHead, assembledX, assembledHeadY, assembledHeadWidth, assembledHeadHeight);
    }

    //display falling images only while the game is active
    if (gameCompleted === false){

    // the images only start falling once the doors are fully open 
    if (doorsOpened === true){
     //function calls
    fallingImages(heads, headX, headY, assembledHead, 2);
    fallingImages(chest, chestX, chestY, assembledChest, 4);
    fallingImages(legs, legsX, legsY, assembledLegs,3);
    }

    displayPrompt();
    }

    //display the label once the assemble is completed 
    else if (gameRestarting === false) {

        displayOutcome();

        if (outcomeAlpha === 255){
            displayReplayButton();
        }
       
    }

    if (doorsOpened === false) {
        displayDoors();
    }

    let cursorWidth = 20;
    let cursorHeight = cursorWidth * cursorImg.height / cursorImg.width;

    image(cursorImg, mouseX, mouseY, cursorWidth, cursorHeight);

}

//"fallingImages()"- one reusable function. displays and moves the images (using parameneters)
function fallingImages(images, positionX, positionY, assembledImage, speed) {

    for(let i = 0; i < images.length; i++) {

    //skip the assembled image complitely
    if (images[i] === assembledImage) {
        continue;
    }

    //set the head w nd calculate it proportional height
    let imageWidth = 120;
    let imageHeight = imageWidth * images[i].height / images[i].width;

    //display without stretching it 
    image(images[i], positionX[i], positionY[i], imageWidth, imageHeight);

    //if the image is held, skip its falling movement
    if (images[i] === selectedImage) {
        continue;
    }

    //keep the head falling until it passes the bottom 
    if (positionY[i] < height) {
        
        positionY[i] = positionY[i] + speed;
    }

    else {

        //this resets the head above the canvas 
        positionY[i] = -imageHeight;

        //here is the randomness: choose a new horizontal position
        positionX[i] = randomSideX();

    }
  }

}


//place the images on the sides/ outside the canvas
function randomSideX() {

  
    let cardX = (width - cardWidth) / 2;

    let imageWidth = 120;

    if (random(0, 1)< 0.5) {

        //left side 
        return random(0, cardX - imageWidth);

    }

    else{

        //right side 
        return random(cardX + cardWidth, width - imageWidth)
    }
}


function mousePressed() {

    //activate the opening animation
    if (doorsOpened === false){
        doorsOpening = true;
        return;
    }

    if(gameCompleted === true){

        //collision detection between the mouse and the replay button 
        if (
            outcomeAlpha === 255 &&
            mouseX > replayX &&
            mouseX < replayX + replayWidth &&
            mouseY > replayY &&
            mouseY < replayY + replayHeight
        ){
            gameRestarting = true;
        }

        return;
    }

    if (catchImage(legs, legsX, legsY, assembledLegs, "legs")){
        return;
    }

    if(catchImage(chest, chestX, chestY, assembledChest, "chest")){
        return;
    }

    if(catchImage(heads, headX, headY, assembledHead, "head")){
        return;
    }

}


  function mouseDragged() {

    //this checks if the user has caught a head 
    if (selectedIndex !== null) {
    
    
        if (selectedCategory === "head"){
        //update the position of the selected head 
        // the original distance between the mouse and the image 
        headX[selectedIndex] = mouseX - offsetX;
        headY[selectedIndex] = mouseY - offsetY;
        }

        else if (selectedCategory === "chest"){
        //update the position of the selected head 
        // the original distance between the mouse and the image 
        chestX[selectedIndex] = mouseX - offsetX;
        chestY[selectedIndex] = mouseY - offsetY;
        }

        else if (selectedCategory === "legs"){
        //update the position of the selected head 
        // the original distance between the mouse and the image 
        legsX[selectedIndex] = mouseX - offsetX;
        legsY[selectedIndex] = mouseY - offsetY;
        }
        
    }
        
}

function mouseReleased() {

    //check if the user was holding the head 
    if (selectedIndex !== null){

        //collision detection between the mouse and the card 
        if (
            mouseX > cardX &&
            mouseX < cardX + cardWidth &&
            mouseY > cardY &&
            mouseY < cardY + cardHeight
        ){
            if(selectedCategory === "head") {
            //store the selected head as pard of the assembled character
            assembledHead = selectedImage;
            }

            else if (selectedCategory === "chest"){
                assembledChest = selectedImage;
            }

            else if(selectedCategory === "legs"){
                assembledLegs = selectedImage; 
            }

            //verify which body part was succesfully assembled 
            console.log("successful drop:", selectedCategory);
            checkCompletion();
            
        }

        else{
            console.log("unsuccesful drop");
        }

        //clear the selection so the image can fall again
        selectedImage = null;
        selectedIndex = null;
        selectedCategory = null;
    }
}

function catchImage(images, positionX, positionY, assembledImage, category) {

    for (let i = 0; i < images. length; i++) {

        if (images[i] === assembledImage){
            continue;
        }

        //calculate the dimensions of each falling head
        let imageWidth = 120;
        let imageHeight = imageWidth * images[i]. height / images[i].width;

        //collision detection between the mouse and the image 
        if (
            mouseX > positionX[i] &&
            mouseX < positionX[i] + imageWidth &&
            mouseY > positionY[i] &&
            mouseY < positionY[i] + imageHeight
        ) {
         
         selectedImage = images[i];
         selectedIndex = i;
         selectedCategory = category;

         gameStarted = true;

         //calculate where inside the image the user is clicking
         offsetX = mouseX - positionX[i];
         offsetY = mouseY - positionY[i];

         console.log("selected Category:", selectedCategory)
         console.log("selected Index", selectedIndex)

         //indicate that an image was successfully caught 
         return true;

        
        }

  }

  return false; 

}

function displayPrompt() {

    //gradually fade the prompt once the game starts
    if (gameStarted === true && promptAlpha > 0){
        //fading animation
        promptAlpha = max(0, promptAlpha - 3)
    }


    push();
    fill(0, promptAlpha);
    textFont(fontJim)
    textSize(19);
    textAlign(CENTER, CENTER);
    text(
        "Build a human. \nTry not to dissapoint society.",
        cardX + cardWidth / 2,
        cardY + cardHeight / 2,
        
    );
    pop();
}

function checkCompletion() {

    if (
        assembledHead !== null &&
        assembledChest !== null &&
        assembledLegs !== null &&
        gameCompleted === false
    ){

        selectedDescription = random(descriptionsData.descriptions);
        selectedMood = random(moodsData.moods);
        
        gameCompleted = true;

        console.log("Character completed!");
        console.log(selectedDescription + " & " + selectedMood);
    }
}

function displayOutcome() {

    let labelX = width * 0.75;
    let labelY = height / 2;
     
    //starts fading in the label once the assemble is completed 
    if (cardOffset >= width * 0.18) {
        //tis will increase the opacity gradually without exceeding 255
        outcomeAlpha = min(outcomeAlpha + 20, 255)
    }

    push();
    fill(0, outcomeAlpha);
    textFont(fontJim)
    textAlign(CENTER, CENTER);
    //title of the portrait
    textSize(65);
    text("Portrait of a 'Human'", labelX, labelY - 80);
    //combines the two random seleted words
    textSize(52);
    text(selectedDescription + " & " + selectedMood, labelX, labelY);
    //just additional info abt the assembled piece 
    textSize(32);
    text("Mixed media, questionable decisions.", labelX, labelY + 60);
    text("2026", labelX, labelY + 90)
    pop();
}
    
function displayReplayButton(){

    replayX = width * 0.75 - replayWidth / 2;
    replayY = height / 2 + 150;

    push();

    fill(255,245,220);
    stroke(0);
    strokeWeight(2);
    rect(replayX, replayY, replayWidth, replayHeight);

    noStroke();
    fill(0);
    textFont(fontJim);
    textSize(20);
    textAlign(CENTER,CENTER);
    
    text(
        "Attempt humanity again",
        replayX + replayWidth / 2,
        replayY + replayHeight / 2
    );
    pop();
}

function resetGame() {

    //removes the assembled charecter 
    assembledHead = null;
    assembledChest = null;
    assembledLegs = null;

    //resets the game 
    gameStarted = false;
    gameCompleted = false;

    //resets the animation
    cardOffset = 0;
    promptAlpha = 255;
    outcomeAlpha = 0;

    //redistributes the images
    randomPositions();
}
function displayDoors(){

    let doorScale = max(
        (width/2) / door1.width,
        height / door1.height
    );

    let doorWidth = door1.width * doorScale;
    let doorHeight = door1.height * doorScale;

    let doorY = (height - doorHeight) / 2;

    //move the doors once the opening animation activated
    if (doorsOpening === true){
        doorOffset = min (doorOffset + 6, width / 2);

        //this checks whether the doors have completely opened 
        if (doorOffset >= width / 2){
            doorsOpened = true;
        }
    }

    image(door1, width / 2 - doorWidth -  doorOffset, doorY, doorWidth, doorHeight);
    image(door2, width / 2 + doorOffset, doorY, doorWidth, doorHeight)
}

function displayBackground() {

    let bgScale = max(
        width / backgroundImg.width,
        height / backgroundImg.height
    );

    let bgWidth = backgroundImg.width * bgScale;
    let bgHeight = backgroundImg.height * bgScale;

    let bgX = (width - bgWidth) / 2;
    let bgY = (height - bgHeight) / 2;

    image(backgroundImg, bgX, bgY, bgWidth, bgHeight);
}