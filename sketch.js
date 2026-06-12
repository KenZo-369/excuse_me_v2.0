let excuses = [
"Sorry, I can't come.\nMy brain is updating.",
"Unavailable today.\nCurrently buffering emotionally.",
"I would love to join,\nbut my social battery is dead.",
"Sorry, I can't.\nI have to stare at the wall.",
"Not today.\nMy aura is under maintenance.",
"I can't make it.\nMy nervous system said no.",
"Sorry, I'm busy.\nOverthinking something from 2017.",
"I will not be attending.\nMy bed has legal custody.",
"Can't come.\nI'm emotionally in airplane mode.",
"Unfortunately no.\nI am fully booked by my own thoughts.",
"Sorry, I disappeared.\nI was recharging my personality.",
"Sorry, I can't come.\nMy motivation left without me.",
"Unavailable tonight.\nMy personality is loading slowly.",
"I would love to join,\nbut my soul has low battery.",
"Sorry, I can't.\nI am currently being a blanket burrito.",
"I can't make it.\nMy brain opened too many tabs.",
"I will not be attending.\nMy couch filed a claim on me.",
"Can't come.\nI'm spiritually offline right now.",
"Unfortunately no.\nMy energy budget has been rejected.",
"Sorry, I vanished.\nI was buffering in real life.",
"I would love to,\nbut my comfort zone said absolutely not.",
"Unavailable today.\nMy nervous system needs a vacation.",
"I would join,\nbut my anxiety already RSVP'd no.",
"Sorry, I can't.\nI have plans with my ceiling.",
"Not today.\nMy vibes are under construction.",
"I can't make it.\nMy emotional Wi-Fi is unstable.",
"Sorry, I'm busy.\nRecovering from existing in public.",
"I will not be attending.\nMy bed and I are in negotiations.",
"Can't come.\nI'm socially out of stock.",
"Unfortunately no.\nMy brain is in power-saving mode.",
"Sorry, I disappeared.\nI was rebooting my will to live.",
"I would join,\nbut my mood is in airplane mode.",
"Not today.\nMy aura needs a software update.",
"I can't make it.\nMy sanity is on a lunch break.",
"Sorry, I'm busy.\nCreating imaginary problems.",
"I will not be attending.\nMy pajamas made other plans.",
"Can't come.\nI'm mentally in a loading screen.",
"Unfortunately no.\nMy enthusiasm has left the chat.",
"Sorry, I disappeared.\nI was charging my human battery.",
"I would love to,\nbut my brain said: let's not.",
"I would love to,\nbut I already imagined going and got tired.",
"I can't make it.\nMy social battery is running on 2%.",
"Sorry, I'm out.\nMy brain requested emergency maintenance.",
"Not today.\nMy personality is still loading.",
"I would come,\nbut my blanket has legal custody of me.",
"Unfortunately no.\nMy motivation walked into the ocean.",
"Can't make it.\nMy feelings are in airplane mode.",
"Unavailable.\nMy inner peace is buffering.",
"Not coming today.\nMy energy has been discontinued.",
"Sorry, I'm busy.\nStaring at a wall with purpose.",
"I can't make it.\nMy willpower is out of office.",
"Can't come.\nMy body clock filed a complaint.",
"I would love to,\nbut my nervous system said be serious.",
"Not today.\nMy mental tabs crashed.",
"Sorry, I'm unavailable.\nMy couch accepted my application.",
"I can't make it.\nMy dopamine is on strike.",
"Unfortunately no.\nMy vibes are in witness protection.",
"Can't come.\nI'm emotionally doing a system update.",
"Sorry, I vanished.\nI was downloading one single thought.",
"I would join,\nbut my comfort zone locked the door.",
"Not today.\nMy aura has low storage.",
"I can't make it.\nMy brain is giving 404 error.",
"Sorry, I'm busy.\nPracticing being a mysterious indoor person.",
"Unfortunately no.\nMy sparkle has left the building.",
"Can't come.\nMy social skills are under review.",
"I would love to,\nbut my bed made a very strong argument.",
"Not today.\nMy energy is still in beta.",
"Sorry, I disappeared.\nI was buffering between emotions.",
"I can't make it.\nMy inner child needs snacks and silence.",
"Unfortunately no.\nMy charisma is updating very slowly.",
"Can't come.\nMy brain is in do-not-disturb mode.",
"I would join,\nbut my anxiety brought a PowerPoint.",
"Not today.\nMy peace is on airplane mode.",
"Sorry, I'm busy.\nBecoming one with the furniture.",
"I can't make it.\nMy enthusiasm expired yesterday.",
"Unfortunately no.\nMy nervous system has left the group chat.",
"Can't come.\nI'm spiritually in low-power mode.",
"I would love to,\nbut my social battery is fake charging.",
"Not today.\nMy mood is wearing sweatpants.",
"Sorry, I vanished.\nMy brain needed a factory reset.",
"I can't make it.\nMy thoughts are buffering in 144p.",
"Unfortunately no.\nMy energy receipt was declined.",
"Can't come.\nMy soul is taking a personal day.",
"I would join,\nbut my brain said unsubscribe.",
"Not today.\nMy vibes are still in customs.",
"I can't make it.\nMy emotional support hoodie has plans.",
"Unfortunately no.\nMy brain has entered witness protection."
];

let memes = [];

let excuse;
let meme;
let bg;

let fontSize = 36;
let memeW = 210;
let memeH = 150;

let colorMenu;
let fontMenu;
let memeMenu;
let inputBox;

