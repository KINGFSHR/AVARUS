//Press a button to choose your path
//See the README file for more information

/* VARIABLES */
let enterButton;
let a1Button;
let a2Button;
let b1Button;
let b2Button;
let c1Button;
let c2Button;
let d1Button;
let d2Button;
let bg1
let copPlayer
let sign
let bg2
let badEnd
let bribe
let warehouse
let screen = 0;
let bg3
let bg4
let bg7

/* PRELOAD LOADS FILES */
function preload() {
  bg1 = loadImage("assets/bg1.png")
  copPlayer = loadImage("assets/Cop player (1).png")
  sign = loadImage("assets/sign.png")
  bg2 = loadImage("assets/bg2.png")
  apartment = loadImage('assets/Apartment.png')
  badEnd = loadImage("assets/endscreen.png")
  bribe = loadImage("assets/bribr (1).png")
  warehouse = loadImage('assets/wharehouse.png')
  bg3 = loadImage("assets/bg3.png")
  bg4 = loadImage("assets/bg4.png")
  bg7 = loadImage("assets/bg7.png")
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(600, 500);
  textAlign(CENTER);
  textSize(20);
  stroke(0)
  strokeWeight(2)

  // Set up the home screen
  background(bg1);
  image(copPlayer, -100, 50)
  image(sign, 300, 50, 300, 360)
  fill('lightblue')
  text(
    "Welcome to Avarus, a perilous city brimming with criminals. As \nan undercover officer, your survival hinges on making the right \nchoices. \nChoose wisely, or face the consequences...",
    width / 2,
    height / 2 - 185,
  );

  // Create buttons for all screens
  enterButton = new Sprite(width / 2, height / 2 + 100)
  a1Button = new Sprite(-50, -50)
  a2Button = new Sprite(-50, -50)
  b1Button = new Sprite(-100, -100)
  b2Button = new Sprite(-150, -150)
  c1Button = new Sprite(-200, -200)
  c2Button = new Sprite(-250, -250)
  d1Button = new Sprite(-300, -300)
  d2Button = new Sprite(-350, -350)
}

/* DRAW LOOP REPEATS */
function draw() {
  // Display enter button
  enterButton.w = 100
  enterButton.height = 50
  enterButton.collider = 'k'
  enterButton.text = 'Enter'
  enterButton.color = 'lightblue'

  print(screen);
  // Check enter button
  if (screen == 0) {
    if (enterButton.mouse.presses()) {
      print('pressed');
      showScreen1();
      screen = 1;
    }
  }
  if (screen == 1) {
    if (a1Button.mouse.presses()) {
      //Screen Two
      print('Display screen two');
      showScreen2();
      screen = 2;
    } else if (a2Button.mouse.presses()) {
      //Screen 5
      print('Display screen 5');
      showScreen5();
      screen = 5;
    }
  }
  if (screen == 2) {
    if (b1Button.mouse.presses()) {
      print('Display screen 3');
      showScreen3();
      screen = 3;
    } else if (b2Button.mouse.presses()) {
      print('Display screen 4');
      showScreen4();
      screen = 4;
    }
  }
  if (screen == 4) {
    if (c1Button.mouse.presses()) {
      print('Display screen 6');
      showScreen6();
      screen = 6;
    } else if (c2Button.mouse.presses()) {
      print('Display screen 7');
      showScreen7();
      screen = 7;
    }
  }
  if (screen == 3) {
    if (d1Button.mouse.presses()) {
      print('Display screen 8');
      showScreen8();
      screen = 8;
    } else if (d2Button.mouse.presses()) {
      print('Display screen 9');
      showScreen9();
      screen = 9;
    }
  }
}

