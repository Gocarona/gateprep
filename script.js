// --- 1. EMBEDDED QUESTION DATABASE ---
// Add or replace your questions here directly instead of using a JSON file.
// Note: correctAnswer is the 0-based index of the options array.
const questionDatabase = [
  {
    question: "A continuous-time signal x(t) = cos(200πt) is sampled at 150 Hz. What will be the aliased frequency in the sampled signal?",
    options: [
      "50 Hz",
      "100 Hz",
      "150 Hz",
      "200 Hz"
    ],
    correctAnswer: 0,
    explanation: "The original frequency is 100 Hz because cos(200πt) = cos(2π100t). Sampling frequency fs = 150 Hz. Aliased frequency = |fs - f| = |150 - 100| = 50 Hz."
  },
  {
    question: "For a system with transfer function H(s) = 10/(s+2), the steady-state gain is:",
    options: [
      "2",
      "5",
      "10",
      "0"
    ],
    correctAnswer: 1,
    explanation: "Steady-state gain is obtained by evaluating H(0). Therefore H(0) = 10/2 = 5."
  },
  {
    question: "The Fourier Transform of δ(t−2) is:",
    options: [
      "1",
      "e^(−j2ω)",
      "e^(j2ω)",
      "δ(ω−2)"
    ],
    correctAnswer: 1,
    explanation: "Using the time shifting property of Fourier Transform, δ(t−t0) ↔ e^(−jωt0). Here t0 = 2."
  },
  {
    question: "In a common emitter BJT amplifier, the phase difference between input and output voltage is:",
    options: [
      "0°",
      "45°",
      "90°",
      "180°"
    ],
    correctAnswer: 3,
    explanation: "A common emitter amplifier provides phase inversion, hence the output is shifted by 180° with respect to the input."
  },
  {
    question: "The eigenvalues of matrix [[2,0],[0,5]] are:",
    options: [
      "2 and 5",
      "7 and 10",
      "1 and 5",
      "0 and 10"
    ],
    correctAnswer: 0,
    explanation: "For a diagonal matrix, eigenvalues are simply the diagonal elements."
  },
  {
    question: "If the Laplace Transform of f(t) is F(s), then Laplace Transform of t·f(t) is:",
    options: [
      "F(s+1)",
      "−dF(s)/ds",
      "sF(s)",
      "F(s)/s"
    ],
    correctAnswer: 1,
    explanation: "Using Laplace property: L{t·f(t)} = −dF(s)/ds."
  },
  {
    question: "A signal x(t) has energy E and is passed through a system with gain 3. The output energy becomes:",
    options: [
      "3E",
      "6E",
      "9E",
      "E/3"
    ],
    correctAnswer: 2,
    explanation: "Energy scales as square of amplitude gain. Hence output energy = 3²E = 9E."
  },
  {
    question: "The region of convergence of a causal stable LTI system must:",
    options: [
      "Include the origin",
      "Include the jω-axis",
      "Exclude poles",
      "Be finite"
    ],
    correctAnswer: 1,
    explanation: "For a stable LTI system, Fourier Transform must exist, therefore ROC must include the jω-axis."
  },
  {
    question: "For the differential equation d²y/dt² + 4dy/dt + 4y = 0, the system is:",
    options: [
      "Underdamped",
      "Overdamped",
      "Critically damped",
      "Unstable"
    ],
    correctAnswer: 2,
    explanation: "Characteristic equation is s² + 4s + 4 = (s+2)². Repeated real roots indicate critical damping."
  },
  {
    question: "The probability density function of a Gaussian random variable is completely determined by:",
    options: [
      "Mean only",
      "Variance only",
      "Mean and variance",
      "Mean and median"
    ],
    correctAnswer: 2,
    explanation: "A Gaussian random variable is fully characterized by its mean (μ) and variance (σ²)."
  },
  {
    question: "The Nyquist rate for a signal bandlimited to 5 kHz is:",
    options: [
      "2.5 kHz",
      "5 kHz",
      "10 kHz",
      "20 kHz"
    ],
    correctAnswer: 2,
    explanation: "Nyquist sampling theorem states sampling frequency must be at least twice the highest frequency component."
  },
  {
    question: "If A and B are independent events with P(A)=0.5 and P(B)=0.4, then P(A∩B) is:",
    options: [
      "0.9",
      "0.2",
      "0.1",
      "0.5"
    ],
    correctAnswer: 1,
    explanation: "For independent events: P(A∩B)=P(A)×P(B)=0.5×0.4=0.2."
  },
  {
    question: "The impulse response of an ideal low-pass filter is:",
    options: [
      "Sinc function",
      "Exponential function",
      "Delta function",
      "Step function"
    ],
    correctAnswer: 0,
    explanation: "The impulse response of an ideal LPF is a sinc function obtained from inverse Fourier Transform of rectangular spectrum."
  },
  {
    question: "For a periodic signal, Parseval’s theorem relates:",
    options: [
      "Frequency and phase",
      "Energy in time and frequency domains",
      "Bandwidth and power",
      "Amplitude and delay"
    ],
    correctAnswer: 1,
    explanation: "Parseval’s theorem states total energy/power remains same in time and frequency domains."
  },
  {
    question: "A 4-bit ADC has reference voltage 8V. Resolution is:",
    options: [
      "0.25 V",
      "0.5 V",
      "1 V",
      "2 V"
    ],
    correctAnswer: 1,
    explanation: "Resolution = Vref / (2^n) = 8/16 = 0.5V."
  },
   {
    question: "The Z-transform of u[n] is:",
    options: [
      "1/(1-z⁻¹)",
      "z/(z-1)",
      "1/(z-1)",
      "z/(1-z)"
    ],
    correctAnswer: 1,
    explanation: "The Z-transform of the unit step sequence u[n] is z/(z−1) with ROC |z| > 1."
  },
  {
    question: "For a causal LTI system to be stable, all poles must lie:",
    options: [
      "On the imaginary axis",
      "Inside the unit circle",
      "In the left half of the s-plane",
      "Outside the unit circle"
    ],
    correctAnswer: 2,
    explanation: "A continuous-time causal LTI system is stable only if all poles are located in the left half of the s-plane."
  },
  {
    question: "The determinant of matrix [[1,2],[3,4]] is:",
    options: [
      "-2",
      "2",
      "10",
      "0"
    ],
    correctAnswer: 0,
    explanation: "Determinant = (1×4) − (2×3) = 4 − 6 = −2."
  },
  {
    question: "The bandwidth of an FM signal is approximately determined using:",
    options: [
      "Shannon theorem",
      "Carson’s rule",
      "Nyquist criterion",
      "Superposition theorem"
    ],
    correctAnswer: 1,
    explanation: "FM bandwidth is approximated using Carson’s rule: BW = 2(Δf + fm)."
  },
  {
    question: "A silicon diode typically has a forward voltage drop of:",
    options: [
      "0.1V",
      "0.3V",
      "0.7V",
      "1.5V"
    ],
    correctAnswer: 2,
    explanation: "A silicon PN junction diode typically conducts at approximately 0.7V forward bias."
  },
  {
    question: "The inverse Laplace transform of 1/s² is:",
    options: [
      "1",
      "t",
      "e^t",
      "δ(t)"
    ],
    correctAnswer: 1,
    explanation: "L⁻¹{1/s²} = t."
  },
  {
    question: "Which modulation technique provides the best noise immunity?",
    options: [
      "AM",
      "DSB-SC",
      "FM",
      "SSB"
    ],
    correctAnswer: 2,
    explanation: "Frequency Modulation has superior noise immunity due to constant amplitude transmission."
  },
  {
    question: "If two resistors 6Ω and 3Ω are connected in parallel, the equivalent resistance is:",
    options: [
      "9Ω",
      "2Ω",
      "1Ω",
      "18Ω"
    ],
    correctAnswer: 1,
    explanation: "Equivalent resistance = (6×3)/(6+3) = 18/9 = 2Ω."
  },
  {
    question: "The Fourier series representation exists for signals satisfying:",
    options: [
      "Dirichlet conditions",
      "Newton’s laws",
      "Kirchhoff’s laws",
      "Laplace conditions"
    ],
    correctAnswer: 0,
    explanation: "A periodic signal must satisfy Dirichlet conditions for Fourier series existence."
  },
  {
    question: "The output of an XOR gate is HIGH when:",
    options: [
      "Both inputs are same",
      "Both inputs are LOW",
      "Inputs are different",
      "One input is always HIGH"
    ],
    correctAnswer: 2,
    explanation: "An XOR gate produces HIGH output only when inputs are unequal."
  },
  {
    question: "The unit of electric flux density is:",
    options: [
      "Coulomb",
      "Volt/meter",
      "Coulomb/m²",
      "Newton"
    ],
    correctAnswer: 2,
    explanation: "Electric flux density D is measured in Coulomb per square meter."
  },
  {
    question: "A discrete-time system is BIBO stable if:",
    options: [
      "Impulse response is finite",
      "Impulse response is absolutely summable",
      "Output is periodic",
      "Input is sinusoidal"
    ],
    correctAnswer: 1,
    explanation: "For BIBO stability, Σ|h[n]| must converge."
  },
  {
    question: "The modulation index for AM should generally be:",
    options: [
      "Greater than 1",
      "Equal to 0",
      "Less than or equal to 1",
      "Infinite"
    ],
    correctAnswer: 2,
    explanation: "To avoid overmodulation and distortion, AM modulation index must be ≤ 1."
  },
  {
    question: "Thevenin equivalent voltage is:",
    options: [
      "Short-circuit current",
      "Open-circuit voltage",
      "Load voltage",
      "Peak voltage"
    ],
    correctAnswer: 1,
    explanation: "Thevenin voltage is the open-circuit voltage across the output terminals."
  },
  {
    question: "The characteristic impedance of free space is approximately:",
    options: [
      "50Ω",
      "75Ω",
      "120π Ω",
      "3770Ω"
    ],
    correctAnswer: 2,
    explanation: "Intrinsic impedance of free space η₀ = 120π Ω ≈ 377Ω."
  },
  {
    question: "In an 8085 microprocessor, the accumulator is:",
    options: [
      "8-bit register",
      "16-bit register",
      "32-bit register",
      "4-bit register"
    ],
    correctAnswer: 0,
    explanation: "The accumulator in 8085 is an 8-bit special-purpose register."
  },
  {
    question: "The convolution of any signal with δ(t) results in:",
    options: [
      "Zero",
      "Shifted signal",
      "Original signal",
      "Differentiated signal"
    ],
    correctAnswer: 2,
    explanation: "Delta function is the identity element in convolution."
  },
  {
    question: "For a transmission line, VSWR equals 1 when:",
    options: [
      "Load is open-circuited",
      "Load is short-circuited",
      "Perfect impedance matching occurs",
      "Reflection coefficient is infinite"
    ],
    correctAnswer: 2,
    explanation: "VSWR = 1 indicates no reflections and perfect impedance matching."
  },
  {
    question: "The energy stored in an inductor is:",
    options: [
      "(1/2)LI²",
      "(1/2)CV²",
      "IV",
      "L/I"
    ],
    correctAnswer: 0,
    explanation: "Energy stored in an inductor is W = (1/2)LI²."
  },
  {
    question: "If x[n] is a real sequence, then X(e^jω) satisfies:",
    options: [
      "Odd symmetry",
      "Conjugate symmetry",
      "Periodicity only",
      "Anti-symmetry"
    ],
    correctAnswer: 1,
    explanation: "For real sequences, DTFT satisfies conjugate symmetry: X(e^jω)=X*(e^−jω)."
  }
];
  
  // --- 2. CONFIGURATION & STATE ---
  const MAX_QUESTIONS = 30;
  const TIME_LIMIT_MINUTES = 50;
  
  let questions = [];
  let currentQuestionIndex = 0;
  let score = 0;
  let userAnswers = []; // Stores objects: { qNum, isCorrect }
  let timerInterval;
  let timeLeft = TIME_LIMIT_MINUTES * 60;
  
  // DOM Elements
  const views = {
      landing: document.getElementById('landing-page'),
      quiz: document.getElementById('quiz-page'),
      result: document.getElementById('result-page')
  };
  
  // --- 3. UTILITY FUNCTIONS ---
  
  // Fisher-Yates Shuffle
  function shuffleArray(array) {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
  }
  
  // Switch Views
  function showView(viewName) {
      Object.values(views).forEach(v => v.classList.remove('active'));
      views[viewName].classList.add('active');
  }
  
  // Format Time
  function formatTime(seconds) {
      const m = Math.floor(seconds / 60).toString().padStart(2, '0');
      const s = (seconds % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
  }
  
  // --- 4. INITIALIZATION ---
  
  document.addEventListener('DOMContentLoaded', () => {
      // Load high score from local storage
      const highScore = localStorage.getItem('gatePrepHighScore') || 0;
      document.getElementById('high-score').textContent = highScore;
  
      // Load questions directly from the variable above instead of fetching
      let processedData = questionDatabase.map(q => {
          return {
              ...q,
              correctString: q.options[q.correctAnswer] 
          };
      });
      
      // Shuffle all questions and pick the max amount
      questions = shuffleArray(processedData).slice(0, MAX_QUESTIONS);
  });
  
  // --- 5. QUIZ LOGIC ---
  
  document.getElementById('start-btn').addEventListener('click', startQuiz);
  
  function startQuiz() {
      if (questions.length === 0) {
          alert("No questions available.");
          return;
      }
      
      // Reset State
      currentQuestionIndex = 0;
      score = 0;
      userAnswers = [];
      timeLeft = TIME_LIMIT_MINUTES * 60;
      
      // UI Updates
      showView('quiz');
      startTimer();
      renderQuestion();
  }
  
  function startTimer() {
      clearInterval(timerInterval);
      document.getElementById('timer').textContent = formatTime(timeLeft);
      
      timerInterval = setInterval(() => {
          timeLeft--;
          document.getElementById('timer').textContent = formatTime(timeLeft);
          
          if (timeLeft <= 0) {
              clearInterval(timerInterval);
              submitQuiz(); // Auto submit when time runs out
          }
      }, 1000);
  }
  
  function renderQuestion() {
      const q = questions[currentQuestionIndex];
      
      // Update Header
      document.getElementById('current-q-num').textContent = currentQuestionIndex + 1;
      document.getElementById('progress-bar').style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
      
      // Render Text
      document.getElementById('question-text').textContent = `${currentQuestionIndex + 1}. ${q.question}`;
      
      // Hide Explanation initially
      const expContainer = document.getElementById('explanation-container');
      expContainer.classList.add('hidden');
      
      // Render Options (Shuffled)
      const optionsContainer = document.getElementById('options-container');
      optionsContainer.innerHTML = '';
      
      const shuffledOptions = shuffleArray(q.options);
      
      // Check if this question was already answered (for navigating back)
      const previousAnswer = userAnswers.find(ans => ans.qIndex === currentQuestionIndex);
  
      shuffledOptions.forEach(opt => {
          const btn = document.createElement('button');
          btn.classList.add('option-btn');
          btn.textContent = opt;
          
          // If already answered, disable and show colors
          if (previousAnswer) {
              btn.disabled = true;
              if (opt === q.correctString) {
                  btn.classList.add('correct');
              } else if (opt === previousAnswer.selectedString && !previousAnswer.isCorrect) {
                  btn.classList.add('wrong');
              }
              expContainer.classList.remove('hidden');
              document.getElementById('explanation-text').textContent = q.explanation;
          } else {
              // Click Event for new answer
              btn.addEventListener('click', () => handleOptionSelection(btn, opt, q.correctString, q.explanation));
          }
          
          optionsContainer.appendChild(btn);
      });
  
      // Navigation Buttons Logic
      document.getElementById('prev-btn').classList.toggle('hidden', currentQuestionIndex === 0);
      
      if (currentQuestionIndex === questions.length - 1) {
          document.getElementById('next-btn').classList.add('hidden');
          document.getElementById('submit-btn').classList.remove('hidden');
      } else {
          document.getElementById('next-btn').classList.remove('hidden');
          document.getElementById('submit-btn').classList.add('hidden');
      }
  }
  
  function handleOptionSelection(selectedBtn, selectedString, correctString, explanation) {
      const isCorrect = selectedString === correctString;
      
      // Record Answer
      userAnswers.push({
          qIndex: currentQuestionIndex,
          qNum: currentQuestionIndex + 1,
          selectedString: selectedString,
          isCorrect: isCorrect
      });
  
      if (isCorrect) score++;
  
      // UI Feedback
      const allBtns = document.querySelectorAll('.option-btn');
      allBtns.forEach(btn => {
          btn.disabled = true; // Disable changing answer
          if (btn.textContent === correctString) {
              btn.classList.add('correct');
          } else if (btn === selectedBtn && !isCorrect) {
              btn.classList.add('wrong');
          }
      });
  
      // Show Explanation
      document.getElementById('explanation-container').classList.remove('hidden');
      document.getElementById('explanation-text').textContent = explanation;
  }
  
  // Navigation Events
  document.getElementById('next-btn').addEventListener('click', () => {
      currentQuestionIndex++;
      renderQuestion();
  });
  
  document.getElementById('prev-btn').addEventListener('click', () => {
      currentQuestionIndex--;
      renderQuestion();
  });
  
  // --- 6. SUBMISSION & RESULTS ---
  
  document.getElementById('submit-btn').addEventListener('click', submitQuiz);
  
  function submitQuiz() {
      // Stop the timer
      clearInterval(timerInterval);
      
      // Switch to result view
      showView('result');
      
      // Calculate final metrics
      const percentage = Math.round((score / questions.length) * 100);
      const totalWrong = questions.length - score; // Treats unattempted as wrong
      
      // Update Local Storage High Score
      const currentHigh = localStorage.getItem('gatePrepHighScore') || 0;
      if (percentage > currentHigh) {
          localStorage.setItem('gatePrepHighScore', percentage);
      }
  
      // Sort out Question Numbers for the analysis section
      let correctNums = userAnswers.filter(a => a.isCorrect).map(a => a.qNum).join(', ');
      let wrongNums = [];
      
      for (let i = 0; i < questions.length; i++) {
          const answered = userAnswers.find(a => a.qIndex === i);
          if (!answered || !answered.isCorrect) {
              wrongNums.push(i + 1);
          }
      }
      wrongNums = wrongNums.join(', ');
  
      // Update Result UI
      document.getElementById('score-percentage').textContent = `${percentage}%`;
      document.getElementById('total-correct').textContent = score;
      document.getElementById('total-wrong').textContent = totalWrong;
      
      document.getElementById('correct-q-numbers').textContent = correctNums || "None";
      document.getElementById('wrong-q-numbers').textContent = wrongNums || "None";
      
      // Motivational Message based on score
      let msg = "Keep Practicing!";
      if (percentage >= 80) msg = "Excellent Work! 🚀";
      else if (percentage >= 50) msg = "Good Effort! 👍";
      document.getElementById('result-message').textContent = msg;
  }
  
  // Restart Quiz Event
  document.getElementById('restart-btn').addEventListener('click', () => {
      location.reload(); // Fully reset state and fetch fresh shuffled JSON
  });