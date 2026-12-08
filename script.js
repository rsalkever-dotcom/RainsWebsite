
let currentScore = 0;
let scoreBox = document.getElementById("scoreBox");
let total;
let updateLink;

let update = document.getElementById("update");
update.style.display = "none";
update.textContent = "Update";

let homeClicked = Array(24).fill(false);
let familyClicked = Array(8).fill(false);
let hobbiesClicked = Array(4).fill(false);

const age = document.getElementById("age");
const hometown = document.getElementById("hometown");
const school = document.getElementById("school");
const grade = document.getElementById("grade");
const schoolSince = document.getElementById("schoolSince");
const dogs = document.getElementById("dogs");
const broage = document.getElementById("broage");
const parentsAges = document.getElementById("parentsAges");
const risk = document.getElementById("risk");
const show1 = document.getElementById("show1");
const show2 = document.getElementById("show2");
const show3 = document.getElementById("show3");
const book1 = document.getElementById("book1");
const book2 = document.getElementById("book2");
const book3 = document.getElementById("book3");
const food1 = document.getElementById("food1");
const food2 = document.getElementById("food2");
const food3 = document.getElementById("food3");
const place1 = document.getElementById("place1");
const place2 = document.getElementById("place2");
const place3 = document.getElementById("place3");
const song1 = document.getElementById("song1");
const favsongs = document.getElementById("favsongs");
const song2 = document.getElementById("song2");
const song3 = document.getElementById("song3");
const broschool = document.getElementById("broschool");
const brohobby = document.getElementById("brohobby");
const brostyle = document.getElementById("brostyle");
const notRussian = document.getElementById("notRussian");
const bc = document.getElementById("bc");
const emptynest = document.getElementById("emptynest");
const noBBN = document.getElementById("noBBN");
const brofriends = document.getElementById("brofriends");
const brofriendsImg = document.getElementById("brofriendsImg");
const brofriendsTxt = document. getElementById("brofriendsTxt")
const fockey = document.getElementById("fockey");
const fockeyImg = document.getElementById("fockeyImg");
const fockeyTxt = document.getElementById("fockeyTxt");
const tiktok = document.getElementById("tiktok");
const tiktokImg = document.getElementById("tiktokImg");
const tiktokTxt = document.getElementById("tiktokTxt");
const tooMuchCSS = document.getElementById("tooMuchCSS");
const acting = document.getElementById("acting");
const actingImg = document.getElementById("actingImg");
const actingTxt = document.getElementById("actingTxt");
const changesFound = document.getElementById("currentScore");



function changeText(clickedL, elemID, hoverTxt, oldText, newText, num) {
elemID.addEventListener("mouseenter", () => {
  if (clickedL == familyClicked) {
    total = 7;
    updateLink = "newfamily.html";
  }
  else if (clickedL == hobbiesClicked) {
    total = 4;
    updateLink = "newhobbies.html";
  }
  else {
    total = 22;
    updateLink = "newhome.html";
  }
  if (clickedL[num] == false) {  
    elemID.style.border = "dotted rgb(37, 138, 111)";
    elemID.style.borderRadius = "12px";
    elemID.style.padding = "1px 5px"
    elemID.style.fontFamily = "Courier New"
    elemID.textContent = hoverTxt;
  }
});

elemID.addEventListener("mouseleave", () => {
  if (clickedL[num] == false) {  
    elemID.style.border = "none"
    elemID.style.fontFamily = "sans-serif"
    elemID.textContent = oldText;
    elemID.style.padding = "0px 0px";
  }
});

elemID.addEventListener("click", () => {
  if (!clickedL[num]) {
    elemID.style.border = "none";
    elemID.style.padding = "0px 0px";
    elemID.style.fontFamily = "sans-serif"
    elemID.textContent = newText;
    currentScore += 1;
    changesFound.textContent = currentScore;
    clickedL[num] = true;

    if (currentScore == total) {
      scoreBox.remove();
      update.href = updateLink;
      update.style.display = "block";


    }
  }
});
}

