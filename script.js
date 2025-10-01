let btn = document.getElementById("btn");
let i1 = document.querySelector(".img1");
let i2 = document.querySelector(".img2");
let dicesound= new Audio("sounds/sound.mp3")
function generate() {
    return Math.floor(Math.random() * 6) + 1;
}

let dices = [
  "images/dice1.png",
  "images/dice2.png",
  "images/dice3.png",
  "images/dice4.png",
  "images/dice5.png",
  "images/dice6.png"
];

btn.addEventListener("click", function () {
//    btn.style.backgroundColor = "blue";
   console.log("Button clicked ✅");
   dicesound.play();
   setTimeout(() => {
      let n1 = generate();
      let n2;
      do {
          n2 = generate();
      } while (n1 === n2);
      i1.src = dices[n1 - 1];
      i2.src = dices[n2 - 1];
      let result = n1 > n2 ? "Player 1 wins" : "Player 2 wins";
      document.querySelector("h2").innerText = result;
   }, 1000);
   
});



/*let btn=document.getElementById("btn");
let i1=document.querySelector(".img1");
let i2=document.querySelector(".img2");
function generate() {
    let r=Math.random();
    let n=Math.floor(r*6)+1; 
    return n;  
}
let dices=["images/dice1.png","images/dice2.png","images/dice3.png","images/dice4.png","images/dice5.png","images/dice6.png"];
btn.addEventListener('click',function (e) {
//    alert("Refreshed");
   btn.style.backgroundColor="blue";
   let n1=generate();
   let n2=generate();
   while(n1==n2){
    n2=generate();
   }
   i1.src=dices[n1-1];
   i2.src=dices[n2-1];
   if(n1>n2){
      document.getElementsByTagName("h1")[0].innerText="Player 1 wins";
   }
   else{
      document.getElementsByTagName("h1")[0].innerText="Player 2 wins";
   }
});*/