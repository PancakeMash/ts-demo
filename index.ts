import { log, chats } from "./chats.js";

// previous code

log(chats);

const button = document.getElementById("enable-button")!;

button.addEventListener("click", () => {
    //@ts-ignore
    window.supportAI.enableAutoReply();
});