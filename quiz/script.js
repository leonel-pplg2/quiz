const LOCAL_STORAGE_ACCOUNTS = "battleQuizAccounts";
const LOCAL_STORAGE_QUESTIONS = "battleQuizQuestions";

const defaultAccounts = [
    {
        username: "admin",
        email: "admin@battlequiz.local",
        password: "admin123",
        role: "admin",
        avatar: "🧑‍🏫",
        points: 0,
        level: "Admin",
        completedQuizzes: 0
    },
    {
        username: "user",
        email: "user@battlequiz.local",
        password: "user123",
        role: "user",
        avatar: "👾",
        points: 0,
        level: "Beginner",
        completedQuizzes: 0
    }
];

let accounts = loadAccounts();
let questions = loadQuestions();
let questionQueue = [];
let currentUser = null;
let currentQuestion = 0;
let score = 0;
let editingIndex = null;
let photoDataUrl = "";

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const roleSelect = document.getElementById("role");
const loginMethod = document.getElementById("loginMethod");
const loginMethodMessage = document.getElementById("loginMethodMessage");
const userAvatarDisplay = document.getElementById("userAvatar");
const avatarSelect = document.getElementById("avatarSelect");
const loginBox = document.getElementById("login-box");
const registerBox = document.getElementById("register-box");
const quizBox = document.getElementById("quiz-box");
const adminBox = document.getElementById("admin-box");
const profileBox = document.getElementById("profile-box");
const navMenu = document.getElementById("navMenu");
const btnQuizNav = document.getElementById("btnQuizNav");
const btnProfileNav = document.getElementById("btnProfileNav");
const btnLeaderboardNav = document.getElementById("btnLeaderboardNav");
const btnAdminNav = document.getElementById("btnAdminNav");
const registerForm = document.getElementById("registerForm");
const registerUsername = document.getElementById("registerUsername");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const registerConfirm = document.getElementById("registerConfirm");
const goToRegister = document.getElementById("goToRegister");
const goToReset = document.getElementById("goToReset");
const backToLogin = document.getElementById("backToLogin");
const resetBox = document.getElementById("reset-box");
const resetForm = document.getElementById("resetForm");
const resetEmail = document.getElementById("resetEmail");
const resetPassword = document.getElementById("resetPassword");
const resetConfirm = document.getElementById("resetConfirm");
const backToLoginFromReset = document.getElementById("backToLoginFromReset");
const leaderboardBox = document.getElementById("leaderboard-box");
const leaderboardList = document.getElementById("leaderboardList");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const accountPanel = document.getElementById("accountPanel");
const currentRoleText = document.getElementById("currentRole");
const logoutBtn = document.getElementById("logoutBtn");
const userLabel = document.getElementById("userLabel");
const questionProgress = document.getElementById("questionProgress");
const questionDifficulty = document.getElementById("questionDifficulty");
const questionImage = document.getElementById("questionImage");
const resultMessage = document.getElementById("resultMessage");
const questionList = document.getElementById("questionList");
const questionForm = document.getElementById("questionForm");
const editQuestion = document.getElementById("editQuestion");
const answer0 = document.getElementById("answer0");
const answer1 = document.getElementById("answer1");
const answer2 = document.getElementById("answer2");
const answer3 = document.getElementById("answer3");
const photoInput = document.getElementById("photoInput");
const photoPreview = document.getElementById("photoPreview");
const correctSelect = document.getElementById("correct");
const difficultySelect = document.getElementById("difficulty");
const formTitle = document.getElementById("formTitle");
const profileStats = document.getElementById("profileStats");
const profileSummary = document.getElementById("profileSummary");
const clearFormBtn = document.getElementById("clearFormBtn");

function loadAccounts() {
    const stored = localStorage.getItem(LOCAL_STORAGE_ACCOUNTS);
    if (!stored) {
        localStorage.setItem(LOCAL_STORAGE_ACCOUNTS, JSON.stringify(defaultAccounts));
        return [...defaultAccounts];
    }
    try {
        return JSON.parse(stored);
    } catch {
        localStorage.setItem(LOCAL_STORAGE_ACCOUNTS, JSON.stringify(defaultAccounts));
        return [...defaultAccounts];
    }
}

function saveAccounts() {
    localStorage.setItem(LOCAL_STORAGE_ACCOUNTS, JSON.stringify(accounts));
}

