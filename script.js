 const monster = document.getElementById('monster');

function changeMonster(img, bgColor, glowColor){
  
  monster.src = img;
 
  document.body.style.background = bgColor;
 
  monster.style.filter = `drop-shadow(0 0 25px ${glowColor})`;
}
