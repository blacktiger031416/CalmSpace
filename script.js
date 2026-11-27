const recommendations = {
    stressed: {
        title: "Try a 2-minute breathing reset.",
        text: "Take a slow breath in, hold it briefly, and breathe out before returning to your work.",
    },
    anxious: {
        title: "Name one thing you can control.",
        text: "Write down the next small action you can take instead of trying to solve everything at once.",
    },
    tired: {
        title: "Take a short study break.",
        text: "Stand up, drink water, stretch your shoulders, and give your eyes a quiet minute.",
    },
    lonely: {
        title: "Read a peer encouragement note.",
        text: "A small reminder from another student can help you feel less alone today.",
    },
    okay: {
        title: "Save a helpful tool for later.",
        text: "This is a good moment to choose one coping tool you can use on a harder day.",
    },
};

const moodButtons = document.querySelectorAll("[data-mood]");
const selectedMood = document.querySelector("#selected-mood");
const recommendationTitle = document.querySelector("#recommendation-title");
const recommendationText = document.querySelector("#recommendation-text");
const resetButton = document.querySelector("#reset-check-in");

function setRecommendation(button) {
    const mood = button.dataset.mood;
    const recommendation = recommendations[mood];

    moodButtons.forEach((item) => item.classList.remove("is-selected"));
    button.classList.add("is-selected");

    selectedMood.textContent = `Selected mood: ${button.textContent}`;
    recommendationTitle.textContent = recommendation.title;
    recommendationText.textContent = recommendation.text;
}

function resetCheckIn() {
    moodButtons.forEach((item) => item.classList.remove("is-selected"));
    selectedMood.textContent = "No mood selected yet.";
    recommendationTitle.textContent = "Try a 2-minute breathing reset.";
    recommendationText.textContent = "Choose a mood above to get a support suggestion.";
}

moodButtons.forEach((button) => {
    button.addEventListener("click", () => setRecommendation(button));
});

resetButton.addEventListener("click", resetCheckIn);


const timerDuration = 120;
let breathingSecondsLeft = timerDuration;
let breathingTimerId = null;

const breathingTime = document.querySelector("#breathing-time");
const breathingStatus = document.querySelector("#breathing-status");
const timerMessage = document.querySelector("#timer-message");
const timerPanel = document.querySelector(".timer-panel");
const timerProgress = document.querySelector("#timer-progress");
const startTimerButton = document.querySelector("#start-timer");
const pauseTimerButton = document.querySelector("#pause-timer");
const resetTimerButton = document.querySelector("#reset-timer");
const timerRadius = 104;
const timerCircleLength = 2 * Math.PI * timerRadius;

timerProgress.style.strokeDasharray = timerCircleLength;
timerProgress.style.strokeDashoffset = timerCircleLength;

function formatBreathingTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

function updateBreathingDisplay() {
    const secondsElapsed = timerDuration - breathingSecondsLeft;
    const progress = secondsElapsed / timerDuration;

    breathingTime.textContent = formatBreathingTime(breathingSecondsLeft);
    timerProgress.style.strokeDashoffset = timerCircleLength * (1 - progress);
}

function finishBreathingTimer() {
    clearInterval(breathingTimerId);
    breathingTimerId = null;
    breathingStatus.textContent = "Done";
    timerMessage.textContent = "You finished a reset.";
    timerPanel.classList.remove("is-running");
}

function startBreathingTimer() {
    if (breathingTimerId !== null) {
        return;
    }

    if (breathingSecondsLeft <= 0) {
        breathingSecondsLeft = timerDuration;
        updateBreathingDisplay();
    }

    breathingStatus.textContent = "Breathe";
    timerMessage.textContent = "Stay with the timer. Slow breaths are enough.";
    timerPanel.classList.add("is-running");

    breathingTimerId = setInterval(() => {
        breathingSecondsLeft -= 1;
        updateBreathingDisplay();

        if (breathingSecondsLeft <= 0) {
            finishBreathingTimer();
        }
    }, 1000);
}

function pauseBreathingTimer() {
    if (breathingTimerId === null) {
        return;
    }

    clearInterval(breathingTimerId);
    breathingTimerId = null;
    breathingStatus.textContent = "Paused";
    timerMessage.textContent = "Paused. Start again when you are ready.";
    timerPanel.classList.remove("is-running");
}