function loadQuestions() {
    const stored = localStorage.getItem(LOCAL_STORAGE_QUESTIONS);
    if (!stored) {
        const defaultQuestions = [
            {
                question: "Ibukota Indonesia adalah?",
                answers: ["Bandung", "Jakarta", "Surabaya", "Medan"],
                correct: 1,
                difficulty: "Mudah",
                points: 10,
                photo: ""
            },
            {
                question: "2 + 2 = ?",
                answers: ["3", "4", "5", "6"],
                correct: 1,
                difficulty: "Mudah",
                points: 10,
                photo: ""
            },
            {
                question: "Jika tiga hari lalu adalah Senin, hari apa dua hari setelah besok?",
                answers: ["Selasa", "Rabu", "Kamis", "Jumat"],
                correct: 2,
                difficulty: "Sedang",
                points: 15,
                photo: ""
            },
            {
                question: "Sebuah kertas dilipat empat kali. Berapa jumlah sisi yang terlihat?",
                answers: ["8", "12", "16", "4"],
                correct: 2,
                difficulty: "Logika",
                points: 20,
                photo: ""
            }
        ];
        localStorage.setItem(LOCAL_STORAGE_QUESTIONS, JSON.stringify(defaultQuestions));
        return defaultQuestions;
    }
    try {
        return JSON.parse(stored);
    } catch {
        localStorage.removeItem(LOCAL_STORAGE_QUESTIONS);
        return loadQuestions();
    }
}

function saveQuestions() {
    localStorage.setItem(LOCAL_STORAGE_QUESTIONS, JSON.stringify(questions));
}

function setView(view) {
    [loginBox, registerBox, quizBox, adminBox, profileBox, resetBox, leaderboardBox].forEach(el => el.classList.add("hidden"));
    view.classList.remove("hidden");
}

function resetNavigation() {
    navMenu.classList.add("hidden");
    btnAdminNav.classList.add("hidden");
}

function showLogin() {
    setView(loginBox);
    resetNavigation();
    accountPanel.classList.add("hidden");
    currentUser = null;
    currentQuestion = 0;
    score = 0;
    editingIndex = null;
    photoDataUrl = "";
    loginForm.reset();
    questionForm.reset();
    if (avatarSelect) {
        avatarSelect.value = "👾";
    }
    formTitle.innerText = "Tambah Soal Baru";
    updateLoginMethod();
}

function showRegister() {
    setView(registerBox);
    accountPanel.classList.add("hidden");
    resetNavigation();
}

function showQuiz() {
    setView(quizBox);
    navMenu.classList.remove("hidden");
    accountPanel.classList.remove("hidden");
    currentRoleText.textContent = `${currentUser.username} • User`;
    userAvatarDisplay.textContent = currentUser.avatar || "👤";
    userLabel.textContent = `Logged in sebagai ${currentUser.username}`;
    btnAdminNav.classList.add("hidden");
    initializeQuiz();
}

function showProfile() {
    setView(profileBox);
    navMenu.classList.remove("hidden");
    accountPanel.classList.remove("hidden");
    if (currentUser && currentUser.role === "admin") {
        btnAdminNav.classList.remove("hidden");
    }
    userAvatarDisplay.textContent = currentUser.avatar || "👤";
    renderProfile();
}

function showLeaderboard() {
    setView(leaderboardBox);
    navMenu.classList.remove("hidden");
    accountPanel.classList.remove("hidden");
    if (currentUser && currentUser.role === "admin") {
        btnAdminNav.classList.remove("hidden");
    }
    userAvatarDisplay.textContent = currentUser.avatar || "👤";
    renderLeaderboard();
}

function showResetPassword() {
    setView(resetBox);
    accountPanel.classList.add("hidden");
    resetForm.reset();
}

function showAdmin() {
    setView(adminBox);
    navMenu.classList.remove("hidden");
    accountPanel.classList.remove("hidden");
    currentRoleText.textContent = `${currentUser.username} • Admin`;
    userAvatarDisplay.textContent = currentUser.avatar || "👤";
    btnAdminNav.classList.remove("hidden");
    renderQuestionList();
    clearQuestionForm();
}

function initializeQuiz() {
    currentQuestion = 0;
    score = 0;
    resultMessage.classList.add("hidden");
    document.querySelector("#quiz-box .quiz-content").classList.remove("hidden");
    questionQueue = selectQuestionsByLevel(currentUser.level);
    if (questionQueue.length === 0) {
        questionQueue = [...questions];
    }
    loadQuestion();
    nextBtn.classList.add("hidden");
}

