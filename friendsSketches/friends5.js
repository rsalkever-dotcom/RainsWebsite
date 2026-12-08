let _friends5 = function (p) {
  let newFriend;
  let oldFriend;
  let clicked = false;
  let squareDim = 5;
  let times = 0;
  let speed = 20;
  let imgWidth = 400;
  let imgHeight = imgWidth*1.42;

  p.setup =  async function () {

    p.createCanvas(imgWidth, imgHeight);

    oldFriend =  await p.loadImage("assets/friendsImgs/oldFriends5.jpg");
    newFriend =  await p.loadImage("assets/friendsImgs/newFriends5.JPG");

  }

  p.mouseClicked = function() {
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
      clicked = true;
    }
  } 


  
  p.draw = function ()  {

    p.image(oldFriend, 0, 0, imgWidth, imgHeight);
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height){
      p.fill(230, 208, 131);
      p.rect(0, 0, imgWidth, imgHeight);
      p.textAlign(p.CENTER, p.CENTER);
      p.fill(0);
      p.text("But now I see the beauty in it.\nI left almost every place with at least one person who I am able to stay\nfriends with even if we live across the country from each other\nor don't talk for months.\nLike this girl. I met her in sophomore year of high school\n and she lives in London now but whenever we can\nwe both go out of way to see each other.", p.width/2, p.height/2)
    }    
    if (clicked == true) {
      p.image(newFriend, 0, 0, imgWidth, imgHeight);
      p.fill(0, 0, 0, 0);
      for (let y = 0;  y < p.height; y += squareDim) {
          for (let x = 0; x < p.width; x += squareDim) {
            if (x + y > times) {
              p.fill(230, 208, 131);
              p.noStroke();
              p.square(x, y, squareDim);
            }
        }
      }
      times += speed;
  }
  }
};



new p5(_friends5, "friends5")