function hoverOnly(clickedL, elemID, hoverTxt, oldText, num) {
elemID.addEventListener("mouseenter", () => {
  if (clickedL[num] == false) {  
    elemID.style.border = "dotted rgb(37, 138, 111)";
    elemID.style.borderRadius = "12px";
    elemID.style.padding = "1px 5px"
    elemID.style.fontFamily = "Courier New";    
    elemID.textContent = hoverTxt;
  }
});

elemID.addEventListener("mouseleave", () => {
  if (clickedL[num] == false) {  
    elemID.style.textDecoration = "none"
    elemID.textContent = oldText;
    elemID.style.border = "none";
    elemID.style.padding = "0px 0px";
    elemID.style.fontFamily = "sans-serif"
  }
});


}


/* Home page - 22 changes, 2 hover only*/

if (document.getElementById("age")) {
  changeText(homeClicked, age, "a bit older than that", "14", "21", 0);
  changeText(homeClicked, hometown, "didn't move too far", "Newton", "Cambridge", 1);
  changeText(homeClicked, school, "Putney... Besant... CRLS...", " Buckingham Browne and Nichols school in Cambridge", "Scripps College in Claremont, California", 2)
  changeText(homeClicked, grade, "don't worry 9th grade is chill minus the global pandemic", "going into 9th grade *cries*", "in junior year of college", 3)
  changeText(homeClicked, schoolSince, "I was a very sassy 14 year old", "7th grade. Although it feels like a lot longer", "freshman year", 4)
  changeText(homeClicked, dogs, "this one hurts a bit", "three dogs", "a dog and a cat", 5)
  changeText(homeClicked, broage, "I thought he was a full grown adult back then", "17", "24", 6)
  changeText(homeClicked, parentsAges, "Fair enough", " I won't say their ages cause they'd get mad", "My parents ages are now what they were before plus 7", 7)
  hoverOnly(homeClicked, risk, "and I like to take risks. I was really stumped about whether or not to keep this last part. Do I still like to take risks? And then I realized, yes I do. I do things that would be risky for a 14 year old to do all the time. Like be outside past 9pm. So bascially yeah, still a huge risk taker.", "and I like to take risks.", 8)
  changeText(homeClicked, show1,  "Honestly didn't finish that one", "The Fosters",  "The Good Place", 9)
  changeText(homeClicked, show2, "Didn't finish that. one either", "Umbrella Academy", "Bojack Horseman", 10)
  changeText(homeClicked, show3, "Wish I hadn't finished that one", "Stranger Things",  "Arrow", 11)
  changeText(homeClicked, book1, "14 year old me had taste", "Young Elites", "Into Thin Air", 12)
  changeText(homeClicked, book2, "These are some truly awesome books", "Legend", "Desert Solitaire", 13)
  changeText(homeClicked, book3,  "Crazy to do S&B when the spinoff is so much better though", "Shadown and Bone (sic)", "Six of Crows", 14)
  hoverOnly(homeClicked, food1, "Some things never change", "Chocolate", 15)
  changeText(homeClicked, food2, "A lot has though", "Steak", "Chickpeas", 16)
  changeText(homeClicked, food3,  "So unspecific. What kind of salad?", "Salad", "Trader Joe's frozen meals", 17)
  changeText(homeClicked, place1, "I'm sure you can tell I just went to Greece", "Delphi, Greece", "Boston, MA", 18)
  changeText(homeClicked, place2, "And I REALLY liked it", "Nafplio, Greece", "Vermont", 19)
  changeText(homeClicked, place3, "But now I know as New Englander I have to only like New England", "Florence, Italy", "NOT CONNECTICUT", 20)
  changeText(homeClicked, song1, "I can't pick songs so I'll do artists", "I Lived- OneRepublic", "Hozier", 21)
  changeText(homeClicked, song2, "It's really only these two",  "Brother- Kodaline",  "Noah Kahan", 22)
  changeText(homeClicked, song3, "Third place switches out but Nozier is forever",  "Who I Am- The Score ", "", 23)

  song1.addEventListener("click", () => {
    favsongs.textContent = "My favorite music artists:"
  });

}

