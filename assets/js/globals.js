const settings = { size: 10, words: 15 };
let currentCat = "";
let currentLevel = 0;
let placedWords = {};
let foundWords = new Set();
let animationsEnabled = true;
let foundColors = {};
let boardData = [];
let levelCompleted = false;

let hintPopupRunning = false;
let hintQueue = [];
let hintPopupTimer = null;
let menuPreviousScreen = "start";

const menuScreens = [ 
    'settings-screen','achievements-screen','profile-screen',
    'daily-screen','daily-reward-screen','shop-screen','tutorial-screen'
];
const ignoreScreens = [
    'settings-screen','themes-screen','about-screen'
];

let unlockedAchievements = JSON.parse(localStorage.getItem("unlockedAchievements") || "[]");




let unlockedLevels = JSON.parse(localStorage.getItem("unlockedLevels") || "{}");
const diffs = ["easy", "medium", "hard"];

let coins = Number(localStorage.getItem("coins") || 0);
let hints = Number(localStorage.getItem("hints") || 3);
if (isNaN(coins)) coins = 0;