const emojiDisplay=document.getElementById("emoji")
const optionsDiv=document.getElementById("options")
const message=document.getElementById("message")
const nextBtn=document.getElementById("nextBtn")
const scoreDisplay=document.getElementById("score")
const highScoreDisplay=document.getElementById("highscore")
const timerDisplay=document.getElementById("timer")
const progressBar=document.getElementById("progressBar")

const startScreen=document.getElementById("startScreen")
const gameScreen=document.getElementById("gameScreen")
const endScreen=document.getElementById("endScreen")

const finalScore=document.getElementById("finalScore")
const finalHighScore=document.getElementById("finalHighScore")

let score=0
let timer=10
let interval
let questionCount=0
let maxQuestions=100
let currentPuzzle
let answered=false

let highScore=localStorage.getItem("emojiHighScore")||0

highScoreDisplay.textContent="High Score: "+highScore
document.getElementById("menuHighScore").textContent="🏆 High Score: "+highScore

const puzzles=[
{emoji:"🧊🚢💔",answer:"Titanic"},
{emoji:"🧙‍♂️🪄⚡",answer:"Harry Potter"},
{emoji:"🦖🏝️",answer:"Jurassic Park"},
{emoji:"🦸‍♂️🕷️",answer:"Spider Man"},
{emoji:"🦇🦸‍♂️",answer:"Batman"},
{emoji:"🦁👑",answer:"Lion King"},
{emoji:"🤖🚗",answer:"Transformers"},
{emoji:"🐼🥋",answer:"Kung Fu Panda"},
{emoji:"👻🚫",answer:"Ghostbusters"},
{emoji:"🧞‍♂️🕌",answer:"Aladdin"},
{emoji:"❄️👸",answer:"Frozen"},
{emoji:"🐟🔍",answer:"Finding Nemo"},
{emoji:"🚗⚡",answer:"Cars"},
{emoji:"🦍🏙️",answer:"King Kong"},
{emoji:"🧑‍🚀🌌",answer:"Interstellar"},
{emoji:"🧱⛏️",answer:"Minecraft"},
{emoji:"🍄👨",answer:"Mario"},
{emoji:"⚔️🐉",answer:"Skyrim"},
{emoji:"🔫🏝️",answer:"Fortnite"},
{emoji:"🧟‍♂️🌍",answer:"Resident Evil"},
{emoji:"🧑‍🚀🌕",answer:"Among Us"},
{emoji:"🧝‍♂️💍",answer:"Zelda"},
{emoji:"🏎️🏁",answer:"Need for Speed"},
{emoji:"⚔️🛡️",answer:"Clash of Clans"},
{emoji:"🐲⚔️",answer:"Dragon Quest"},
{emoji:"🍎📱",answer:"Apple iPhone"},
{emoji:"🤖📱",answer:"Android"},
{emoji:"🪟💻",answer:"Windows"},
{emoji:"🔍🌐",answer:"Google"},
{emoji:"📘👍",answer:"Facebook"},
{emoji:"📸📱",answer:"Instagram"},
{emoji:"🐦📱",answer:"Twitter"},
{emoji:"▶️📺",answer:"YouTube"},
{emoji:"🎵📱",answer:"Spotify"},
{emoji:"🛒📦",answer:"Amazon"}
]

while(puzzles.length<100){
puzzles.push(...puzzles.slice(0,10))
}

puzzles.sort(()=>Math.random()-0.5)

function startGame(){
startScreen.style.display="none"
gameScreen.style.display="block"
loadPuzzle()
}

function startTimer(){
timer=10
timerDisplay.textContent="⏱ "+timer

clearInterval(interval)

interval=setInterval(()=>{
timer--
timerDisplay.textContent="⏱ "+timer

if(timer<=0){
clearInterval(interval)
message.textContent="⏰ Time Up!"
message.style.color="red"
wrongSound()
setTimeout(endGame,1200)
}
},1000)
}

function loadPuzzle(){
answered=false

if(questionCount>=maxQuestions){
endGame()
return
}

currentPuzzle=puzzles[questionCount]
questionCount++
progressBar.style.width=(questionCount/maxQuestions)*100+"%"
message.textContent=""
emojiDisplay.textContent=currentPuzzle.emoji

generateOptions()
startTimer()
}

function generateOptions(){
optionsDiv.innerHTML=""
let options=[currentPuzzle.answer]

while(options.length<4){
let random=puzzles[Math.floor(Math.random()*puzzles.length)].answer
if(!options.includes(random)){
options.push(random)
}
}

options.sort(()=>Math.random()-0.5)

options.forEach(option=>{
const btn=document.createElement("button")
btn.classList.add("optionBtn")
btn.textContent=option
btn.onclick=()=>checkAnswer(option)
optionsDiv.appendChild(btn)
})
}

function disableButtons(){
const buttons=document.querySelectorAll(".optionBtn")
buttons.forEach(btn=>{
btn.disabled=true
})
}

function checkAnswer(selected){
if(answered) return
answered=true

clearInterval(interval)
disableButtons()

if(selected===currentPuzzle.answer){
message.textContent="✅ Correct!"
message.style.color="green"

score++
scoreDisplay.textContent="Score: "+score

correctSound()
confetti()

if(score>highScore){
highScore=score
localStorage.setItem("emojiHighScore",highScore)
highScoreDisplay.textContent="High Score: "+highScore
}

}else{
message.textContent="❌ Wrong!"
message.style.color="red"
wrongSound()
setTimeout(endGame,1200)
}
}

function endGame(){
gameScreen.style.display="none"
endScreen.style.display="block"
finalScore.textContent="Your Score: "+score
finalHighScore.textContent="High Score: "+highScore
}

function restartGame(){
score=0
questionCount=0
scoreDisplay.textContent="Score: 0"
progressBar.style.width="0%"
puzzles.sort(()=>Math.random()-0.5)

endScreen.style.display="none"
gameScreen.style.display="none"
startScreen.style.display="block"
}

function correctSound(){
new Audio("https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3").play()
}

function wrongSound(){
new Audio("https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3").play()
}

function confetti(){
for(let i=0;i<100;i++){
const div=document.createElement("div")
div.classList.add("confetti")
div.style.left=Math.random()*100+"vw"
div.style.background="hsl("+Math.random()*360+",100%,50%)"

const size=Math.random()*8+6
div.style.width=size+"px"
div.style.height=size+"px"
div.style.animationDuration=(Math.random()*2+2)+"s"

document.body.appendChild(div)
setTimeout(()=>div.remove(),4000)
}
}

nextBtn.addEventListener("click",loadPuzzle)