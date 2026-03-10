function addMessage(text,type){

const chat=document.getElementById("chatbox")

let div=document.createElement("div")
div.innerText=text

chat.appendChild(div)

}

function personaReply(question){

question=question.toLowerCase()

if(question.includes("motivation")){
return "My motivation is solving real user problems."
}

if(question.includes("frustration")){
return "My frustration is when teams skip user research."
}

return "As a UX designer I rely on research and testing."

}

function sendMessage(){

let input=document.getElementById("userInput")

let text=input.value

addMessage("You: "+text)

let reply=personaReply(text)

setTimeout(()=>{
addMessage("Aarav: "+reply)
},500)

input.value=""

}