function selectQuestionsByLevel(level) {
    const easy = questions.filter(q => q.difficulty === "Mudah");
    const medium = questions.filter(q => q.difficulty === "Sedang");
    const hard = questions.filter(q => q.difficulty === "Logika");

    if (level === "Beginner") {
        return shuffleArray([...easy, ...medium]).slice(0, Math.min(5, easy.length + medium.length));
    }
    if (level === "Intermediate") {
        return shuffleArray([...easy, ...medium, ...hard]).slice(0, Math.min(6, easy.length + medium.length + hard.length));
    }
    if (level === "Advanced") {
        return shuffleArray([...medium, ...hard]).slice(0, Math.min(6, medium.length + hard.length));
    }
    if (level === "Master") {
        return shuffleArray([...easy, ...medium, ...hard]);
    }
    return shuffleArray([...questions]);
}

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function updateProgress() {
    questionProgress.textContent = `Soal ${currentQuestion + 1} / ${questionQueue.length}`;
}

function loadQuestion() {
    const q = questionQueue[currentQuestion];
    questionEl.textContent = q.question;
    questionDifficulty.textContent = q.difficulty;
    questionDifficulty.className = `badge difficulty difficulty-${q.difficulty.toLowerCase()}`;
    answersEl.innerHTML = "";

    if (q.photo) {
        questionImage.src = q.photo;
        questionImage.classList.remove("hidden");
    } else {
        questionImage.classList.add("hidden");
    }

    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = answer;
        btn.classList.add("answer-btn");
        btn.onclick = () => handleAnswer(index, btn);
        answersEl.appendChild(btn);
    });

    nextBtn.classList.add("hidden");
    updateProgress();
}

function handleAnswer(index, btn) {
    const q = questionQueue[currentQuestion];
    const answerButtons = answersEl.querySelectorAll("button");

    answerButtons.forEach(button => button.disabled = true);

    if (index === q.correct) {
        score += q.points;
        if (currentUser && currentUser.role === "user") {
            currentUser.points += q.points;
            updateUserLevel();
            saveAccounts();
        }
        btn.classList.add("correct");
    } else {
        btn.classList.add("wrong");
        answerButtons[q.correct]?.classList.add("correct");
    }

    nextBtn.classList.remove("hidden");
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questionQueue.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector("#quiz-box .quiz-content").classList.add("hidden");
    nextBtn.classList.add("hidden");
    resultMessage.innerHTML = `
        <div class="result-card">
            <span class="badge">Selesai</span>
            <h2>Quiz Selesai</h2>
            <p>Skor Kuis: <strong>${score}</strong> poin</p>
            <p>Poin total kamu sekarang: <strong>${currentUser ? currentUser.points : score}</strong></p>
            <div class="button-row">
                <button class="primary-btn" type="button" onclick="startNewQuiz()">Main Lagi</button>
                <button class="ghost-btn" type="button" onclick="showProfile()">Lihat Profil</button>
            </div>
        </div>
    `;
    resultMessage.classList.remove("hidden");

    if (currentUser && currentUser.role === "user") {
        currentUser.completedQuizzes = (currentUser.completedQuizzes || 0) + 1;
        updateUserLevel();
        saveAccounts();
    }
}

function startNewQuiz() {
    showQuiz();
}

function handleLogin(event) {
    event.preventDefault();

    const rawInput = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const selectedMethod = loginMethod.value;
    const selectedRole = roleSelect.value;

    if (selectedMethod === "google") {
        const email = rawInput.toLowerCase();
        if (!/^\S+@gmail\.com$/i.test(email)) {
            alert("Gunakan alamat email Gmail yang valid untuk login Google.");
            return;
        }
        if (password.length < 6) {
            alert("Password Google minimal 6 karakter.");
            return;
        }

        let account = accounts.find(acc => acc.email.toLowerCase() === email && acc.role === "user");
        if (!account) {
            account = {
                username: email.split("@")[0],
                email,
                password,
                avatar: "👤",
                role: "user",
                points: 0,
                level: "Beginner",
                completedQuizzes: 0,
                google: true
            };
            accounts.push(account);
            saveAccounts();
        } else if (account.password !== password) {
            alert("Password tidak cocok untuk akun Google ini.");
            return;
        }

        currentUser = account;
        showQuiz();
        return;
    }

    const username = rawInput;
    const account = accounts.find(acc => acc.username === username && acc.password === password && acc.role === selectedRole);

    if (!account) {
        alert("Akun tidak ditemukan. Coba lagi dengan username, password, dan peran yang benar.");
        return;
    }

    currentUser = account;
    if (account.role === "admin") {
        showAdmin();
    } else {
        showQuiz();
    }
}