/* FUNCTIONS TO DISPLAY SCREENS */
function showScreen1() {
  background(bg2);
  image(apartment, 0, 0, 270, 300)
  image(warehouse, 370, 0, 270, 300)
  text("You need to choose a base of operations.",
    width / 2, height / 2 - 50);
  enterButton.pos = { x: -100, y: -100 }

  // Add A1 button
  a1Button.pos = { x: width / 2 - 170, y: height / 2 + 100 }
  a1Button.w = 210;
  a1Button.height = 90;
  a1Button.collider = 'k';
  a1Button.text = 'An apartment building';
  a1Button.color = 'lightblue'
  // Add A2 button
  a2Button.pos = { x: width / 2 + 170, y: height / 2 + 100 }
  a2Button.w = 240;
  a2Button.height = 90;
  a2Button.collider = 'k';
  a2Button.text = 'An abandoned warehouse';
  a2Button.color = 'lightblue'
}
function showScreen2() {
  background(bribe)
  text('Its not the Ritz but it will do for now.  \nYour neighbours above appear to have ludicrous amounts of\n money. Suspicious for people who do not have jobs...', width / 2, height / 2 - 200)
  a1Button.pos = { x: -50, y: -50 }
  a2Button.pos = { x: -50, y: -50 }
  b1Button.pos = { x: width / 2 - 170, y: height / 2 + 100 }
  //B1 button
  b1Button.w = 150;
  b1Button.height = 90;
  b1Button.collider = 'k';
  b1Button.text = 'Investigate';
  b1Button.color = 'lightblue'
  //B2 button
  b2Button.pos = { x: width / 2 + 170, y: height / 2 + 100 }
  b2Button.w = 170
  b2Button.height = 90
  b2Button.collider = 'k'
  b2Button.text = 'Accept their Bribe'
  b2Button.color = 'lightblue'
}
function showScreen5() {
  background(badEnd)
  text('Turns out that warehouse was not so empty. \nIn fact it belonges to a territorial gang \nwho shot you on the spot.', width / 2, height / 2 - 50)
  a1Button.pos = { x: -50, y: -50 }
  a2Button.pos = { x: -50, y: -50 }
}
function showScreen3() {
  background(bg3)
  text('You discover your neighbours are undercover\n drug mules. You discover their hidden supply but \nyou are unsure of how to proceed...', width / 2, height / 2 - 50)
  b1Button.pos = { x: -150, y: -150 }
  b2Button.pos = { x: -150, y: -150 }
  //d1 button
  d1Button.pos = { x: width / 2 - 170, y: height / 2 + 100 }
  d1Button.w = 170;
  d1Button.height = 90;
  d1Button.collider = 'k';
  d1Button.text = 'Call for backup';
  d1Button.color = 'lightblue'
  //d2 button
  d2Button.pos = { x: width / 2 + 170, y: height / 2 + 100 }
  d2Button.w = 170;
  d2Button.height = 90;
  d2Button.collider = 'k';
  d2Button.text = 'Steal the evidence';
  d2Button.color = 'lightblue';
}
function showScreen4() {
  background(bg4);
  text('You discover your neighbours are undercover\n drug mules.Due to a lack of productivity you are assigned a\n Partner. The young officer becomes highly invested\n in the drug case. However the Gang superiors do not like that...', width / 2, height / 2 - 190);
  b1Button.pos = { x: -100, y: -100 }
  b2Button.pos = { x: -150, y: -150 }
  //C1 button
  c1Button.pos = { x: width / 2 - 170, y: height / 2 + 100 }
  c1Button.w = 170;
  c1Button.height = 90;
  c1Button.collider = 'k';
  c1Button.text = 'Disobey Gang';
  c1Button.color = 'lightblue'
  //C2 button
  c2Button.pos = { x: width / 2 + 170, y: height / 2 + 100 }
  c2Button.w = 170;
  c2Button.height = 90;
  c2Button.collider = 'k';
  c2Button.text = 'Betray Comrade';
  c2Button.color = 'lightblue';
}
function showScreen6() {
  background(badEnd);
  text('Enraged by your disloyalty, the Gang terminates you. Although,\n you were not strong enough before you are filled with hope\n for your partner who shall avenge you with justice.', width / 2, height / 2 - 50);
  c1Button.pos = { x: -200, y: -200 }
  c2Button.pos = { x: -250, y: -250 }
}
function showScreen7() {
  background(bg7);
  text('Through blind eyes and amassed bribes, you ascend\n to Chief of Police. Gang activity is at an all time high.\n You are haunted by your greed as well as your partner', width / 2, height / 2 - 50);
  c1Button.pos = { x: -200, y: -200 }
  c2Button.pos = { x: -250, y: -250 }
}

function showScreen8() {
  background(2, 71, 21);
  text('With the help of the police force the Gang\n has been dismantled but with the superiors on the \nloose. Well, you still have a job to do... ', width / 2, height / 2 - 50);
  d1Button.pos = { x: -300, y: -300 }
  d2Button.pos = { x: -350, y: -350 }
}
function showScreen9() {
  background(badEnd);
  text('Your Neighbours track you down to retrieve\n their stash and they are not happy...', width / 2, height / 2 - 50);
  d1Button.pos = { x: -300, y: -300 }
  d2Button.pos = { x: -350, y: -350 }
}