const questions = [
    "Namma friendship-la unakku romba memorable moment edhu?",
    "Enna first time meet pannumbodhu unakku enna thonuchu?",
    "Enkitta unakku romba pidicha quality enna?",
    "Namma future-la serndhu panna aasai padura vishayam enna?",
    "Enakku nee solla ninaikkira oru vishayam enna?"
];

const quotes = [
    "Some memories are special because they have you in them. 💗",
    "Four years of friendship, countless memories! 🥹",
    "Distance can never change a true friendship. 💕",
    "Innum neraya memories create pannuvom! 🎀",
    "You will always be my special person. ❤️"
];

let currentQuestion = 0;
let answers = [];

function startSurprise() {
    currentQuestion = 0;
    answers = [];
    showQuestion();
}

function showQuestion() {
    document.getElementById("page").innerHTML = `
        <section class="question-screen">
            <h1>Question ${currentQuestion + 1} of 5 💗</h1>
            <h2>${questions[currentQuestion]}</h2>
            <textarea id="answerBox"
                placeholder="Un answer inga type pannu..."></textarea>
            <button onclick="submitAnswer()">Submit 💌</button>
        </section>
    `;
}

function submitAnswer() {
    const answer = document.getElementById("answerBox").value.trim();

    if (!answer) {
        alert("Answer type pannitu submit pannu! 💗");
        return;
    }

    answers.push(answer);

    document.getElementById("page").innerHTML = `
        <section class="quote-screen">
            <h1>Thank You! 🥹💗</h1>
            <p>${quotes[currentQuestion]}</p>
            <button onclick="nextQuestion()">Next →</button>
        </section>
    `;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showLetter();
    }
}

function showLetter() {
    const page = document.getElementById("page");

    document.body.classList.add("letter-mode");

    page.innerHTML = `
        <div class="letter-container">

            <h1>Happy Birthday Moni! ❤️</h1>

            <div class="letter-scroll" id="letterScroll">
                <div class="letter-text" id="letterText">

Moniiii... 🥹💗

Finally un birthday vandhuduchu!

Namma friendship start aagi
four years aagiduchu.

Indha four years-la evlo memories,
evlo happiness, evlo sandaigal!

Nee en life-la kidaicha
romba special person.

Namma serndhu siricha moments,
pesina conversations,
chinna chinna memories ellame
enakku romba special.

Distance namma rendu perayum
pirichu vachirundhaalum,
namma friendship eppovum maaradhu.

Un life-la nee ninaikkira
ella happiness-um kidaikkanum.

Un dreams ellame achieve pannu.

Innum neraya years
namma friendship continue aaganum.

Love you Moniiii! ❤️

Once again,
HAPPY BIRTHDAY! 🎂💗

With lots of love,
Your best friend ❤️

                </div>
            </div>
        </div>
    `;

    // Video starts ONLY when letter appears
    const video = document.getElementById("bgVideo");

    video.currentTime = 0;
    video.muted = false;

    video.play().then(() => {
        video.classList.add("playing");
    }).catch(() => {
        const playButton = document.createElement("button");
        playButton.textContent = "Play Our Memories 🎵";
        playButton.onclick = () => {
            video.play().then(() => {
                video.classList.add("playing");
                playButton.remove();
            });
        };
        page.appendChild(playButton);
    });

    // Letter scrolling
    const scrollBox = document.getElementById("letterScroll");
    let position = 0;

    function scrollLetter() {
        position += 0.35;
        scrollBox.scrollTop = position;

        const maxScroll =
            scrollBox.scrollHeight - scrollBox.clientHeight;

        if (position < maxScroll) {
            requestAnimationFrame(scrollLetter);
        }
    }

    setTimeout(() => {
        requestAnimationFrame(scrollLetter);
    }, 1500);
}