
"use strict";

/* =================================
   1. MATRIX DIGITAL RAIN
================================= */

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

const characters =
    "アイウエオカキクケコサシスセソタチツテト012345789";

const fontSize = 14;
let columns;
let drops;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    columns = Math.floor(canvas.width / fontSize);

    drops = Array.from(
        { length: columns },
        () => Math.random() * -100
    );
}

function drawMatrix() {
    ctx.fillStyle = "rgba(2, 5, 3, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00FF66";
    ctx.font = `${fontSize}px monospace`;

    drops.forEach((y, index) => {
        const character = characters[
            Math.floor(Math.random() * characters.length)
        ];

        ctx.fillText(
            character,
            index * fontSize,
            y * fontSize
        );

        if (
            y * fontSize > canvas.height &&
            Math.random() > 0.975
        ) {
            drops[index] = 0;
        }

        drops[index]++;
    });
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);
setInterval(drawMatrix, 60);


/* =================================
   2. TERMINAL ELEMENTS
================================= */

const form = document.getElementById("terminal-form");
const input = document.getElementById("command-input");
const output = document.getElementById("terminal-output");
 /* =================================
   2.1 TERMINAL COMMAND HISTORY
================================= */

const commandHistory = [];
let historyIndex = 0;

/* =================================
   3. OUTPUT FUNCTION
================================= */

function printLine(message, className = "") {
    const line = document.createElement("p");

    line.textContent = message;
    line.className = className;

    output.appendChild(line);
}


/* =================================
   4. COMMAND INTERPRETER
================================= */

function executeCommand(rawCommand) {

    const command = rawCommand.trim().toLowerCase();

    if (!command) return;

    printLine(`root@nexus:~$ ${rawCommand}`, "command-echo");

    switch (command) {

        case "help":
            printLine("AVAILABLE COMMANDS", "terminal-green");
            printLine("whoami       Identify operator");
            printLine("projects     List experiments");
            printLine("skills       Display technologies");
            printLine("notes        Development logs");
            printLine("github       Open GitHub profile");
            printLine("clear        Clear terminal");
            printLine("help         List available commands");
            break;

        case "whoami":
            printLine("JEEVAN ELANTHIRAIYAN", "terminal-green");
            printLine("Computer Science student.");
            printLine("Interested in software, networking and cloud infrastructure.");
            break;

        case "projects":
            printLine("ENGINEERING EXPERIMENTS", "terminal-green");
            printLine("[001] NEXUS - Personal terminal interface");
            printLine("[002] NETWORK MONITOR - Planned");
            printLine("[003] CLOUD LAB - Planned");
            break;

        case "skills":
            printLine("CURRENT TECHNOLOGIES", "terminal-green");
            printLine("HTML / CSS / JavaScript");
            printLine("Java / Python");
            printLine("Git / GitHub");
            printLine("EXPLORING: Linux / Cloud / Networking");
            break;

        case "notes":
            printLine("FIELD NOTES", "terminal-green");
            printLine("25.12.26 - Initialized NEXUS.");
            printLine("25.12.26 - Implemented terminal interface.");
            printLine("25.12.26 - Practising Git version control.");
            break;

        case "github":
            printLine("Opening GitHub profile...", "terminal-green");
            window.open(
                "https://github.com/jeevanelan",
                "_blank",
                "noopener,noreferrer"
            );
            break;

        case "clear":
            output.textContent = "";
            break;

        default:
            printLine(
                `Command not found: ${command}`,
                "error"
            );
            printLine("Type 'help' to see available commands.");
    }
}


/* =================================
   5. HANDLE USER INPUT
================================= */

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const command = input.value.trim();

    if (!command) return;

    commandHistory.push(command);
    historyIndex = commandHistory.length;

    executeCommand(command);

    input.value = "";

    output.scrollTop = output.scrollHeight;
});
input.addEventListener("keydown", function(event) {

    if (event.key === "ArrowUp") {

        event.preventDefault();

        if (historyIndex > 0) {
            historyIndex--;
            input.value = commandHistory[historyIndex];
        }

    } else if (event.key === "ArrowDown") {

        event.preventDefault();

        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            input.value = commandHistory[historyIndex];
        } else {
            historyIndex = commandHistory.length;
            input.value = "";
        }

    }

});
function brokenTest( {