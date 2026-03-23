let scans=0
let threats=0
let safe=0

function scanURL(){

let url=document.getElementById("urlInput").value.toLowerCase()

let suspiciousWords=[
"login","verify","bank","secure","update","account","paypal","signin"
]

let score=0

suspiciousWords.forEach(word=>{
if(url.includes(word)){
score++
}
})

scans++
document.getElementById("scans").innerText=scans

let resultCard=document.getElementById("resultCard")

if(score>=2){

threats++
document.getElementById("threats").innerText=threats

resultCard.innerHTML=
`⚠️ Dangerous URL <br><br>
Threat Score: ${score*40}% <br>
Reason: Suspicious keywords detected`

resultCard.style.color="red"

}

else if(score===1){

resultCard.innerHTML=
`⚠️ Suspicious URL <br><br>
Threat Score: 50%`

resultCard.style.color="orange"

}

else{

safe++
document.getElementById("safe").innerText=safe

resultCard.innerHTML=
`✅ Safe URL <br><br>
Threat Score: 10%`

resultCard.style.color="lightgreen"

}

}