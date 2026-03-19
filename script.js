const brandConfig = {
  brandName: "Votre Marque",
  bookingUrl: "https://calendly.com/",
};

const questions = [
  { id: 1, pillar: "Stratégie", text: "Votre direction a-t-elle une vision claire des usages IA prioritaires ?" },
  { id: 2, pillar: "Stratégie", text: "Des objectifs business liés à l'IA ont-ils été formalisés ?" },
  { id: 3, pillar: "Cas d'usage", text: "Avez-vous déjà identifié des cas d'usage IA concrets à forte valeur ?" },
  { id: 4, pillar: "Cas d'usage", text: "Vos cas d'usage sont-ils priorisés selon impact et faisabilité ?" },
  { id: 5, pillar: "Organisation", text: "Les responsabilités autour des projets IA sont-elles clairement définies ?" },
  { id: 6, pillar: "Organisation", text: "Les métiers et la direction travaillent-ils ensemble sur les sujets IA ?" },
  { id: 7, pillar: "Données", text: "Disposez-vous de données fiables et exploitables pour lancer des initiatives IA ?" },
  { id: 8, pillar: "Données", text: "La qualité, la sécurité et l'accès aux données sont-ils maîtrisés ?" },
  { id: 9, pillar: "Compétences", text: "Vos équipes ont-elles un niveau suffisant de compréhension des outils IA ?" },
  { id: 10, pillar: "Compétences", text: "Avez-vous prévu un plan d'acculturation ou de formation à l'IA ?" },
  { id: 11, pillar: "Pilotage", text: "Mesurez-vous les résultats, gains ou apprentissages des initiatives IA ?" },
  { id: 12, pillar: "Pilotage", text: "Avez-vous une feuille de route pour passer de tests à une démarche structurée ?" },
];

const answerScale = [
  { label: "Pas du tout", value: 0 },
  { label: "En réflexion", value: 1 },
  { label: "Partiellement", value: 2 },
  { label: "Oui", value: 3 },
];

const questionWrap = document.getElementById("questions");
const progressBar = document.getElementById("progressBar");
const progressLabel = document.getElementById("progressLabel");
const scoreBtn = document.getElementById("scoreBtn");
const resetBtn = document.getElementById("resetBtn");
const globalScoreEl = document.getElementById("globalScore");
const maturityTitleEl = document.getElementById("maturityTitle");
const maturityTextEl = document.getElementById("maturityText");
const pillarScoresEl = document.getElementById("pillarScores");
const recommendationsEl = document.getElementById("recommendations");
const personaPillsEl = document.getElementById("personaPills");
const leadForm = document.getElementById("leadForm");
const formMessage = document.getElementById("formMessage");
const ctaLink = document.getElementById("ctaLink");
const brandNameEl = document.getElementById("brandName");

ctaLink.href = brandConfig.bookingUrl;
brandNameEl.textContent = brandConfig.brandName;

document.title = `Diagnostic IA Express | ${brandConfig.brandName}`;

function renderQuestions() {
  questionWrap.innerHTML = questions.map((q, index) => `
    <article class="question-card">
      <div class="question-meta">
        <span class="question-pillar">${q.pillar}</span>
        <span>${index + 1}/${questions.length}</span>
      </div>
      <div class="question-text">${q.text}</div>
      <div class="answers">
        ${answerScale.map(answer => `
          <div class="answer-option">
            <input type="radio" name="question-${q.id}" id="q-${q.id}-${answer.value}" value="${answer.value}" />
            <label for="q-${q.id}-${answer.value}">${answer.label}</label>
          </div>
        `).join("")}
      </div>
    </article>
  `).join("");

  document.querySelectorAll('input[type="radio"]').forEach(input => {
    input.addEventListener('change', updateProgress);
  });
}

function updateProgress() {
  const answered = document.querySelectorAll('input[type="radio"]:checked').length;
  const pct = Math.round((answered / questions.length) * 100);
  progressLabel.textContent = `${answered} / ${questions.length} réponses`;
  progressBar.style.width = `${pct}%`;
}

function computeResults() {
  const answers = questions.map(q => {
    const selected = document.querySelector(`input[name="question-${q.id}"]:checked`);
    return {
      ...q,
      value: selected ? Number(selected.value) : 0,
      answered: Boolean(selected),
    };
  });

  const answeredCount = answers.filter(a => a.answered).length;
  if (answeredCount < questions.length) {
    alert("Merci de répondre à toutes les questions avant de calculer le score.");
    return null;
  }

  const total = answers.reduce((sum, item) => sum + item.value, 0);
  const max = questions.length * 3;
  const score = Math.round((total / max) * 100);

  const byPillar = Object.values(answers.reduce((acc, item) => {
    if (!acc[item.pillar]) acc[item.pillar] = { pillar: item.pillar, total: 0, count: 0 };
    acc[item.pillar].total += item.value;
    acc[item.pillar].count += 1;
    return acc;
  }, {})).map(p => ({
    ...p,
    score: Math.round((p.total / (p.count * 3)) * 100),
  }));

  return { score, byPillar };
}

