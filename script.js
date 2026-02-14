/* ===== Smooth Typewriter Preserving HTML & Colored Spans ===== */
function typewriterWithColors(element, htmlText, speed = 30, callback) {
    let i = 0;

    function next() {
        if (i >= htmlText.length) {
            if (callback) callback();
            return;
        }

        if (htmlText[i] === "<") {
            // Detect full HTML tag
            const end = htmlText.indexOf(">", i);
            const tag = htmlText.slice(i, end + 1);
            const temp = document.createElement("span");
            temp.innerHTML = tag;

            Array.from(temp.childNodes).forEach(node => element.appendChild(node));

            i = end + 1;
            setTimeout(next, speed);
        } else {
            // Plain character outside tag
            const span = document.createElement("span");
            span.textContent = htmlText[i];
            span.style.opacity = 0;
            span.style.display = "inline-block";
            span.style.transform = "translateY(5px)";
            span.style.transition = "opacity 0.3s ease, transform 0.3s ease";

            element.appendChild(span);

            setTimeout(() => {
                span.style.opacity = 1;
                span.style.transform = "translateY(0)";
            }, 20);

            i++;
            setTimeout(next, speed + Math.random() * 10);
        }
    }

    next();
}

/* ===== Elements ===== */
const nameEl = document.getElementById("name");
const whoamiEl = document.getElementById("whoami");
const footerEl = document.getElementById("footer");

/* ===== Typewriter Sequence ===== */
typewriterWithColors(nameEl, "Masato_Shi", 90, () => {
    typewriterWithColors(
        whoamiEl,
        "$ whoami → developer & security_researcher",
        45,
        () => {
            const footerText = `crafted_with_<span class="heart">❤</span>_by_ heng<span class="year">• 2026</span>`;
            typewriterWithColors(footerEl, footerText, 30);
        }
    );
});


/* ===== Matrix Background ===== */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "01";
const fontSize = 16;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array.from({ length: columns }, () => Math.random() * canvas.height);

function drawMatrix() {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff88";
    ctx.font = fontSize + "px monospace";

    drops.forEach((y, i) => {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}

setInterval(drawMatrix, 33);

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.random() * canvas.height);
});