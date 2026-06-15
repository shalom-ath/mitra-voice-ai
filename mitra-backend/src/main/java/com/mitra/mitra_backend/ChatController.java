package com.mitra.mitra_backend;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@CrossOrigin(origins="*")

public class ChatController {

private String lastMessage="";

@PostMapping("/chat")

public Map<String,String> chat(
@RequestBody Map<String,String> req
){

String message=
req.getOrDefault(
"message",
""
).toLowerCase().trim();

System.out.println(
"MESSAGE RECEIVED: "
+ message
);

String reply;

if(message.isBlank()){

reply=
"Cheppu vinthunna.";

}

else if(
message.contains("hi")
||
message.contains("hello")
){

reply=
"Namaskaram. Nenu Mitra. Ela unnav?";

}

else if(
message.contains("ela unnav")
){

reply=
"Nenu bagunnanu. Nee day ela undi?";

}

else if(
message.contains("help")
){

reply=
"Cheppu. Nenu try chestanu.";

}

else if(
message.contains("time")
){

reply=
"Phone lo time chusthe instant ga vastadi 😭";

}

else if(
message.contains("food")
){

reply=
"Water kuda tagu. Adi kuda important.";

}

else if(
message.contains("remember")
){

reply=
"Last nuvvu cheppindi: "
+
lastMessage;

}

else{

reply=
"Ardham kaaledu. Inkonchem simple ga cheppu.";

}

lastMessage=
message;

Map<String,String> res=
new HashMap<>();

res.put(
"reply",
reply
);

return res;

}

}