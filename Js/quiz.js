const bonnesReponses = {
    q1: {
        lettre: "b",
        texte: "<title>"
    },
    q2: {
        lettre: "a",
        texte: "À la mise en forme et au stye des page web"
    },
    q3: {
        lettre: "a",
        texte: "img-fluid"
    },
    q4: {
        lettre: "a",
        texte: "Internet protocol"
    },
    q5: {
        lettre: "b",
        texte: "JavaScript"
    },
    q6: {
        lettre: "b",
        texte: "HTTPS"
    },
    q7: {
        lettre: "a",
        texte: "SELECT"
    },
    q8: {
        lettre: "b",
        texte: "def"
    },
    q9: {
        lettre: "a",
        texte: "Le point-virgule"
    },
    q10: {
        lettre: "b",
        texte: "<a>"
    }
};
const quizForm = document.getElementById("quizForm");
const resultatDiv = document.getElementById("resultat");
const scoreBox = document.getElementById("scoreBox");
const correctionList = document.getElementById("correctionList");
quizForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let score = 0;
    const total = 10;
    correctionList.innerHTML = "";
    for (let i = 1; i <= total; i++) {
        const cle = "q" + i;
        const radios = document.querySelectorAll('input[type="radio"]');
        let choixUtilisateur = null;
        radios.forEach(function(radio) {
            if (radio.checked && radio.name.trim() === cle) {
                choixUtilisateur = radio.value.trim();
            }
        });
        const bonne = bonnesReponses[cle];
        const estjuste = choixUtilisateur === bonne.lettre;
        if (estjuste) {
            score++;
        }
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.innerHTML = `<strong> Question ${i}: </strong>${bonne.texte}` +
            (estjuste ? `<span class = "badge bg-success ms-2"> Correct </span>` :
                `<span class="badge bg-danger ms-2"> Incorrect </span>`);
        correctionList.appendChild(li);

    }
    scoreBox.textContent = `Votre score: ${score} /${total}`;
    resultatDiv.classList.remove("d-none");
});