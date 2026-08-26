/* =========================================
   CONFIGURATION
========================================= */

const API_KEY = "AQ.Ab8RN6LiNyGdBHl6939oWcw0DkAW00KDTFOLlu1SurUBhiz8dA";


/* =========================================
   DOM ELEMENTS
========================================= */

const chatBox =
    document.getElementById("chatBox");

const userInput =
    document.getElementById("userInput");

const sendButton =
    document.getElementById("sendButton");

const newChatButton =
    document.getElementById("newChatButton");

const chatList =
    document.getElementById("chatList");

const chatTitle =
    document.getElementById("chatTitle");


/* =========================================
   CHAT DATA
========================================= */

/*
 * All conversations are stored here.
 *
 * Example:
 *
 * chats = [
 *
 *     {
 *         id: "...",
 *         title: "...",
 *         messages: [...]
 *     }
 *
 * ]
 */

let chats =
    JSON.parse(
        localStorage.getItem("ComplxChats")
    ) || [];


let currentChatId = null;


/* =========================================
   INITIALIZATION
========================================= */

initialize();


function initialize() {

    renderChatList();


    /*
     * If chats already exist,
     * open the most recent one.
     */

    if (chats.length > 0) {

        openChat(chats[0].id);

    } else {

        createNewChat();

    }

}


/* =========================================
   SAVE CHATS
========================================= */

function saveChats() {

    localStorage.setItem(
        "ComplxChats",
        JSON.stringify(chats)
    );

}


/* =========================================
   CREATE NEW CHAT
========================================= */

function createNewChat() {

    const chat = {

        id:
            Date.now().toString(),

        title:
            "New Chat",

        messages: []

    };


    chats.unshift(chat);


    currentChatId =
        chat.id;


    saveChats();


    renderChatList();

    renderCurrentChat();

}


/* =========================================
   NEW CHAT BUTTON
========================================= */

newChatButton.addEventListener(
    "click",
    createNewChat
);


/* =========================================
   GET CURRENT CHAT
========================================= */

function getCurrentChat() {

    return chats.find(
        chat =>
            chat.id === currentChatId
    );

}


/* =========================================
   OPEN CHAT
========================================= */

function openChat(id) {

    currentChatId = id;

    renderChatList();

    renderCurrentChat();

}


/* =========================================
   RENDER CHAT LIST
========================================= */

function renderChatList() {

    chatList.innerHTML = "";


    chats.forEach(chat => {

        /* ================================
           CHAT CONTAINER
        ================================= */

        const container =
            document.createElement("div");

        container.classList.add(
            "chat-item-container"
        );


        if (
            chat.id === currentChatId
        ) {

            container.classList.add(
                "active"
            );

        }


        /* ================================
           CHAT NAME
        ================================= */

        const item =
            document.createElement("div");

        item.classList.add(
            "chat-item"
        );

        item.textContent =
            chat.title;


        item.title =
            chat.title;


        item.addEventListener(
            "click",
            () => {

                closeChatMenu();

                openChat(chat.id);

            }
        );


        /* ================================
           THREE DOT BUTTON
        ================================= */

        const menuButton =
            document.createElement("button");

        menuButton.classList.add(
            "chat-menu-button"
        );

        menuButton.innerHTML =
            "⋮";

        menuButton.title =
            "Chat options";


        menuButton.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                openChatMenu(
                    chat,
                    menuButton
                );

            }
        );


        /* ================================
           ADD TO SIDEBAR
        ================================= */

        container.appendChild(
            item
        );

        container.appendChild(
            menuButton
        );

        chatList.appendChild(
            container
        );

    });

}

/* =========================================
   OPEN CHAT MENU
========================================= */

function openChatMenu(
    chat,
    button
) {

    /*
     * Remove existing menu
     */

    closeChatMenu();


    const menu =
        document.createElement("div");

    menu.id =
        "activeChatMenu";

    menu.classList.add(
        "chat-menu"
    );


    /* =====================================
       RENAME BUTTON
    ===================================== */

    const renameButton =
        document.createElement("button");

    renameButton.textContent =
        "Rename";


    renameButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            closeChatMenu();

            renameChat(chat.id);

        }
    );


    /* =====================================
       DELETE BUTTON
    ===================================== */

    const deleteButton =
        document.createElement("button");

    deleteButton.textContent =
        "Delete";

    deleteButton.classList.add(
        "delete-option"
    );


    deleteButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            closeChatMenu();

            deleteChat(chat.id);

        }
    );


    /* =====================================
       ADD OPTIONS
    ===================================== */

    menu.appendChild(
        renameButton
    );

    menu.appendChild(
        deleteButton
    );


    document.body.appendChild(
        menu
    );


    /* =====================================
       POSITION MENU
    ===================================== */

    const rect =
        button.getBoundingClientRect();


    menu.style.left =
        `${rect.right - 130}px`;

    menu.style.top =
        `${rect.bottom + 4}px`;

}