/* Family - 7 changes 1 hover only*/
if (document.getElementById("broschool")) {

  changeText(familyClicked, broschool, "Well obviously not anymore", "He goes to Newton North and he's a rising senior", "He graduated from Columbia in 2025", 0);
  changeText(familyClicked, brohobby, "I think he still does a little photography but definitely a lot less", "photography", "rock climbing", 1)
  changeText(familyClicked, brostyle, "I can't give him all the credit anymore this is all me now", "taught me everything I know", "intervened at a crucial moment in my style devlopment", 2)
  hoverOnly(familyClicked, notRussian, "It's actually hebrew. Talk about Jew-ish", "Russian", 3)
  changeText(familyClicked, bc, "I can spell better now I think", "is a part time proffesor (sic)", "journal editor", 4)
  changeText(familyClicked, emptynest, "She is now a happily an empty nester", " but she's mostly a stay at home mom", "", 5)
  changeText(familyClicked, noBBN, "One time she dressed up as the school mascot and greeted all the kids at the middle school. She swore to me she hadn't talked to anyone so no one knew it was her but my friends told me she said hi to them. I was 13 and mortified.", ", my school. It's a bit awkward to have my mom run the school I go to, but it means people are too afraid to mess with me", ".", 6)
  changeText(familyClicked, brofriends, "I'm not sure my brother talks to any of these people anymore and him and the girlfriend broke up years ago. I do still like to steal his friends though.", "They're kinda like my older sisters because they're at the house so much. This is just a few of his friends, but all his friends are amazing and I love hanging out with them and having big sister advice sessions.", ".", 7)

  brofriends.addEventListener("click", () => {
    brofriendsImg.remove();
    brofriendsTxt.remove();
});
}

/* Hobbies - 4 changes*/

if (document.getElementById("tooMuchCSS")) {

  changeText(hobbiesClicked, fockey, "I quit field hockey the minute it was no longer required by my school. I am not a team sports person or much of a sports person in general. I'm not sure if I actually liked the sport back then or if I was lying myself to win the approval of my lesbian mothers. I eventually became goalie so I didn't have to run and I was really bad at it. Forever greatful team sports are no longer an academic requirment for me. ", "I have been playing field hockey for a few years now on my school team. It's really fun, even though there's a lot of running. I have made some good friends through this sport, and I have a lot of fun playing it. I play defense, and my favorite position is sweeper.", "", 0)
  changeText(hobbiesClicked, tiktok, "I'm not even going to comment on this one except to say the word TokStar should have caught on.", "I like making TikToks. I know this is very cringy and I'm sorry. I understand if you never want to talk to me again. But it's fun and who knows, maybe one day I'll be a Tok star (I'm sorry).", "", 1)
  changeText(hobbiesClicked, tooMuchCSS, "MORE CSS MORE MYSPACE VIBES", "because I went crazy on the CSS, but I like to think I've improved", 'which is perfect because there is no such thing as going too "crazy on the CSS"', 2);
  changeText(hobbiesClicked, acting, 'My final perfomance was in the role of "park-keeper" for my freshman year winter musical. I was amazing. I delivered my one line with such charisma broadway was calling, but I made the difficult choice to hang up my hat and prioritize my education.', "I also love acting, especially improv. I was on the school improv team this year and we had a lot of fun. I was also in the school musical and the Drama Fest play.", "", 3)
  
  
  fockey.addEventListener("click", () => {
    fockeyImg.remove();
    fockeyTxt.remove();
  });
  
  tiktok.addEventListener("click", () => {
    tiktokImg.remove();
    tiktokTxt.remove();
  });

  acting.addEventListener("click", () => {
    actingImg.remove();
    actingTxt.remove();
  });


}