function resetBreathingTimer() {
    clearInterval(breathingTimerId);
    breathingTimerId = null;
    breathingSecondsLeft = timerDuration;
    breathingStatus.textContent = "Ready";
    timerMessage.textContent = "Start a two-minute reset whenever you need a quiet pause.";
    timerPanel.classList.remove("is-running");
    updateBreathingDisplay();
}

startTimerButton.addEventListener("click", startBreathingTimer);
pauseTimerButton.addEventListener("click", pauseBreathingTimer);
resetTimerButton.addEventListener("click", resetBreathingTimer);
updateBreathingDisplay();


const journalPrompts = [
    "What is one thing that felt heavy today?",
    "What is one small thing you handled well today?",
    "What do you need less of right now?",
    "What would help you feel 5% calmer?",
    "Who or what made today a little easier?",
];

const journalPrompt = document.querySelector("#journal-prompt");
const newPromptButton = document.querySelector("#new-prompt");
const journalEntry = document.querySelector("#journal-entry");
const journalCount = document.querySelector("#journal-count");
const clearJournalButton = document.querySelector("#clear-journal");
let lastPromptIndex = 0;

function showRandomPrompt() {
    let randomIndex = Math.floor(Math.random() * journalPrompts.length);

    if (journalPrompts.length > 1) {
        while (randomIndex === lastPromptIndex) {
            randomIndex = Math.floor(Math.random() * journalPrompts.length);
        }
    }

    lastPromptIndex = randomIndex;
    journalPrompt.textContent = journalPrompts[randomIndex];
}

function updateJournalCount() {
    journalCount.textContent = `${journalEntry.value.length} / 280`;
}

function clearJournalEntry() {
    journalEntry.value = "";
    updateJournalCount();
    journalEntry.focus();
}

newPromptButton.addEventListener("click", showRandomPrompt);
journalEntry.addEventListener("input", updateJournalCount);
clearJournalButton.addEventListener("click", clearJournalEntry);
updateJournalCount();


const journalStorageKey = "calmspace-journal-entries";
let journalEntries = JSON.parse(localStorage.getItem(journalStorageKey)) || [];

const saveEntryButton = document.querySelector("#save-entry");
const entriesList = document.querySelector("#entries-list");
const entryTotal = document.querySelector("#entry-total");
const journalFeedback = document.querySelector("#journal-feedback");

function escapeHtml(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function storeJournalEntries() {
    localStorage.setItem(journalStorageKey, JSON.stringify(journalEntries));
}

function renderJournalEntries() {
    entryTotal.textContent = `${journalEntries.length} saved`;

    if (journalEntries.length === 0) {
        entriesList.innerHTML = '<p class="empty-entries">No saved entries yet.</p>';
        return;
    }

    entriesList.innerHTML = journalEntries.map((entry) => `
        <article class="entry-card">
            <div class="entry-topline">
                <p class="entry-date">${escapeHtml(entry.createdAt)}</p>
                <button class="delete-entry" type="button" data-entry-id="${entry.id}">Delete</button>
            </div>
            <p class="entry-prompt">${escapeHtml(entry.prompt)}</p>
            <p class="entry-text">${escapeHtml(entry.text)}</p>
        </article>
    `).join("");
}

function saveJournalEntry() {
    const text = journalEntry.value.trim();

    if (!text) {
        journalFeedback.textContent = "Write a short response before saving.";
        journalEntry.focus();
        return;
    }

    const entry = {
        id: Date.now(),
        prompt: journalPrompt.textContent,
        text,
        createdAt: new Date().toLocaleString(),
    };

    journalEntries.unshift(entry);
    storeJournalEntries();
    journalEntry.value = "";
    journalFeedback.textContent = "Entry saved on this device.";
    updateJournalCount();
    renderJournalEntries();
}

function deleteJournalEntry(entryId) {
    journalEntries = journalEntries.filter((entry) => entry.id !== entryId);
    storeJournalEntries();
    journalFeedback.textContent = "Entry deleted.";
    renderJournalEntries();
}

saveEntryButton.addEventListener("click", saveJournalEntry);
entriesList.addEventListener("click", (event) => {
    if (!event.target.matches(".delete-entry")) {
        return;
    }

    deleteJournalEntry(Number(event.target.dataset.entryId));
});
renderJournalEntries();
