let _friends6 = function (p) {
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

    oldFriend =  await p.loadImage("assets/friendsImgs/oldFriends6.jpg");
    newFriend =  await p.loadImage("assets/friendsImgs/newFriends6.jpeg");

  }

  p.mouseClicked = function() {
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
      clicked = true;
    }
  } 


  
  p.draw = function ()  {

    p.image(oldFriend, 0, 0, imgWidth, imgHeight);
    if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height){
      p.fill(240, 183, 113);
      p.rect(0, 0, imgWidth, imgHeight);
      p.textAlign(p.CENTER, p.CENTER);
      p.fill(0);
      p.text("I value these friendships so deeply.\nThese are people I have been friends with for years despite not having\nlived close to each other the majority of the time we've known each other.\nThese people have loved me no matter how much\nI've changed or how far away I am.\nThis is my concert buddy I met junior year of high school.\nLast summer the two of us waited in line\nfor over 10 hours to get Noah Kahan Fenway tickets.\nI think she's the only person I know who would do that with me.", p.width/2, p.height/2)
    }    
    if (clicked == true) {
      p.image(newFriend, 0, 0, imgWidth, imgHeight);
      p.fill(0, 0, 0, 0);
      for (let y = 0;  y < p.height; y += squareDim) {
          for (let x = 0; x < p.width; x += squareDim) {
            if (x + y > times) {
              p.fill(240, 183, 113);
              p.noStroke();
              p.square(x, y, squareDim);
            }
        }
      }
      times += speed;
  }
  }
};



new p5(_friends6, "friends6")