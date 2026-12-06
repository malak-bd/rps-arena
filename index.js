const rock =document.getElementById("rock");
const scissors=document.getElementById("scissors");
const paper=document.getElementById("paper");
let resultatUser ;
const play=document.getElementById("play");
rock.onclick=function(){
  resultatUser="rock";
}
paper.onclick=function(){
  resultatUser="paper";
}
scissors.onclick=function(){
  resultatUser="scissors";
}
let myscore=document.getElementById("myscore");
let botscore=document.getElementById("botscore");
play.onclick=function(){
   if (resultatUser === undefined) {
    return; // Aucun choix : on ne lance pas la manche
  }
  //resultat Bot
  let resultatBot =Math.floor(Math.random()*3)+1
  if(resultatBot==1){
    resultatBot="rock";
  }else if(resultatBot==2){
    resultatBot="paper";
  }else if (resultatBot==3){
    resultatBot="scissors";
  }
  let winner;
  //winner result
  if (resultatBot=="paper"&& resultatUser=="rock"){
    winner=botscore;
  }else if(resultatBot=="scissors" && resultatUser=="paper"){
    winner=botscore;
  }else if(resultatBot=="rock" && resultatUser=="scissors"){
    winner=botscore;
  }else if (resultatBot==resultatUser){
    winner="no one";
  }else{
    winner=myscore;
  }
  // Ajout du score
  if (winner === botscore) {
    botscore.textContent = Number(botscore.textContent) + 1;
  } else if (winner === myscore) {
    myscore.textContent = Number(myscore.textContent) + 1;
  }
  // En cas d'égalité, aucun score ne change.
  document.getElementById("showingResult").textContent =`you choosed ${resultatUser}, bot choosed ${resultatBot}`;
}





 




