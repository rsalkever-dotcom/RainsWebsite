let _friends3 = function (p) {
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

    oldFriend =  await p.loadImage("assets/friendsImgs/oldFriends3.jpg");
    newFriend =  await p.loadImage("assets/friendsImgs/newFriends3.jpeg");

  }

  p.mouseClicked = function() {
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
      clicked = true;
    }
  } 


  
  p.draw = function ()  {

    p.image(oldFriend, 0, 0, imgWidth, imgHeight);
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height){
      p.fill(146, 217, 224);
      p.rect(0, 0, imgWidth, imgHeight);
      p.textAlign(p.CENTER, p.CENTER);
      p.fill(0);
      p.text("While most people probably don't keep in\ncontact with all the people they met in middle school, I think it was\nespecially hard for me to keep friends\nover the last 7 years because of how much I moved around.", p.width/2, p.height/2)
    }    
    if (clicked == true) {
      p.image(newFriend, 0, 0, imgWidth, imgHeight);
      p.fill(0, 0, 0, 0);
      for (let y = 0;  y < p.height; y += squareDim) {
          for (let x = 0; x < p.width; x += squareDim) {
            if (x + y > times) {
              p.fill(146, 217, 224);
              p.noStroke();
              p.square(x, y, squareDim);
            }
        }
      }
      times += speed;
  }
  }
};



new p5(_friends3, "friends3")