let colors = {
"Random": null,
"Pink": [255, 210, 230],
"Red": [255, 170, 170],
"Orange": [255, 225, 190],
"Peach": [255, 220, 200],
"Yellow": [255, 245, 180],
"Lemon": [255, 255, 170],
"Mint": [200, 255, 230],
"Green": [215, 255, 220],
"Sky Blue": [190, 230, 255],
"Blue": [210, 230, 255],
"Purple": [230, 215, 255],
"Beige": [240, 225, 200],
"Grey": [225, 225, 225],
"White": [255, 255, 255]
};

let fontSizes = {
"Small": 28,
"Medium": 36,
"Large": 42,
"Extra Large": 48
};

let memeSizes = {
"Small": [160, 115],
"Medium": [210, 150],
"Large": [260, 185],
"Extra Large": [310, 220]
};

function preload() {
for (let i = 1; i <= 40; i++) {
memes.push(loadImage("memes/foto" + i + ".jpg"));
}
}

function setup() {
select("body").style("background", "black");

createCanvas(420, 560);

let box = createDiv();
box.position(450, 10);
box.size(270, 590);
box.style("border", "4px solid black");
box.style("padding", "20px");
box.style("background", "white");
box.style("box-sizing", "border-box");

makeButton("RANDOM EXCUSE", box, newPoster);
makeButton("SAVE", box, savePoster);

makeText("BACKGROUND COLOR:", box);
colorMenu = makeMenu(Object.keys(colors), box, changeColor);

makeText("EXCUSE FONT SIZE:", box);
fontMenu = makeMenu(Object.keys(fontSizes), box, changeFontSize);
fontMenu.selected("Medium");

makeButton("RANDOM NEW MEME", box, changeMeme);

makeText("MEME SIZE:", box);
memeMenu = makeMenu(Object.keys(memeSizes), box, changeMemeSize);
memeMenu.selected("Medium");

makeText("WRITE YOUR OWN EXCUSE:", box);
inputBox = createElement("textarea");
inputBox.parent(box);
inputBox.attribute("placeholder", "TYPE YOUR EXCUSE HERE...");
inputBox.style("height", "65px");
inputBox.style("resize", "none");
inputStyle(inputBox);

makeButton("CREATE MY EXCUSE", box, ownExcuse);

newPoster();
}

function draw() {
background(bg);

noFill();
stroke(0);
strokeWeight(4);
rect(2, 2, width - 4, height - 4);

noStroke();
fill(0);
textAlign(CENTER, CENTER);
textFont("Impact");
textSize(fontSize);
textLeading(fontSize + 6);
text(excuse.toUpperCase(), 30, 5, 360, 190);

imageMode(CENTER);
image(meme, width / 2, 285, memeW, memeH);

textFont("Helvetica");
textSize(11);
text("VISUAL EVIDENCE OF EMOTIONAL UNAVAILABILITY", width / 2, 410);

push();
translate(width / 2, 472.5);
noFill();
stroke(0);
strokeWeight(3);
rectMode(CENTER);
rect(0, 0, 260, 70);

noStroke();
fill(0);
textFont("Impact");
textSize(20);
textLeading(22);
text("APPROVED BY\nYOUR GOVERNMENT.", 0, 0);
pop();

rectMode(CORNER);
noStroke();
fill(0);
textFont("Helvetica");
textSize(12);
text("THIS EXCUSE HAS BEEN GENERATED WITH LOVE.", width / 2, 535);
}

function newPoster() {
excuse = random(excuses);
meme = random(memes);
changeColor();
}

function ownExcuse() {
if (inputBox.value() != "") {
excuse = inputBox.value();
meme = random(memes);
changeColor();
}
}

function changeMeme() {
meme = random(memes);
}

function changeColor() {
let name = colorMenu.value();

if (name == "Random") {
bg = color(random(200, 255), random(200, 255), random(200, 255));
} else {
bg = color(colors[name]);
}
}

function changeFontSize() {
fontSize = fontSizes[fontMenu.value()];
}

function changeMemeSize() {
let size = memeSizes[memeMenu.value()];
memeW = size[0];
memeH = size[1];
}

function savePoster() {
saveCanvas("excuse_me_pls", "png");
}

function makeButton(words, parentBox, action) {
let button = createButton(words);
button.parent(parentBox);
button.mousePressed(action);
buttonStyle(button);
}

function makeMenu(options, parentBox, action) {
let menu = createSelect();
menu.parent(parentBox);

for (let option of options) {
menu.option(option);
}

menu.changed(action);
inputStyle(menu);

return menu;
}

function makeText(words, parentBox) {
let label = createDiv(words);
label.parent(parentBox);
label.style("font-family", "Helvetica");
label.style("font-size", "13px");
label.style("font-weight", "bold");
label.style("margin-top", "12px");
}

function buttonStyle(button) {
button.style("width", "100%");
button.style("margin-bottom", "10px");
button.style("padding", "11px");
button.style("border", "3px solid black");
button.style("background", "white");
button.style("font-family", "Helvetica");
button.style("font-size", "14px");
button.style("font-weight", "bold");
button.style("cursor", "pointer");
}

function inputStyle(input) {
input.style("width", "100%");
input.style("margin-bottom", "10px");
input.style("padding", "9px");
input.style("border", "3px solid black");
input.style("box-sizing", "border-box");
input.style("background", "white");
input.style("font-family", "Helvetica");
input.style("font-size", "14px");
}