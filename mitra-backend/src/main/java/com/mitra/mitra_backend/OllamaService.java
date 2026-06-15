package com.mitra.mitra_backend;

import org.springframework.stereotype.Service;

import java.io.*;
import java.net.*;

@Service
public class OllamaService {

    public String ask(String message) {

        try {

            URL url = new URL("http://localhost:11434/api/generate");

            HttpURLConnection conn = (HttpURLConnection) url.openConnection();

            conn.setRequestMethod("POST");
            conn.setDoOutput(true);
            conn.setRequestProperty("Content-Type", "application/json");

            String body = """
{
  "model": "llama3.2:3b",
  "prompt": "You are Mitra, a voice assistant. Always respond in SIMPLE natural Telugu. If technical words are hard, use English words inside Telugu sentence. Never generate broken Telugu. Keep answers short and spoken style. No emojis. User: %s",
  "stream": false
}
""".formatted(message);

            try (OutputStream os = conn.getOutputStream()) {
                os.write(body.getBytes());
            }

            BufferedReader br = new BufferedReader(
                    new InputStreamReader(conn.getInputStream())
            );

            String line;
            StringBuilder raw = new StringBuilder();

            while ((line = br.readLine()) != null) {
                raw.append(line);
            }

            String json = raw.toString();

            int start = json.indexOf("\"response\":\"");

            if (start == -1) {
                return "AI reply failed.";
            }

            start += 12;

            int end = json.indexOf("\",\"done\"");

            if (end == -1) {
                return "AI parsing failed.";
            }

            String response = json.substring(start, end);

            // CLEAN OUTPUT (remove garbage formatting)
            response = response.trim();

            return response;

        } catch (Exception e) {
            e.printStackTrace();
            return "AI currently unavailable.";
        }
    }
}