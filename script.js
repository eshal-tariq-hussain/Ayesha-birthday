// PERSONALIZE THIS FILE BEFORE SHARING THE WEBSITE.
// Birthday PIN: use DDMM (for example, 7 May = "0705"). Change this to Ayeshu's birthday.
const BIRTHDAY_PIN = "1012";

// Write your own message here. It will appear on the scrapbook page.

const PERSONAL_MESSAGE = `Happiest birthday, my Ayeshhh🫶

I have spent some of the best years of my life with you, and I wish to spend all the years ahead by your side. I honestly believe you are one of the most precious gifts Allah has ever blessed me with, and I never, ever want to lose you. To me, you are the prettiest person I have ever seen, and you always will be.

I have shared almost everything with you, from the most sorrowful moments to the happiest ones, and I hope to keep sharing every little thing with you. I will always want your shoulder to lean on, just as I hope you will always find mine whenever you need it.

One of the best feelings in the world is simply holding your arm and walking beside you. There have been so many moments when I felt a little low, and you somehow always knew how to make things feel lighter. And there were times when I couldn't be there for you the way I wanted to, maybe because of lectures, labs, or other things maybe. But I hope you always know that even when I am not physically around, you are never any less important to me.

If I had to describe what you mean to me in just one line, it would be this: You are my comfort and my HOME.

I don't know what makes our friendship so special, but there is something about this bond that I can never put into words. The little things, the memories, the endless conversations, the laughter, and even the silences—everything about it is so precious to me. I wouldn't lose any of it for anything.

There is so much waiting for you ahead, so many beautiful things yet to come. And I want to see you achieve every single one of them. So don't you ever dare to stop dreaming. I will always be cheering for you!!!

And lastly, we've travelled together, eaten together, explored so many little things together, and made countless memories. And now, we're finally going to spend full days together! I honestly cannot wait for all the new memories we're about to make. Maybe this is just another beautiful chapter of our friendship.

Here's to us, to all the years we've spent together, and to all the countless ones still waiting for us. Love you mera baby so much!`;

document.getElementById("personalMessage").textContent = PERSONAL_MESSAGE;

let enteredPin = "";
const pinDots = [...document.querySelectorAll("#pinDisplay i")];
const pinHint = document.getElementById("pinHint");

function updatePin() {
  pinDots.forEach((dot, index) => dot.classList.toggle("filled", index < enteredPin.length));
}
function addKey(key) {
  if (key === "clear") enteredPin = "";
  else if (key === "back") enteredPin = enteredPin.slice(0, -1);
  else if (enteredPin.length < 4) enteredPin += key;
  updatePin();
  if (enteredPin.length === 4 && BIRTHDAY_PIN !== "DDMM") setTimeout(() => document.getElementById("pinEnter").click(), 250);
}
document.getElementById("keypad").addEventListener("click", event => {
  const key = event.target.dataset.key;
  if (key) addKey(key);
});
document.addEventListener("keydown", event => {
  if (!document.getElementById("page1").classList.contains("active")) return;
  if (/^[0-9]$/.test(event.key)) addKey(event.key);
  else if (event.key === "Backspace") addKey("back");
  else if (event.key === "Enter") document.getElementById("pinEnter").click();
});
document.getElementById("pinEnter").addEventListener("click", () => {
  if (BIRTHDAY_PIN === "DDMM") {
    pinHint.textContent = "Set Ayeshu's birthday PIN in script.js first (DDMM format).";
    return;
  }
  if (enteredPin === BIRTHDAY_PIN) showPage(2);
  else {
    pinHint.textContent = "Oops! That's not it. Try her birthday again 💛";
    enteredPin = "";
    updatePin();
  }
});

function showPage(number) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.getElementById(`page${number}`).classList.add("active");
  document.getElementById("progressBar").style.width = `${(number / 7) * 100}%`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("yesBtn").addEventListener("click", () => showPage(3));
