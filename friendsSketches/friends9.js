let _friends9 = function (p) {
  let newFriend;
  let oldFriend;
  let clicked = false;
  let squareDim = 5;
  let times = 0;
  let speed = 20;
  let imgWidth = 400;
  let imgHeight = imgWidth*1.33;

  p.setup =  async function () {

    p.createCanvas(imgWidth, imgHeight);

    oldFriend =  await p.loadImage("assets/friendsImgs/oldFriends9.jpg");
    newFriend =  await p.loadImage("assets/friendsImgs/newFriends9.jpeg");

  }

  p.mouseClicked = function() {
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
      clicked = true;
    }
  } 


  
  p.draw = function ()  {

    p.image(oldFriend, 0, 0, imgWidth, imgHeight);
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height){
      p.fill(242, 153, 233);
      p.rect(0, 0, imgWidth, imgHeight);
      p.textAlign(p.CENTER, p.CENTER);
      p.fill(0);
      p.text('This girl and I went to school together for only about a semester.\nI live on the east coast and go to school on the west coast and she\nis the exact opposite so there are rarely times where we are less\nthan 3,000 miles apart. We are also both terrible texters\nand will often forget to reply to each other for days at a time.\nDespite all that, she is my best friend and\nevery time we see each other is a gift.', p.width/2, p.height/2)
    }    
    if (clicked == true) {
      p.image(newFriend, 0, 0, imgWidth, imgHeight);
      p.fill(0, 0, 0, 0);
      for (let y = 0;  y < p.height; y += squareDim) {
          for (let x = 0; x < p.width; x += squareDim) {
            if (x + y > times) {
              p.fill(242, 153, 233);
              p.noStroke();
              p.square(x, y, squareDim);
            }
        }
      }
      times += speed;
  }
  }
};



new p5(_friends9, "friends9")