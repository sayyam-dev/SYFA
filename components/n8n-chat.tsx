
"use client";

import { useEffect } from "react";
import "@n8n/chat/style.css";

let chatInitialized = false;

export function N8nChat() {
  useEffect(() => {
    let active = true;

    async function initializeChat() {
      if (chatInitialized) return;

      try {
        const { createChat } = await import("@n8n/chat");

        if (!active || chatInitialized) return;

        createChat({
          webhookUrl:
            "https://sayyamshahid.app.n8n.cloud/webhook/a980f114-e29c-42e8-999f-25456e642de7/chat",
        });

        chatInitialized = true;
      } catch (error) {
        console.error("Failed to initialize SYFA Digital chatbot:", error);
      }
    }

    initializeChat();

    return () => {
      active = false;
    };
  }, []);

  return null;
}





// "use client";

// import { useEffect } from "react";
// import "@n8n/chat/style.css";
// import { createChat } from "@n8n/chat";

// export default function N8NChat() {
//   useEffect(() => {
//     createChat({
//       webhookUrl:
//         "https://sayyamshahid.app.n8n.cloud/webhook/a980f114-e29c-42e8-999f-25456e642de7/chat",
//     });
//   }, []);

//   return null;
// }