function handleRegister(event) {
    event.preventDefault();

    const username = registerUsername.value.trim();
    const email = registerEmail.value.trim().toLowerCase();
    const password = registerPassword.value.trim();
    const confirm = registerConfirm.value.trim();

    if (!username || !email || !password || !confirm) {
        alert("Isi semua kolom pendaftaran terlebih dahulu.");
        return;
    }
    if (password !== confirm) {
        alert("Password dan konfirmasi password tidak sama.");
        return;
    }
    if (accounts.some(acc => acc.username === username || acc.email === email)) {
        alert("Username atau email sudah terdaftar. Gunakan yang lain.");
        return;
    }

    const newAccount = {
        username,
        email,
        password,
        avatar: avatarSelect.value || "👾",
        role: "user",
        points: 0,
        level: "Beginner",
        completedQuizzes: 0,
        google: false
    };
    accounts.push(newAccount);
    saveAccounts();
    alert("Akun berhasil dibuat. Silakan masuk.");
    showLogin();
}

function renderProfile() {
    if (!currentUser) {
        showLogin();
        return;
    }

    const nextLevelTarget = getNextLevelThreshold(currentUser.points);
    const progressText = nextLevelTarget
        ? `${Math.max(0, nextLevelTarget - currentUser.points)} poin lagi untuk level berikutnya.`
        : "Kamu sudah mencapai level tertinggi.";

    profileStats.innerHTML = `
        <div class="stat-card">
            <h3>${currentUser.avatar || "👤"} ${currentUser.username}</h3>
            <p>${currentUser.role === "admin" ? "Admin" : "Player"}</p>
        </div>
        <div class="stat-card">
            <h3>${currentUser.level}</h3>
            <p>Level saat ini</p>
        </div>
        <div class="stat-card">
            <h3>${currentUser.points}</h3>
            <p>Total poin</p>
        </div>
        <div class="stat-card">
            <h3>${currentUser.completedQuizzes || 0}</h3>
            <p>Quiz selesai</p>
        </div>
    `;

    profileSummary.textContent = `Email: ${currentUser.email || "-"}. ${progressText}`;
}

function renderLeaderboard() {
    const sortedAccounts = [...accounts]
        .filter(acc => acc.role === "user")
        .sort((a, b) => b.points - a.points);

    leaderboardList.innerHTML = sortedAccounts.map((acc, index) => `
        <div class="question-card leaderboard-item">
            <header>
                <strong>#${index + 1} ${acc.username}</strong>
                <span>${acc.points} poin</span>
            </header>
            <p>Level: ${acc.level} · Quiz selesai: ${acc.completedQuizzes || 0}</p>
        </div>
    `).join("");
}

function handleResetPassword(event) {
    event.preventDefault();

    const email = resetEmail.value.trim().toLowerCase();
    const password = resetPassword.value.trim();
    const confirm = resetConfirm.value.trim();

    if (!email || !password || !confirm) {
        alert("Isi semua kolom reset password terlebih dahulu.");
        return;
    }
    if (password !== confirm) {
        alert("Password dan konfirmasi tidak cocok.");
        return;
    }

    const account = accounts.find(acc => acc.email.toLowerCase() === email);
    if (!account) {
        alert("Email tidak ditemukan. Gunakan email yang benar.");
        return;
    }

    account.password = password;
    saveAccounts();
    alert("Password berhasil diubah. Silakan login dengan password baru.");
    showLogin();
}

function renderQuestionList() {
    questionList.innerHTML = "";

    if (questions.length === 0) {
        questionList.innerHTML = `<p class="hint">Belum ada soal. Tambahkan soal baru dengan form di bawah.</p>`;
        return;
    }

    questions.forEach((q, index) => {
        const item = document.createElement("div");
        item.className = "question-card";
        item.innerHTML = `
            <header>
                <strong>Soal ${index + 1}</strong>
                <span>${q.difficulty}</span>
            </header>
            <p>${q.question}</p>
            ${q.photo ? `<img class="question-image" src="${q.photo}" alt="Preview Soal">` : ""}
            <small>${q.answers.map((answer, idx) => `${idx + 1}. ${answer}`).join(" • ")}</small>
            <div class="question-actions">
                <button type="button" class="secondary-btn edit-btn">Edit</button>
                <button type="button" class="ghost-btn delete-btn">Hapus</button>
            </div>
        `;

        item.querySelector(".edit-btn").onclick = () => editQuestionItem(index);
        item.querySelector(".delete-btn").onclick = () => deleteQuestion(index);

        questionList.appendChild(item);
    });
}

