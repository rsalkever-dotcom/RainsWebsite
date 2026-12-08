let _friends8 = function (p) {
  let newFriend;
  let oldFriend;
  let clicked = false;
  let squareDim = 5;
  let times = 0;
  let speed = 20;
  let imgWidth = 400;
  let imgHeight = imgWidth;

  p.setup =  async function () {

    p.createCanvas(imgWidth, imgHeight);

    oldFriend =  await p.loadImage("assets/friendsImgs/oldFriends8.jpg");
    newFriend =  await p.loadImage("assets/friendsImgs/newFriends8.JPG");

  }

  p.mouseClicked = function() {
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
      clicked = true;
    }
  } 


  
  p.draw = function ()  {

    p.image(oldFriend, 0, 0, imgWidth, imgHeight);
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height){
      p.fill(110, 228, 235);
      p.rect(0, 0, imgWidth, imgHeight);
      p.textAlign(p.CENTER, p.CENTER);
      p.fill(0);
      p.text('I met this girl at the same summer camp.\nLast summer she gave me a painting she made of the two of us.\nIt is one of my most prized possesions.', p.width/2, p.height/2)
    }    
    if (clicked == true) {
      p.image(newFriend, 0, 0, imgWidth, imgHeight);
      p.fill(0, 0, 0, 0);
      for (let y = 0;  y < p.height; y += squareDim) {
          for (let x = 0; x < p.width; x += squareDim) {
            if (x + y > times) {
              p.fill(110, 228, 235);
              p.noStroke();
              p.square(x, y, squareDim);
            }
        }
      }
      times += speed;
  }
  }
};



new p5(_friends8, "friends8")