/* =========================================
   CLOSE CHAT MENU
========================================= */

function closeChatMenu() {

    const menu =
        document.getElementById(
            "activeChatMenu"
        );


    if (menu) {

        menu.remove();

    }

}


/* =========================================
   CLOSE MENU WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener(
    "click",
    function () {

        closeChatMenu();

    }
);

/* =========================================
   RENAME CHAT
========================================= */

function renameChat(chatId) {

    const chat =
        chats.find(
            chat =>
                chat.id === chatId
        );


    if (!chat) {
        return;
    }


    const newName =
        prompt(
            "Enter a new name:",
            chat.title
        );


    /*
     * User pressed Cancel
     */

    if (newName === null) {
        return;
    }


    const trimmedName =
        newName.trim();


    /*
     * Don't allow empty names
     */

    if (!trimmedName) {

        alert(
            "Chat name cannot be empty."
        );

        return;

    }


    /*
     * Update title
     */

    chat.title =
        trimmedName;


    /*
     * Save
     */

    saveChats();


    /*
     * Update UI
     */

    renderChatList();


    if (
        chat.id === currentChatId
    ) {

        chatTitle.textContent =
            chat.title;

    }

}

/* =========================================
   DELETE CHAT
========================================= */

function deleteChat(chatId) {

    const chat =
        chats.find(
            chat =>
                chat.id === chatId
        );


    if (!chat) {
        return;
    }


    /*
     * Ask for confirmation
     */

    const confirmed =
        confirm(
            `Delete "${chat.title}"?`
        );


    if (!confirmed) {
        return;
    }


    /*
     * Remove chat
     */

    chats =
        chats.filter(
            chat =>
                chat.id !== chatId
        );


    /*
     * If deleted chat was
     * the current chat
     */

    if (
        currentChatId === chatId
    ) {

        if (
            chats.length > 0
        ) {

            /*
             * Open another chat
             */

            currentChatId =
                chats[0].id;

        } else {

            /*
             * No chats left.
             * Create a new one.
             */

            currentChatId =
                null;

        }

    }


    /*
     * Save changes
     */

    saveChats();


    /*
     * If no chats remain,
     * create a new chat.
     */

    if (
        chats.length === 0
    ) {

        createNewChat();

        return;

    }


    /*
     * Update UI
     */

    renderChatList();

    renderCurrentChat();

}


/* =========================================
   RENDER CURRENT CHAT
========================================= */

function renderCurrentChat() {

    const chat =
        getCurrentChat();


    if (!chat) {
        return;
    }


    chatTitle.textContent =
        chat.title;


    chatBox.innerHTML = "";


    /*
     * Empty chat
     */

    if (
        chat.messages.length === 0
    ) {

        chatBox.innerHTML = `

            <div class="welcome">

                <h1>
                    How can I help you?
                </h1>

                <p>
                    Ask me anything.
                </p>

            </div>

        `;

        return;

    }


    /*
     * Render messages
     */

    chat.messages.forEach(
        message => {

            addMessageToUI(
                message.text,
                message.role
            );

        }
    );


    /*
     * Scroll to bottom
     */

    chatBox.scrollTop =
        chatBox.scrollHeight;

}


/* =========================================
   ADD MESSAGE TO UI
========================================= */

function addMessageToUI(
    text,
    role
) {

    const message =
        document.createElement("div");


    message.classList.add(
        "message"
    );


    if (role === "user") {

        message.classList.add(
            "user"
        );

        message.textContent =
            text;

    } else {

        message.classList.add(
            "ai"
        );

        /*
         * Convert Markdown to HTML
         */

        message.innerHTML =
            marked.parse(text);

    }


    chatBox.appendChild(message);

}


/* =========================================
   ADD MESSAGE
========================================= */

function addMessage(
    text,
    role
) {

    const chat =
        getCurrentChat();


    if (!chat) {
        return;
    }


    /*
     * Remove welcome screen
     */

    const welcome =
        chatBox.querySelector(
            ".welcome"
        );


    if (welcome) {

        welcome.remove();

    }


    /*
     * Save message
     */

    chat.messages.push({

        role: role,

        text: text

    });


    /*
     * Generate title from first
     * user message
     */

    if (
        role === "user" &&
        chat.messages.filter(
            m => m.role === "user"
        ).length === 1
    ) {

        chat.title =
            text.substring(0, 35);

        if (
            text.length > 35
        ) {

            chat.title += "...";

        }

    }


    saveChats();


    /*
     * Display message
     */

    addMessageToUI(
        text,
        role
    );


    /*
     * Update sidebar
     */

    chatTitle.textContent =
        chat.title;

    renderChatList();


    /*
     * Smooth scrolling
     */

    scrollToBottom();

}


