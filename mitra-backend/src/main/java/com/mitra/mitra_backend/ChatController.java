package com.mitra.mitra_backend;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@CrossOrigin(origins="*")

public class ChatController {

private final OllamaService ai;

private List<String> memory =
new ArrayList<>();

public ChatController(
OllamaService ai
){

this.ai =
ai;

}

@PostMapping("/chat")

public Map<String,String> chat(

@RequestBody
Map<String,String>
req

){

String message =

req
.getOrDefault(
"message",
""
)
.trim();

System.out.println(
"MESSAGE RECEIVED: "
+
message
);

// save memory

if(
!message.isBlank()
){

memory.add(
message
);

if(
memory.size()>10
){

memory.remove(
0
);

}

}

// memory command

if(

message
.toLowerCase()
.contains(
"remember"
)

){

return
Map.of(
"reply",
"Naku gurthundi: "
+
String.join(
", ",
memory
)
);

}

// AI answer

String reply =
ai.ask(
message
);

return
Map.of(
"reply",
reply
);

}

}