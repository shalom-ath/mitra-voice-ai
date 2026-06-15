import {
useState,
useRef,
useEffect
}
from "react";

export default function App(){

const [reply,setReply]=
useState("");

const [status,setStatus]=
useState("Listening...");

const recognitionRef=
useRef(null);

function speak(text){

window.speechSynthesis.cancel();

const clean=
text.replace(
/[\u{1F300}-\u{1FAFF}]/gu,
""
);

const speech=
new SpeechSynthesisUtterance(
clean
);

speech.lang="te-IN";

speech.rate=0.9;

speech.pitch=1;

window.speechSynthesis.speak(
speech
);

}

async function brain(text){

setStatus(
"Thinking..."
);

const res=
await fetch(
"http://localhost:8080/chat",
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify({
message:text
})
}
);

const data=
await res.json();

return data.reply;

}

function startListening(){

if(
recognitionRef.current
)
return;

const SR=
window.SpeechRecognition
||
window.webkitSpeechRecognition;

if(!SR){

alert(
"Speech unsupported"
);

return;

}

const recognition=
new SR();

recognitionRef.current=
recognition;

recognition.lang=
"en-IN";

recognition.continuous=
true;

recognition.interimResults=
false;

recognition.maxAlternatives=
1;

recognition.onstart=
()=>{
setStatus(
"Listening..."
);
};

recognition.onresult=
async(
event
)=>{

const latest=
event.results.length-1;

const text=
event.results[
latest
][0]
.transcript;

console.log(
"heard:",
text
);

try{

const response=
await brain(
text
);

setReply(
response
);

setStatus(
"Speaking..."
);

speak(
response
);

}
catch(e){

console.log(
e
);

setStatus(
"Error"
);

}

};

recognition.onerror=
()=>{
setStatus(
"Mic Error"
);
};

recognition.onend=
()=>{

recognitionRef.current=
null;

setTimeout(
startListening,
500
);

};

recognition.start();

}

useEffect(()=>{

startListening();

return ()=>{

window
.speechSynthesis
.cancel();

};

},[]);

return(

<div
style={{
height:"100vh",
background:
"linear-gradient(135deg,#6a11cb,#2575fc)",

display:"flex",

flexDirection:
"column",

justifyContent:
"center",

alignItems:
"center",

color:"white",

fontFamily:
"sans-serif"
}}
>

<h1>

🧓 Mitra

</h1>

<p>

Status:
{status}

</p>

<div
style={{
marginTop:30,
fontSize:24,
padding:20
}}
>

{reply}

</div>

</div>

);

}