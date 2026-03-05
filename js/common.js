// Общие функции для всех сцен

// Параллакс эффект
function setupParallax(sceneId, bgClass) {
    const scene = document.getElementById(sceneId);
    if (!scene) return;

    // Создаем слой для параллакса
    const parallaxLayer = document.createElement('div');
    parallaxLayer.className = 'parallax-bg ' + bgClass;
    scene.appendChild(parallaxLayer);

    // Обработчик движения мыши
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        const moveX = (mouseX - 0.5) * 40;
        const moveY = (mouseY - 0.5) * 40;

        parallaxLayer.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
}

// Функция для плавного перехода на следующую сцену
function goToNextSceneWithFade(nextSceneUrl) {
    const overlay = document.createElement('div');
    overlay.className = 'fade-overlay';
    document.body.appendChild(overlay);

    setTimeout(() => {
        overlay.classList.add('fade-overlay-visible');
    }, 10);

    setTimeout(() => {
        window.location.href = nextSceneUrl;
    }, 1000);
}

// Функция для создания убегающей кнопки
function setupBouncingButton(buttonId) {
    const button = document.getElementById(buttonId);
    if (!button) return;

    button.addEventListener('mouseenter', function(e) {
        const maxX = window.innerWidth - this.offsetWidth - 50;
        const maxY = window.innerHeight - this.offsetHeight - 50;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        this.style.position = 'absolute';
        this.style.left = randomX + 'px';
        this.style.top = randomY + 'px';
        this.style.transition = 'all 0.2s ease';
    });
}

// Функция для создания эффекта матрицы (для сцены 7)
function createCodeRain(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

    for (let i = 0; i < 50; i++) {
        const codeLine = document.createElement('div');
        codeLine.className = 'code-line';
        codeLine.style.left = Math.random() * 100 + '%';
        codeLine.style.animationDuration = (Math.random() * 2 + 2) + 's';
        codeLine.style.animationDelay = Math.random() * 2 + 's';

        let line = '';
        const length = Math.floor(Math.random() * 20) + 10;
        for (let j = 0; j < length; j++) {
            line += chars[Math.floor(Math.random() * chars.length)];
        }
        codeLine.textContent = line;
        container.appendChild(codeLine);
    }
}

// Функция для создания конфетти (для сцены 9)
function createConfetti(containerId, count = 100) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4CAF50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];

    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = (Math.random() * 10 + 5) + 'px';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(confetti);
    }
}

// Функция для показа/скрытия элементов с анимацией
function showElementWithAnimation(elementId, className = '') {
    const el = document.getElementById(elementId);
    if (el) {
        el.classList.remove('hidden');
        setTimeout(() => {
            if (className) {
                el.classList.add(className);
            } else {
                el.classList.add('speech-bubble-visible');
            }
        }, 10);
    }
}

function hideElementWithAnimation(elementId, className = '') {
    const el = document.getElementById(elementId);
    if (el) {
        if (className) {
            el.classList.remove(className);
        } else {
            el.classList.remove('speech-bubble-visible');
        }
        setTimeout(() => {
            el.classList.add('hidden');
        }, 300);
    }
}

// Функция для появления персонажа
function showCharacter(characterId, positionClass) {
    const character = document.getElementById(characterId);
    if (character) {
        character.classList.remove('hidden');
        setTimeout(() => {
            if (positionClass === 'left') {
                character.classList.add('character-visible-left');
            } else if (positionClass === 'right') {
                character.classList.add('character-visible-right');
            } else if (positionClass === 'center') {
                character.classList.add('character-visible-center');
            } else if (positionClass === 'bottom') {
                character.classList.add('character-visible-bottom');
            }
        }, 10);
    }
}

// Функция для исчезновения персонажа
function hideCharacter(characterId, exitDirection) {
    const character = document.getElementById(characterId);
    if (character) {
        character.classList.remove('character-visible-left', 'character-visible-right', 'character-visible-center', 'character-visible-bottom');
        character.classList.add(`character-exit-${exitDirection}`);

        setTimeout(() => {
            character.classList.add('hidden');
            character.classList.remove(`character-exit-${exitDirection}`);
        }, 500);
    }
}

// Функция для обработки викторины
// Функция для обработки викторины
function setupQuiz(quizId, correctAnswer, onCorrectCallback) {
    const quizContainer = document.getElementById(quizId);
    if (!quizContainer) return;

    const options = quizContainer.querySelectorAll('.quiz-option');
    const feedback = document.getElementById('quiz-feedback');

    options.forEach(option => {
        option.addEventListener('click', function() {
            const isCorrect = this.dataset.value === correctAnswer;

            // Блокируем повторные клики
            options.forEach(opt => opt.style.pointerEvents = 'none');

            if (isCorrect) {
                this.classList.add('correct');
                feedback.textContent = this.dataset.feedback;
                feedback.className = 'quiz-feedback show feedback-correct';

                // Вызываем колбэк для показа кнопки далее через 2 секунды
                setTimeout(() => {
                    if (onCorrectCallback) {
                        onCorrectCallback();
                    }
                }, 2000);
            } else {
                this.classList.add('incorrect');
                feedback.textContent = this.dataset.feedback;
                feedback.className = 'quiz-feedback show feedback-incorrect';

                // Разблокируем через 2 секунды
                setTimeout(() => {
                    options.forEach(opt => {
                        opt.style.pointerEvents = 'auto';
                        opt.classList.remove('incorrect');
                    });
                    feedback.classList.remove('show');
                }, 2000);
            }
        });
    });
}

// Функция для появления викторины
function showQuiz(quizId) {
    const quiz = document.getElementById(quizId);
    if (quiz) {
        quiz.classList.remove('hidden');
        setTimeout(() => {
            quiz.classList.add('quiz-container-visible');
        }, 10);
    }
}

// Функция для появления кнопок выбора
function showChoiceButtons(buttonsId) {
    const buttons = document.getElementById(buttonsId);
    if (buttons) {
        buttons.classList.remove('hidden');
        setTimeout(() => {
            buttons.classList.add('button-container-visible');
        }, 10);
    }
}