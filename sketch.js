
function setup() {
  createCanvas(900, 900);
  background(0);

  stroke(255);
  strokeWeight(0.7);
  noFill();

  let grid = 10;
  let cell = width / grid;

  for (let x = 0; x < grid; x++) {
    for (let y = 0; y < grid; y++) {

      let px = x * cell;
      let py = y * cell;

      // Choose one of six geometric rules
      let direction = floor(random(6));

      // Number of lines in each pattern
      let amount = 10;

      for (let i = 2; i <= amount; i++) {

        let t = i / amount;

        if (direction == 0) {
          // Top to right: curved fan
          line(px + t * cell, py,
               px + cell, py + t * cell);

        } else if (direction == 1) {
          // Top to left: curved fan
          line(px + t * cell, py,
               px, py + t * cell);

        } else if (direction == 2) {
          // Bottom to right: curved fan
          line(px + t * cell, py + cell,
               px + cell, py + cell - t * cell);

        } else if (direction == 3) {
          // Left to bottom: curved fan
          line(px, py + t * cell,
               px + t * cell, py + cell);

        } else if (direction == 4) {
          // Parallel diagonal lines
          line(px + t * cell, py,
               px + (1 - t) * cell, py + cell);

        } else {
          // Horizontal and vertical lines
          line(px + t * cell, py,
               px + t * cell, py + cell);

          line(px, py + t * cell,
               px + cell, py + t * cell);
        }
      }
    }
  }
}


let grid = 10;
let cell;
let directions = [];

function setup() {
  createCanvas(900, 900);

  cell = width / grid;

  // Give every grid section a random pattern
  for (let x = 0; x < grid; x++) {
    directions[x] = [];

    for (let y = 0; y < grid; y++) {
      directions[x][y] = floor(random(6));
    }
  }

  drawArtwork();
}

function drawArtwork() {
  background(0);

  stroke(255);
  strokeWeight(0.7);
  noFill();

  for (let x = 0; x < grid; x++) {
    for (let y = 0; y < grid; y++) {

      let px = x * cell;
      let py = y * cell;

      let direction = directions[x][y];

      let amount = 10;

      for (let i = 2; i <= amount; i++) {

        let t = i / amount;

        if (direction == 0) {
          line(px + t * cell, py,
               px + cell, py + t * cell);

        } else if (direction == 1) {
          line(px + t * cell, py,
               px, py + t * cell);

        } else if (direction == 2) {
          line(px + t * cell, py + cell,
               px + cell, py + cell - t * cell);

        } else if (direction == 3) {
          line(px, py + t * cell,
               px + t * cell, py + cell);

        } else if (direction == 4) {
          line(px + t * cell, py,
               px + (1 - t) * cell, py + cell);

        } else {
          line(px + t * cell, py,
               px + t * cell, py + cell);

          line(px, py + t * cell,
               px + cell, py + t * cell);
        }
      }
    }
  }
}

function mousePressed() {

  let x = floor(mouseX / cell);
  let y = floor(mouseY / cell);

  if (x >= 0 && x < grid && y >= 0 && y < grid) {

    directions[x][y] = floor(random(6));

    drawArtwork();
  }
}
