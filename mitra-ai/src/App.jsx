import { useState, useRef, useEffect } from "react";

export default function App() {

const [messages, setMessages] =
useState([]);

const [status, setStatus] =
useState(
"Say Hi Mitra"
);

const recognitionRef =
useRef(null);

const activeRef =
useRef(false);

function speak(text) {
  window.speechSynthesis.cancel();

  const cleanText = text
    .replace(/[\u{1F300}-\u{1FAFF}]/gu, "")
    .replace(/\*/g, "")
    .trim();

  const speech = new SpeechSynthesisUtterance(cleanText);

  // try Telugu voice first
  const voices = window.speechSynthesis.getVoices();

  const teluguVoice =
    voices.find(v => v.lang.includes("te")) ||
    voices.find(v => v.lang.includes("hi")) ||
    voices.find(v => v.lang.includes("en"));

  speech.voice = teluguVoice;
  speech.lang = teluguVoice?.lang || "en-IN";

  speech.rate = 0.95;

  window.speechSynthesis.speak(speech);
}

async function brain(text) {

setStatus(
"Thinking..."
);

const res =
await fetch(
"http://localhost:8080/chat",
{
method:
"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify({
message:
text
})
}
);

const data =
await res.json();

return data.reply;

}

function isWakeWord(text){

return(

text.includes(
"hi mitra"
)

||

text.includes(
"hey mitra"
)

||

text.includes(
"hai mitra"
)

||

text.includes(
"hello mitra"
)

||

text.includes(
"mitra"
)

);

}

function startListening(){

if(
recognitionRef.current
)
return;

const SR =
window.SpeechRecognition
||
window.webkitSpeechRecognition;

if(
!SR
){

alert(
"Speech unsupported"
);

return;

}

const recognition =
new SR();

recognitionRef.current =
recognition;

recognition.lang =
"en-IN";

recognition.continuous =
true;

recognition.interimResults =
false;

recognition.maxAlternatives =
1;

recognition.onstart =
()=>{

setStatus(
"Waiting..."
);

};

recognition.onresult =
async (
event
)=>{

const latest =
event.results.length-1;

const heard =
event.results[
latest
][0]
.transcript
.toLowerCase();

console.log(
"heard:",
heard
);

// wake

if(
!activeRef.current
){

if(
isWakeWord(
heard
)
){

activeRef.current =
true;

setStatus(
"Listening..."
);

speak(
"Cheppu"
);

}

return;

}

try{

const response =
await brain(
heard
);

setMessages(
prev=>
[
...prev,

{
sender:
"You",
text:
heard
},

{
sender:
"Mitra",
text:
response
}

]
);

setStatus(
"Speaking..."
);

speak(
response
);

}
catch{

setStatus(
"Error"
);

}

setTimeout(
()=>{

activeRef.current =
false;

setStatus(
"Say Hi Mitra"
);

},
1000

);

};

recognition.onerror =
()=>{

setStatus(
"Mic Error"
);

};

recognition.onend =
()=>{

recognitionRef.current =
null;

setTimeout(
startListening,
500
);

};

recognition.start();

}

useEffect(
()=>{

startListening();

},
[]
);

return(

<div
style={{
height:
"100vh",

background:
"linear-gradient(135deg,#6a11cb,#2575fc)",

color:
"white",

padding:
40
}}
>

<h1>

🧓 Mitra

</h1>

<p>

{status}

</p>

<div>

{

messages.map(
(
m,
i
)=>(

<div
key={i}
style={{
marginBottom:
15
}}
>

<b>

{
m.sender
}

:</b>

{" "}

{
m.text
}

</div>

)

)

}

</div>

</div>

);

}