function getMaturityProfile(score) {
  if (score < 35) {
    return {
      title: "Niveau 1 · Exploration",
      text: "Votre organisation voit le potentiel de l'IA mais manque encore de cadrage, de priorisation et d'appropriation. L'enjeu est de choisir les bons premiers cas d'usage et de structurer une trajectoire réaliste.",
      pills: ["Potentiel rapide", "Besoin de cadrage", "Décisions prioritaires"],
      recommendations: [
        ["Clarifier la vision", "Définissez 2 ou 3 objectifs business concrets avant de parler outils."],
        ["Choisir un cas d'usage pilote", "Lancez un sujet simple avec impact visible et données accessibles."],
        ["Acculturer les équipes", "Formez les décideurs et rassurez les opérationnels sur les bénéfices attendus."],
      ],
    };
  }
  if (score < 70) {
    return {
      title: "Niveau 2 · Structuration",
      text: "Vous avez déjà des bases et probablement quelques expérimentations. Le défi consiste maintenant à prioriser, industrialiser et installer une gouvernance claire pour accélérer sans dispersion.",
      pills: ["Bases existantes", "Industrialisation", "Pilotage"],
      recommendations: [
        ["Prioriser le portefeuille", "Classez vos initiatives selon impact, faisabilité et rapidité de déploiement."],
        ["Mettre en place une gouvernance", "Attribuez les rôles, les indicateurs et le rythme de revue des projets IA."],
        ["Sécuriser les données", "Travaillez la qualité, l'accès et les règles d'usage pour passer à l'échelle."],
      ],
    };
  }
  return {
    title: "Niveau 3 · Accélération",
    text: "Votre maturité est déjà avancée. Le prochain levier est le passage à l'échelle : standardiser les méthodes, mesurer plus finement la valeur créée et diffuser les bonnes pratiques dans l'organisation.",
    pills: ["Avancé", "Passage à l'échelle", "Création de valeur"],
    recommendations: [
      ["Standardiser les méthodes", "Formalisez vos approches pour reproduire les succès sur plusieurs métiers."],
      ["Mesurer la valeur", "Reliez chaque initiative à des gains concrets de productivité, qualité ou revenu."],
      ["Diffuser les usages", "Faites de vos réussites des cas internes inspirants pour accélérer l'adoption."],
    ],
  };
}

function renderResults(results) {
  globalScoreEl.textContent = results.score;

  const profile = getMaturityProfile(results.score);
  maturityTitleEl.textContent = profile.title;
  maturityTextEl.textContent = profile.text;
  personaPillsEl.innerHTML = profile.pills.map(p => `<span class="pill">${p}</span>`).join("");

  pillarScoresEl.innerHTML = results.byPillar.map(p => `
    <div class="pillar-row">
      <div class="pillar-row__top"><span>${p.pillar}</span><span>${p.score}/100</span></div>
      <div class="pillar-row__bar"><div class="pillar-row__fill" style="width:${p.score}%"></div></div>
    </div>
  `).join("");

  recommendationsEl.classList.remove("empty-state");
  recommendationsEl.innerHTML = profile.recommendations.map(([title, text]) => `
    <div class="recommendation-item">
      <strong>${title}</strong>
      <span>${text}</span>
    </div>
  `).join("");

  localStorage.setItem('diagnosticResults', JSON.stringify({ ...results, profile }));
  document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

scoreBtn.addEventListener('click', () => {
  const results = computeResults();
  if (results) renderResults(results);
});

resetBtn.addEventListener('click', () => {
  document.querySelectorAll('input[type="radio"]').forEach(input => input.checked = false);
  updateProgress();
  globalScoreEl.textContent = '--';
  maturityTitleEl.textContent = 'Complétez le diagnostic pour voir votre résultat';
  maturityTextEl.textContent = 'Votre niveau apparaîtra ici avec un débrief clair et actionnable.';
  pillarScoresEl.innerHTML = '';
  recommendationsEl.className = 'recommendations empty-state';
  recommendationsEl.textContent = 'Répondez au diagnostic pour obtenir des recommandations personnalisées.';
  personaPillsEl.innerHTML = '';
  localStorage.removeItem('diagnosticResults');
});

leadForm.addEventListener('submit', event => {
  event.preventDefault();

  const saved = localStorage.getItem('diagnosticResults');
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const company = document.getElementById('company').value.trim();
  const challenge = document.getElementById('challenge').value.trim();

  if (!saved) {
    formMessage.textContent = 'Commencez par compléter le diagnostic avant d’envoyer vos coordonnées.';
    return;
  }

  const results = JSON.parse(saved);
  const leadPayload = {
    firstName,
    lastName,
    email,
    company,
    challenge,
    score: results.score,
    maturity: results.profile.title,
    pillars: results.byPillar,
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem('latestLead', JSON.stringify(leadPayload));

  const summary = [
    `Nom: ${firstName} ${lastName}`,
    `Email: ${email}`,
    `Société: ${company}`,
    `Score global: ${results.score}/100`,
    `Niveau: ${results.profile.title}`,
    `Enjeu: ${challenge || 'Non renseigné'}`,
    '',
    'Scores par pilier:',
    ...results.byPillar.map(p => `- ${p.pillar}: ${p.score}/100`),
  ].join('\n');

  const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'synthese-diagnostic-ia.txt';
  link.click();
  URL.revokeObjectURL(url);

  formMessage.textContent = 'Votre synthèse a été générée. Vous pouvez maintenant proposer un rendez-vous via le bouton ci-dessous.';
});

renderQuestions();
updateProgress();
