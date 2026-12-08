let stars = [];
const NUM_STARS = 50;

// The melting progress variable:
// 0 = Deep frozen night, 1 = Completely melted day
let meltFactor = 0;

function setup() {
  createCanvas(600, 600);
  
  // Use a loop to populate our stars array with random positions
  for (let i = 0; i < NUM_STARS; i++) {
    stars.push({
      x: random(width),
      y: random(height * 0.6),
      size: random(1, 4),
      brightness: random(150, 255)
    });
  }
}

function draw() {
  // 1. UPDATE MELTING STATE
  // If mouse is held down, melt towards 1. Otherwise, freeze back towards 0.
  if (mouseIsPressed) {
    meltFactor = lerp(meltFactor, 1.0, 0.05); // smoothly approach 1
  } else {
    meltFactor = lerp(meltFactor, 0.0, 0.05); // smoothly approach 0
  }

  // 2. BACKGROUND & SKY
  // Interpolate between night indigo and warm day sky
  let nightColor = colour(15, 23, 42);
  let dayColor = colour(135, 206, 235);
  let skyColor = lerpColour(nightColour, dayColour, meltFactor);
  background(skyColour);

  // 3. STARS (Only visible at night)
  // Fade stars out as meltFactor increases
  noStroke();
  fill(255, 255, 255, (1 - meltFactor) * 255);
  for (let i = 0; i < stars.length; i++) {
    circle(stars[i].x, stars[i].y, stars[i].size);
  }

  // 4. MOON & SUN (Opposite movements)
  // Moon sinks down as meltFactor increases
  let moonY = lerp(120, 300, meltFactor);
  fill(254, 243, 199, (1 - meltFactor) * 255);
  ellipse(480, moonY, 60, 60);
  fill(skyColor); // cut-out to make it a crescent
  ellipse(495, moonY - 5, 55, 55);

  // Sun rises up as meltFactor increases
  let sunY = lerp(300, 100, meltFactor);
  fill(253, 224, 71, meltFactor * 255);
  circle(480, sunY, 80);
  // Warm sun rays
  stroke(251, 146, 60, meltFactor * 200);
  strokeWeight(4);
  for (let a = 0; a < TWO_PI; a += PI / 6) {
    let x1 = 480 + cos(a) * 50;
    let y1 = sunY + sin(a) * 50;
    let x2 = 480 + cos(a) * 65;
    let y2 = sunY + sin(a) * 65;
    line(x1, y1, x2, y2);
  }
  noStroke();

  // 5. SNOW GROUND & MELT PUDDLE
  // White snow ground
  fill(240, 248, 255);
  rect(0, height * 0.75, width, height * 0.25);

  // Melting water puddle expanding outward
  let puddleWidth = lerp(0, 240, meltFactor);
  let puddleHeight = lerp(0, 35, meltFactor);
  fill(173, 216, 230, meltFactor * 180);
  ellipse(300, 465, puddleWidth, puddleHeight);

  // 6. DRAWING THE SNOWMAN (All vertical dimensions respond to meltFactor)
  let baseCenterY = 440;
  
  // Base segment (shrinks and flattens)
  let baseW = lerp(120, 160, meltFactor);
  let baseH = lerp(110, 40, meltFactor);
  let baseY = baseCenterY - baseH / 2;
  fill(255);
  ellipse(300, baseY, baseW, baseH);

  // Middle segment (sinks downward)
  let midW = lerp(90, 115, meltFactor);
  let midH = lerp(80, 25, meltFactor);
  let midY = baseY - baseH / 2 - midH / 2 + (meltFactor * 15);
  fill(250);
  ellipse(300, midY, midW, midH);

  // Head segment (shrinks and drops)
  let headW = lerp(65, 50, meltFactor);
  let headH = lerp(60, 20, meltFactor);
  let headY = midY - midH / 2 - headH / 2 + (meltFactor * 10);
  fill(245);
  ellipse(300, headY, headW, headH);

  // Coal buttons
  fill(30);
  if (meltFactor < 0.7) {
    circle(300, midY - 10, 8);
    circle(300, midY + 10, 8);
    circle(300, baseY, 10);
  }

  // Scarf (slumps as it melts)
  let scarfY = midY - midH / 2;
  fill(220, 38, 38); // Red scarf
  rect(300 - midW / 2 + 5, scarfY, midW - 10, 12, 5);
  rect(300 + 10, scarfY, 15, lerp(35, 12, meltFactor), 3);

  // Face (only visible while un-melted, sinks and deforms)
  let faceY = headY - 2;
  fill(30);
  // Eyes
  circle(300 - 12, faceY - 5, 6);
  circle(300 + 12, faceY - 5, 6);
  
  // Carrot nose (droops downward)
  fill(249, 115, 22);
  let noseTipY = faceY + lerp(2, 18, meltFactor);
  triangle(300, faceY, 300, faceY + 6, 300 + lerp(25, 15, meltFactor), noseTipY);

  // Coal smile
  fill(30);
  for (let i = -2; i <= 2; i++) {
    circle(300 + i * 5, faceY + 10 + (meltFactor * 2), 3);
  }

  // Stick arms (droop down as snowman melts)
  stroke(120, 75, 45);
  strokeWeight(4);
  let armDroop = lerp(-15, 30, meltFactor);
  // Left arm
  line(300 - midW / 2 + 5, midY, 300 - midW / 2 - 40, midY + armDroop);
  // Right arm
  line(300 + midW / 2 - 5, midY, 300 + midW / 2 + 40, midY + armDroop);

  // Top hat (tilts as head melts)
  noStroke();
  push();
  translate(300, headY - headH / 2);
  rotate(lerp(0, 0.25, meltFactor)); // Tilted angle
  fill(31, 41, 55);
  rect(-35, -2, 70, 6, 2); // Brim
  rect(-22, -35, 44, 33, 2); // Hat body
  fill(220, 38, 38);
  rect(-22, -8, 44, 6); // Hat band
  pop();

  // 7. INTERACTION TEXT
  textAlign(CENTER, CENTER);
  textFont("sans-serif");
  textSize(15);
  if (meltFactor < 0.2) {
    fill(255, 255, 255, 180);
    text("👇 CLICK & HOLD THE MOUSE TO MELT", width / 2, 50);
  } else if (meltFactor > 0.8) {
    fill(31, 41, 55, 180);
    text("RELEASE MOUSE TO FREEZE BACK", width / 2, 50);
  }
}
