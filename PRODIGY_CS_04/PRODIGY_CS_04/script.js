
const typingArea = document.getElementById("typingArea");
const logBox = document.getElementById("logBox");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");

let keyLogs = [];

typingArea.addEventListener("keydown", (event) => {
  const key = event.key;

  keyLogs.push(key);

  const span = document.createElement("span");
  span.textContent = `[ ${key} ] `;
  logBox.appendChild(span);
});

saveBtn.addEventListener("click", () => {
  const blob = new Blob([keyLogs.join(" ")], { type: "text/plain" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "keystroke_log.txt";
  link.click();
});

clearBtn.addEventListener("click", () => {
  keyLogs = [];
  logBox.innerHTML = "";
  typingArea.value = "";
});