function editQuestionItem(index) {
    const q = questions[index];
    editingIndex = index;
    formTitle.textContent = "Ubah Soal";
    editQuestion.value = q.question;
    answer0.value = q.answers[0];
    answer1.value = q.answers[1];
    answer2.value = q.answers[2];
    answer3.value = q.answers[3];
    correctSelect.value = q.correct.toString();
    difficultySelect.value = q.difficulty;
    photoDataUrl = q.photo || "";
    if (photoDataUrl) {
        photoPreview.src = photoDataUrl;
        photoPreview.classList.remove("hidden");
    } else {
        photoPreview.classList.add("hidden");
    }
}

function deleteQuestion(index) {
    const confirmDelete = confirm(`Hapus soal nomor ${index + 1}?`);
    if (!confirmDelete) {
        return;
    }

    questions.splice(index, 1);
    saveQuestions();
    renderQuestionList();
    clearQuestionForm();
}

function clearQuestionForm() {
    editingIndex = null;
    formTitle.textContent = "Tambah Soal Baru";
    questionForm.reset();
    photoInput.value = "";
    photoDataUrl = "";
    photoPreview.src = "";
    photoPreview.classList.add("hidden");
}

function saveQuestion(event) {
    event.preventDefault();

    const questionText = editQuestion.value.trim();
    const newAnswers = [answer0.value.trim(), answer1.value.trim(), answer2.value.trim(), answer3.value.trim()];
    const correctIndex = Number(correctSelect.value);
    const difficulty = difficultySelect.value;
    const points = difficulty === "Mudah" ? 10 : difficulty === "Sedang" ? 15 : 20;

    if (!questionText || newAnswers.some(value => value === "")) {
        alert("Isi semua kolom soal dan jawaban terlebih dahulu.");
        return;
    }

    const newQuestion = {
        question: questionText,
        answers: newAnswers,
        correct: correctIndex,
        difficulty,
        points,
        photo: photoDataUrl
    };

    if (editingIndex !== null) {
        questions[editingIndex] = newQuestion;
    } else {
        questions.push(newQuestion);
    }

    saveQuestions();
    renderQuestionList();
    clearQuestionForm();
}

function handlePhotoUpload() {
    const file = photoInput.files[0];
    if (!file) {
        photoDataUrl = "";
        photoPreview.classList.add("hidden");
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        photoDataUrl = reader.result;
        photoPreview.src = photoDataUrl;
        photoPreview.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
}

function updateLoginMethod() {
    const method = loginMethod.value;
    if (method === "google") {
        usernameInput.placeholder = "email@gmail.com";
        roleSelect.value = "user";
        roleSelect.disabled = true;
        loginMethodMessage.textContent = "Gunakan akun Google dengan email Gmail untuk login.";
    } else {
        usernameInput.placeholder = "admin atau user";
        roleSelect.disabled = false;
        loginMethodMessage.textContent = "Admin: admin / admin123 · User: user / user123";
    }
}

function calculateLevel(points) {
    if (points < 40) return "Beginner";
    if (points < 100) return "Intermediate";
    if (points < 180) return "Advanced";
    return "Master";
}

function getNextLevelThreshold(points) {
    if (points < 40) return 40;
    if (points < 100) return 100;
    if (points < 180) return 180;
    return null;
}

function updateUserLevel() {
    if (!currentUser) return;
    currentUser.level = calculateLevel(currentUser.points);
}

loginMethod.addEventListener("change", updateLoginMethod);
registerForm.addEventListener("submit", handleRegister);
goToRegister.addEventListener("click", showRegister);
backToLogin.addEventListener("click", showLogin);
loginForm.addEventListener("submit", handleLogin);
nextBtn.addEventListener("click", nextQuestion);
logoutBtn.addEventListener("click", showLogin);
photoInput.addEventListener("change", handlePhotoUpload);
questionForm.addEventListener("submit", saveQuestion);
clearFormBtn.addEventListener("click", clearQuestionForm);
goToReset.addEventListener("click", showResetPassword);
resetForm.addEventListener("submit", handleResetPassword);
backToLoginFromReset.addEventListener("click", showLogin);
btnQuizNav.addEventListener("click", showQuiz);
btnProfileNav.addEventListener("click", showProfile);
btnLeaderboardNav.addEventListener("click", showLeaderboard);
btnAdminNav.addEventListener("click", showAdmin);

showLogin();