/* =========================================
   SCROLL TO BOTTOM
========================================= */

function scrollToBottom() {

    chatBox.scrollTo({

        top:
            chatBox.scrollHeight,

        behavior:
            "smooth"

    });

}


/* =========================================
   THINKING INDICATOR
========================================= */

function showThinking() {

    /*
     * Remove existing indicator
     */

    removeThinking();


    const thinking =
        document.createElement("div");


    thinking.id =
        "thinkingIndicator";


    thinking.classList.add(
        "thinking-message"
    );


    thinking.innerHTML = `

        <span
            class="thinking-dot"
        ></span>

        <span
            class="thinking-dot"
        ></span>

        <span
            class="thinking-dot"
        ></span>

    `;


    chatBox.appendChild(
        thinking
    );


    scrollToBottom();


    return thinking;

}


/* =========================================
   REMOVE THINKING
========================================= */

function removeThinking() {

    const thinking =
        document.getElementById(
            "thinkingIndicator"
        );


    if (thinking) {

        thinking.remove();

    }

}


/* =========================================
   Complx API
========================================= */

async function askComplx() {

    const chat =
        getCurrentChat();


    if (!chat) {

        throw new Error(
            "No active chat"
        );

    }


    const url =
        "https://generativelanguage.googleapis.com/" +
        "v1beta/models/" +
        "gemini-3.6-flash:generateContent?key=" +
        API_KEY;


    /*
     * Convert our messages into
     * Complx's format.
     */

    const contents =
        chat.messages.map(
            message => ({

                role:
                    message.role === "user"
                        ? "user"
                        : "model",

                parts: [

                    {
                        text:
                            message.text
                    }

                ]

            })
        );


    const response =
        await fetch(
            url,
            {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify({

                        contents:
                            contents

                    })

            }
        );


    if (!response.ok) {

        const errorText =
            await response.text();

        console.error(
            "Complx API error:",
            errorText
        );


        throw new Error(
            `API Error: ${response.status}`
        );

    }


    const data =
        await response.json();


    /*
     * Extract Complx answer
     */

    const answer =
        data
            .candidates[0]
            .content
            .parts[0]
            .text;


    return answer;

}


/* =========================================
   SEND MESSAGE
========================================= */

async function sendMessage() {

    const prompt =
        userInput.value.trim();


    if (!prompt) {

        return;

    }


    /*
     * Make sure there is a chat
     */

    if (!currentChatId) {

        createNewChat();

    }


    /*
     * Add user message
     */

    addMessage(
        prompt,
        "user"
    );


    /*
     * Clear input
     */

    userInput.value = "";


    /*
     * Reset textarea height
     */

    userInput.style.height =
        "auto";


    /*
     * Disable send button
     *
     * We DON'T change its text.
     */

    sendButton.disabled =
        true;


    /*
     * Show AI thinking animation
     */

    showThinking();


    try {

        /*
         * Ask Complx using
         * complete conversation
         */

        const answer =
            await askComplx();


        /*
         * Remove animation
         */

        removeThinking();


        /*
         * Add AI response
         */

        addMessage(
            answer,
            "model"
        );


    } catch (error) {

        console.error(
            error
        );


        /*
         * Remove thinking animation
         */

        removeThinking();


        /*
         * Display error
         */

        addMessage(

            "Sorry, something went wrong while contacting Complx.",

            "model"

        );

    } finally {

        /*
         * Enable button
         */

        sendButton.disabled =
            false;


        /*
         * Focus input
         */

        userInput.focus();

    }

}


/* =========================================
   SEND BUTTON
========================================= */

sendButton.addEventListener(
    "click",
    sendMessage
);


/* =========================================
   ENTER KEY
========================================= */

userInput.addEventListener(
    "keydown",
    function (event) {

        /*
         * Enter = Send
         *
         * Shift + Enter = New line
         */

        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {

            event.preventDefault();

            sendMessage();

        }

    }
);


/* =========================================
   AUTO RESIZE TEXTAREA
========================================= */

userInput.addEventListener(
    "input",
    function () {

        /*
         * Reset height first
         */

        this.style.height =
            "auto";


        /*
         * Calculate new height
         */

        this.style.height =
            Math.min(
                this.scrollHeight,
                180
            ) + "px";

    }
);