document.getElementById("noBtn").addEventListener("click", () => {
  document.getElementById("readyHint").textContent = "Nope! 😌 Try again — this surprise is waiting for a YES!";
  document.getElementById("noBtn").animate(
    [{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(7px)" }, { transform: "translateX(0)" }],
    { duration: 300 }
  );
});

document.querySelectorAll(".next-btn").forEach(button => {
  button.addEventListener("click", () => showPage(Number(button.dataset.next)));
});

// Formspree sends Ayeshu's answers to the email connected to your form.
// Keep this endpoint private to your project; never put your email password here.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xaejyjqj";

async function sendAnswers(form, formType, submitButton) {
  const originalButtonText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = "SENDING...";

  const formData = new FormData(form);
  formData.append("form_type", formType);
  formData.append("_subject", formType === "Four Birthday Wishes" ? "Ayeshu sent her four birthday wishes 💛" : "Ayeshu described herself 💛");

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: formData,
      headers: { "Accept": "application/json" }
    });

    if (!response.ok) throw new Error("Form submission was not accepted");
    return true;
  } catch (error) {
    console.error("Could not send the form:", error);
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
    return false;
  }
}

document.getElementById("wishesForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById("wishStatus");

  status.textContent = "Sending your wishes... 💛";
  const sent = await sendAnswers(form, "Four Birthday Wishes", button);
  if (!sent) {
    status.textContent = "Oh no! Your wishes couldn't be sent. Please check your internet and try again.";
    showToast("Couldn't send just yet. Please try again.");
    return;
  }

  const wishes = [1, 2, 3, 4].map(n => `${n}. ${new FormData(form).get(`wish${n}`)}`).join("\n");
  try { localStorage.setItem("ayeshuBirthdayWishes", wishes); } catch (e) {}
  status.textContent = "Your four wishes have been sent! I can't wait to read them. 💛";
  showToast("Your wishes have been sent! 💛");
  setTimeout(() => showPage(5), 1300);
});

document.getElementById("describeForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const description = document.getElementById("description").value.trim();
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById("describeStatus");

  status.textContent = "Sending your answer... 💛";
  const sent = await sendAnswers(form, "One-line Self Description", button);
  if (!sent) {
    status.textContent = "Your answer couldn't be sent. Please check your internet and try again.";
    showToast("Couldn't send just yet. Please try again.");
    return;
  }

  try { localStorage.setItem("ayeshuDescription", description); } catch (e) {}
  status.textContent = `And that's exactly who you are: ${description} 💛 (Your answer has been sent!)`;
  showToast("Your answer has been sent! 💛");
});

document.querySelectorAll(".reason-card").forEach(card => {
  card.addEventListener("click", () => card.classList.toggle("flipped"));
});

document.getElementById("celebrateBtn").addEventListener("click", () => {
  launchConfetti();
  document.getElementById("finalNote").textContent = "Keep shining, Ayeshu. The best chapters are still ahead. 💛";
});
document.getElementById("restartBtn").addEventListener("click", () => {
  enteredPin = "";
  updatePin();
  pinHint.textContent = "Use the 4-digit day and month code set by your friend ♡";
  showPage(1);
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}
function launchConfetti() {
  const symbols = ["✦", "●", "♥", "✿", "★"];
  for (let i = 0; i < 75; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.color = Math.random() > .45 ? "#ffd52a" : "#fff4bd";
    piece.style.fontSize = `${12 + Math.random() * 16}px`;
    piece.style.animationDuration = `${2.5 + Math.random() * 3}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 6000);
  }
}

// Decorative black-and-yellow balloons, kept subtle behind the pages.
const balloonField = document.querySelector(".balloon-field");
for (let i = 0; i < 13; i++) {
  const balloon = document.createElement("span");
  balloon.className = "balloon";
  balloon.style.left = `${Math.random() * 100}%`;
  balloon.style.background = i % 2 ? "#ffd52a" : "#f4f0df";
  balloon.style.animationDuration = `${17 + Math.random() * 20}s`;
  balloon.style.animationDelay = `${-Math.random() * 30}s`;
  balloon.style.transform = `scale(${.65 + Math.random() * .55})`;
  balloonField.appendChild(balloon);
}
