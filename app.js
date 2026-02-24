let gameSeq=[];
let userSeq=[];
let buttons=["btn1","btn2","btn3","btn4"];

let isGameStart=false;
let level=0;

h3=document.querySelector("h3");

document.addEventListener("keypress", function(){
  if(isGameStart==false) { 
let dis=document.querySelector("h3");

console.log("game started");
isGameStart=true;
 levelup();
  } 



 

});

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },300)

}

function userflash(btn){
    btn.classList.add("user");
    setTimeout(function(){
        btn.classList.remove("user");
    },300)

}

function levelup(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;

    
 let randcol=Math.floor(Math.random()*4);
 let randcolor=buttons[randcol];
 let randbtn=document.querySelector(`#${randcolor}`)
//push game seq

    gameSeq.push(randbtn);
    console.log(gameSeq);
    btnflash(randbtn);

}

function checkAns(idx){
   
    if(userSeq[idx]==gameSeq[idx]){
       if(userSeq.length==gameSeq.length){
        setTimeout(function(){
            levelup();
        },1000);
       }
    }
    else{
         h3.innerText=`Game Over : Your Score  is ${level}`;
         reset();
    }
}

function btnpress(){
   let btn=this;
   userflash(btn);
   userSeq.push(btn);
   console.log(userSeq);
   checkAns(userSeq.length-1);
}
let btns=document.querySelectorAll(".btn");

for(btn of btns){
  btn.addEventListener("click", btnpress);
        
    
}

function reset(){
    isGameStart=false;
    userSeq=[];
    gameSeq=[];
    level=0;

}
