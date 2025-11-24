let currentQuestionIndex = 0;
let score = 0;
const quizContainer = document.getElementById('quiz-container');
const resultsScreen = document.getElementById('results-screen');
const scoreText = document.getElementById('score-text');
const repeatButton = document.getElementById('repeat-button');

// --- Funciones de Lógica del Quiz ---

// 1. Inicia o reinicia el juego.
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultsScreen.style.display = 'none';
    quizContainer.style.display = 'block';
    loadQuestion();
}

// 2. Carga y muestra la pregunta actual.
function loadQuestion() {
    // Si ya no hay preguntas, muestra los resultados.
    if (currentQuestionIndex >= quizData.length) {
        showResults();
        return;
    }

    const currentQ = quizData[currentQuestionIndex];
    
    // Genera el HTML de la pregunta
    let questionHTML = `
        <p>Pregunta ${currentQuestionIndex + 1} de ${quizData.length}</p>
        <div class="question-text">${currentQ.question}</div>
    `;

    // Genera los botones de las opciones de respuesta
    currentQ.answerOptions.forEach((option, index) => {
        questionHTML += `<button 
                            class="answer-option" 
                            data-is-correct="${option.isCorrect}"
                            data-rationale="${option.rationale.replace(/"/g, '&quot;')}"
                            onclick="selectAnswer(this)">
                            ${option.text}
                        </button>`;
    });

    // Añade un espacio para el feedback y el botón Siguiente
    questionHTML += `
        <div id="feedback-area" class="feedback"></div>
        <button id="next-button" style="display:none; margin-top: 15px; padding: 10px 20px; background-color: #28a745; color: white; border: none; border-radius: 5px; cursor: pointer;" onclick="goToNextQuestion()">Siguiente Pregunta ➡️</button>
    `;

    quizContainer.innerHTML = questionHTML;
}

// 3. Evalúa la respuesta seleccionada por el usuario.
function selectAnswer(button) {
    // Deshabilitar todos los botones de opción después de seleccionar uno
    Array.from(quizContainer.getElementsByClassName('answer-option')).forEach(btn => {
        btn.disabled = true;
    });

    const isCorrect = button.getAttribute('data-is-correct') === 'true';
    const rationale = button.getAttribute('data-rationale');
    const feedbackArea = document.getElementById('feedback-area');

    if (isCorrect) {
        score++;
        button.classList.add('correct');
        feedbackArea.classList.add('correct');
        feedbackArea.innerHTML = `✅ ¡Correcto! Racional: ${rationale}`;
    } else {
        button.classList.add('incorrect');
        // Resaltar la respuesta correcta si el usuario se equivocó
        Array.from(quizContainer.getElementsByClassName('answer-option')).forEach(btn => {
            if (btn.getAttribute('data-is-correct') === 'true') {
                btn.style.border = '2px solid #155724'; // Borde verde para señalar la correcta
            }
        });
        
        feedbackArea.classList.add('incorrect');
        feedbackArea.innerHTML = `❌ Incorrecto. Racional: ${rationale}`;
    }
    
    feedbackArea.style.display = 'block';
    
    // Mostrar el botón para pasar a la siguiente pregunta
    document.getElementById('next-button').style.display = 'block';
}

// 4. Función para avanzar a la siguiente pregunta
function goToNextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

// 5. Muestra la pantalla final de resultados.
function showResults() {
    quizContainer.style.display = 'none';
    resultsScreen.style.display = 'block';
    scoreText.innerHTML = `Obtuviste **${score}** respuestas correctas de **${quizData.length}**.`;
}

// --- Evento del Botón de Repetir ---
repeatButton.addEventListener('click', startQuiz);

// --- Inicialización ---
// Asegurarse de que los datos de las preguntas existan antes de empezar.
if (quizData && quizData.length > 0) {
    startQuiz();
} else {
    quizContainer.innerHTML = "<p>Error: No se encontraron datos de preguntas en quiz_data.js.</p>";
}