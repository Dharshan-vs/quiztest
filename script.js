// Vue.js Application
const { createApp } = Vue;

createApp({
    data() {
        return {
            // Quiz Interface State
            showQuestInterface: false,
            selectedSubject: '',
            selectedSubjectDisplay: '',
            showQuiz: false,
            showQuizResults: false,
            isLoading: false,
            
            // Quiz State
            quizQuestions: [],
            currentQuestionIndex: 0,
            selectedAnswer: null,
            showResult: false,
            correctAnswers: 0,
            wrongAnswers: 0,
            
            // Quiz Data - Use external quiz data
            quizData: {},
            
            // Sample data for demonstration
            sampleTopics: [
                {
                    title: "AI-Powered Content Creation",
                    description: "How artificial intelligence is revolutionizing content creation and marketing strategies across industries.",
                    category: "Technology",
                    trendingScore: 95,
                    views: 125000,
                    timeAgo: "2 hours ago",
                    relatedTopics: ["Machine Learning", "Content Marketing", "Automation"],
                    contentIdeas: [
                        "10 AI Tools That Will Transform Your Content Strategy",
                        "The Future of AI in Digital Marketing",
                        "How to Implement AI in Your Content Workflow"
                    ]
                },
                {
                    title: "Sustainable Business Practices",
                    description: "Exploring eco-friendly business models and sustainable practices that drive both profit and environmental impact.",
                    category: "Business",
                    trendingScore: 88,
                    views: 89000,
                    timeAgo: "4 hours ago",
                    relatedTopics: ["Green Business", "ESG", "Circular Economy"],
                    contentIdeas: [
                        "Building a Sustainable Business Model",
                        "ESG Metrics That Matter for Small Businesses",
                        "The ROI of Sustainable Business Practices"
                    ]
                }
            ],
            
            // Animation states
            animatedElements: new Set(),
            
            // Modal instance
            topicModal: null
        }
    },
    
    mounted() {
        this.initializeApp();
        this.setupScrollAnimations();
        this.setupModal();
    },
    
    methods: {
        // Initialize the application
        initializeApp() {
            console.log('Topic Quest AI initialized');
            this.setupNavbarScroll();
            this.setupSmoothScrolling();
        },
        
        // Setup navbar scroll effects
        setupNavbarScroll() {
            window.addEventListener('scroll', () => {
                const navbar = document.querySelector('.navbar');
                if (window.scrollY > 50) {
                    navbar.style.background = 'rgba(31, 41, 55, 0.98)';
                    navbar.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
                } else {
                    navbar.style.background = 'rgba(31, 41, 55, 0.95)';
                    navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                }
            });
        },
        
        // Setup smooth scrolling for navigation links
        setupSmoothScrolling() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        },
        
        // Setup scroll animations
        setupScrollAnimations() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                        entry.target.classList.add('fade-in-up');
                        this.animatedElements.add(entry.target);
                    }
                });
            }, observerOptions);
            
            // Observe elements for animation
            document.querySelectorAll('.feature-card, .stat-item, .contact-item').forEach(el => {
                observer.observe(el);
            });
        },
        
        // Setup Bootstrap modal
        setupModal() {
            this.topicModal = new bootstrap.Modal(document.getElementById('topicModal'));
        },
        
        // Start quest interface
        startQuest() {
            this.showQuestInterface = true;
            document.getElementById('quest-interface').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Add animation class
            setTimeout(() => {
                const questCard = document.querySelector('.quest-card');
                if (questCard) {
                    questCard.classList.add('fade-in-up');
                }
            }, 100);
        },
        
        // Scroll to features section
        scrollToFeatures() {
            document.getElementById('features').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        },
        
        // Subject change handler
        onSubjectChange() {
            this.showQuiz = false;
            this.showQuizResults = false;
            this.resetQuizState();
        },
        
        // Start quiz
        async startQuiz() {
            if (!this.selectedSubject) {
                this.showAlert('Please select a subject first', 'warning');
                return;
            }
            
            this.isLoading = true;
            
            // Simulate loading delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Get questions for selected subject
            this.quizQuestions = this.getQuestionsForSubject(this.selectedSubject);
            
            // Shuffle questions
            this.shuffleArray(this.quizQuestions);
            
            // Take first 100 questions (or all if less than 100)
            this.quizQuestions = this.quizQuestions.slice(0, 100);
            
            this.isLoading = false;
            this.showQuiz = true;
            this.resetQuizState();
        },
        
        // Get questions for subject
        getQuestionsForSubject(subject) {
            const subjectMap = {
                'tamil': 'Tamil',
                'english': 'English',
                'maths': 'Maths',
                'chemistry': 'Chemistry',
                'physics': 'Physics',
                'biology': 'Biology',
                'commerce': 'Commerce',
                'world-history': 'World History',
                'indian-history': 'Indian History',
                'general-knowledge': 'General Knowledge',
                'environmental-science': 'Environmental Science',
                'astronomy': 'Astronomy',
                'civics': 'Civics',
                'economics': 'Economics',
                'social-science': 'Social Science',
                'multimedia': 'Multimedia',
                'computer-science': 'Computer Science',
                'programming': 'Programming Languages',
                'politics': 'Politics',
                'scientists': 'Scientists',
                'indian-leaders': 'Indian Leaders',
                'world-war-1': 'World War 1',
                'world-war-2': 'World War 2',
                'indian-laws': 'Indian Laws'
            };
            
            this.selectedSubjectDisplay = subjectMap[subject] || subject;
            
            // Check if external quiz data is available
            if (typeof quizData !== 'undefined' && quizData[subject]) {
                return quizData[subject];
            }
            
            // Check if comprehensive questions are available
            if (typeof comprehensiveQuestions !== 'undefined' && comprehensiveQuestions[subject]) {
                return comprehensiveQuestions[subject];
            }
            
            // Return questions from internal quizData or generate placeholder questions
            if (this.quizData[subject]) {
                return this.quizData[subject];
            } else {
                // Generate placeholder questions for subjects not in quizData
                return this.generatePlaceholderQuestions(subject, 100);
            }
        },
        
        // Generate placeholder questions
        generatePlaceholderQuestions(subject, count) {
            const questions = [];
            const subjectNames = {
                'commerce': 'Commerce',
                'world-history': 'World History',
                'indian-history': 'Indian History',
                'general-knowledge': 'General Knowledge',
                'environmental-science': 'Environmental Science',
                'astronomy': 'Astronomy',
                'civics': 'Civics',
                'economics': 'Economics',
                'social-science': 'Social Science',
                'multimedia': 'Multimedia',
                'computer-science': 'Computer Science',
                'programming': 'Programming',
                'politics': 'Politics',
                'scientists': 'Scientists',
                'indian-leaders': 'Indian Leaders',
                'world-war-1': 'World War 1',
                'world-war-2': 'World War 2',
                'indian-laws': 'Indian Laws'
            };
            
            const subjectName = subjectNames[subject] || subject;
            
            for (let i = 1; i <= count; i++) {
                questions.push({
                    question: `Sample ${subjectName} question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for ${subjectName} question ${i}.`
                });
            }
            
            return questions;
        },
        
        // Shuffle array
        shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        },
        
        // Reset quiz state
        resetQuizState() {
            this.currentQuestionIndex = 0;
            this.selectedAnswer = null;
            this.showResult = false;
            this.correctAnswers = 0;
            this.wrongAnswers = 0;
        },
        
        // Select answer
        selectAnswer(index) {
            if (!this.showResult) {
                this.selectedAnswer = index;
            }
        },
        
        // Submit answer
        submitAnswer() {
            if (this.selectedAnswer === null) return;
            
            this.showResult = true;
            
            if (this.selectedAnswer === this.currentQuestion.correctAnswer) {
                this.correctAnswers++;
            } else {
                this.wrongAnswers++;
            }
        },
        
        // Next question
        nextQuestion() {
            if (this.isLastQuestion) {
                this.finishQuiz();
            } else {
                this.currentQuestionIndex++;
                this.selectedAnswer = null;
                this.showResult = false;
            }
        },
        
        // Skip question
        skipQuestion() {
            this.wrongAnswers++;
            this.nextQuestion();
        },
        
        // Finish quiz
        finishQuiz() {
            this.showQuiz = false;
            this.showQuizResults = true;
        },
        
        // Restart quiz
        restartQuiz() {
            this.showQuizResults = false;
            this.startQuiz();
        },
        
        // Select new subject
        selectNewSubject() {
            this.showQuizResults = false;
            this.showQuiz = false;
            this.selectedSubject = '';
            this.selectedSubjectDisplay = '';
        },
        
        // Select a topic for detailed view
        selectTopic(topic) {
            this.selectedTopicDetail = topic;
            this.topicModal.show();
        },
        
        // Generate content (placeholder function)
        generateContent() {
            if (!this.selectedTopicDetail) return;
            
            // Show loading state
            const generateBtn = document.querySelector('.modal-footer .btn-primary');
            const originalText = generateBtn.innerHTML;
            generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Generating...';
            generateBtn.disabled = true;
            
            // Simulate content generation
            setTimeout(() => {
                this.showAlert('Content generation feature coming soon!', 'info');
                generateBtn.innerHTML = originalText;
                generateBtn.disabled = false;
            }, 2000);
        },
        
        // Show alert messages
        showAlert(message, type = 'info') {
            // Create alert element
            const alertDiv = document.createElement('div');
            alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
            alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
            alertDiv.innerHTML = `
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;
            
            document.body.appendChild(alertDiv);
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                if (alertDiv.parentNode) {
                    alertDiv.remove();
                }
            }, 5000);
        },
        
        // Clear search
        clearSearch() {
            this.topicInput = '';
            this.selectedCategory = '';
            this.selectedTimeRange = '24h';
            this.searchResults = [];
            this.showNoResults = false;
        },
        
        // Export topics (placeholder)
        exportTopics() {
            if (this.searchResults.length === 0) {
                this.showAlert('No topics to export', 'warning');
                return;
            }
            
            const data = this.searchResults.map(topic => ({
                title: topic.title,
                description: topic.description,
                category: topic.category,
                trendingScore: topic.trendingScore,
                views: topic.views
            }));
            
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'topics-export.json';
            a.click();
            URL.revokeObjectURL(url);
            
            this.showAlert('Topics exported successfully!', 'success');
        },
        
        // Share topic (placeholder)
        shareTopic(topic) {
            if (navigator.share) {
                navigator.share({
                    title: topic.title,
                    text: topic.description,
                    url: window.location.href
                });
            } else {
                // Fallback for browsers that don't support Web Share API
                const text = `${topic.title}\n\n${topic.description}\n\nDiscover more at Topic Quest AI`;
                navigator.clipboard.writeText(text).then(() => {
                    this.showAlert('Topic copied to clipboard!', 'success');
                });
            }
        },
        
        // Get trending score color
        getTrendingScoreColor(score) {
            if (score >= 90) return 'text-danger';
            if (score >= 80) return 'text-warning';
            if (score >= 70) return 'text-info';
            return 'text-muted';
        },
        
        // Format views count
        formatViews(views) {
            if (views >= 1000000) {
                return (views / 1000000).toFixed(1) + 'M';
            } else if (views >= 1000) {
                return (views / 1000).toFixed(1) + 'K';
            }
            return views.toString();
        },
        
        // Get category color
        getCategoryColor(category) {
            const colors = {
                'Technology': 'bg-primary',
                'Business': 'bg-success',
                'Health': 'bg-info',
                'Education': 'bg-warning',
                'Entertainment': 'bg-danger'
            };
            return colors[category] || 'bg-secondary';
        },

        // Question Generation Methods
        generateTamilQuestions() {
            const questions = [
                {
                    question: "திருக்குறளில் உள்ள அதிகாரங்களின் எண்ணிக்கை எத்தனை?",
                    options: ["130", "133", "135", "138"],
                    correctAnswer: 1,
                    explanation: "திருக்குறளில் 133 அதிகாரங்கள் உள்ளன."
                },
                {
                    question: "சிலப்பதிகாரத்தின் ஆசிரியர் யார்?",
                    options: ["இளங்கோவடிகள்", "சாத்தனார்", "கண்ணகி", "கோவலன்"],
                    correctAnswer: 0,
                    explanation: "சிலப்பதிகாரத்தின் ஆசிரியர் இளங்கோவடிகள் ஆவார்."
                },
                {
                    question: "தமிழ் மொழியில் உள்ள மெய்யெழுத்துக்கள் எத்தனை?",
                    options: ["18", "20", "22", "24"],
                    correctAnswer: 0,
                    explanation: "தமிழ் மொழியில் 18 மெய்யெழுத்துக்கள் உள்ளன."
                },
                {
                    question: "பாரதியாரின் பிறந்த ஆண்டு எது?",
                    options: ["1880", "1882", "1884", "1886"],
                    correctAnswer: 1,
                    explanation: "பாரதியார் 1882 ஆம் ஆண்டு பிறந்தார்."
                },
                {
                    question: "திருக்குறளில் 'அறத்துப்பால்' எத்தனை அதிகாரங்களைக் கொண்டுள்ளது?",
                    options: ["38", "40", "42", "44"],
                    correctAnswer: 0,
                    explanation: "திருக்குறளில் 'அறத்துப்பால்' 38 அதிகாரங்களைக் கொண்டுள்ளது."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `தமிழ் கேள்வி ${i}?`,
                    options: [`விடை A - கேள்வி ${i}`, `விடை B - கேள்வி ${i}`, `விடை C - கேள்வி ${i}`, `விடை D - கேள்வி ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `இது தமிழ் மொழி கேள்வி ${i}க்கான விளக்கம்.`
                });
            }
            return questions;
        },

        generateEnglishQuestions() {
            const questions = [
                {
                    question: "Who wrote Hamlet?",
                    options: ["William Wordsworth", "William Shakespeare", "Charles Dickens", "Jane Austen"],
                    correctAnswer: 1,
                    explanation: "William Shakespeare wrote Hamlet."
                },
                {
                    question: "Which is the correct plural form of 'child'?",
                    options: ["childs", "children", "childrens", "childer"],
                    correctAnswer: 1,
                    explanation: "The correct plural form of 'child' is 'children'."
                },
                {
                    question: "Identify the figure of speech: 'She sells seashells by the seashore.'",
                    options: ["Simile", "Alliteration", "Metaphor", "Personification"],
                    correctAnswer: 1,
                    explanation: "This is an example of alliteration where the same sound is repeated."
                },
                {
                    question: "What is the antonym of 'benevolent'?",
                    options: ["Kind", "Cruel", "Generous", "Helpful"],
                    correctAnswer: 1,
                    explanation: "The antonym of 'benevolent' is 'cruel'."
                },
                {
                    question: "Who is the author of Pride and Prejudice?",
                    options: ["Charlotte Brontë", "Jane Austen", "Emily Brontë", "George Eliot"],
                    correctAnswer: 1,
                    explanation: "Jane Austen is the author of Pride and Prejudice."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `English Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for English question ${i}.`
                });
            }
            return questions;
        },

        generateMathsQuestions() {
            const questions = [
                {
                    question: "What is the value of 7 + 6 × 2?",
                    options: ["26", "19", "20", "13"],
                    correctAnswer: 1,
                    explanation: "Following BODMAS: 7 + 6 × 2 = 7 + 12 = 19"
                },
                {
                    question: "Simplify: 5² × 2³",
                    options: ["40", "200", "2000", "1000"],
                    correctAnswer: 1,
                    explanation: "5² × 2³ = 25 × 8 = 200"
                },
                {
                    question: "The square root of 144 is:",
                    options: ["10", "11", "12", "14"],
                    correctAnswer: 2,
                    explanation: "√144 = 12"
                },
                {
                    question: "What is 25% of 200?",
                    options: ["25", "40", "50", "75"],
                    correctAnswer: 2,
                    explanation: "25% of 200 = (25/100) × 200 = 50"
                },
                {
                    question: "If 3x = 12, what is x?",
                    options: ["3", "4", "5", "6"],
                    correctAnswer: 1,
                    explanation: "3x = 12 → x = 12/3 = 4"
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `Maths Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for Maths question ${i}.`
                });
            }
            return questions;
        },

        generateChemistryQuestions() {
            // Use comprehensive chemistry questions if available
            if (typeof comprehensiveQuestions !== 'undefined' && comprehensiveQuestions.chemistry) {
                return comprehensiveQuestions.chemistry;
            }
            
            const questions = [
                {
                    question: "The smallest particle of an element that retains its chemical properties is:",
                    options: ["Molecule", "Atom", "Proton", "Electron"],
                    correctAnswer: 1,
                    explanation: "An atom is the smallest particle of an element that retains its chemical properties."
                },
                {
                    question: "The atomic number of oxygen is:",
                    options: ["6", "8", "10", "12"],
                    correctAnswer: 1,
                    explanation: "The atomic number of oxygen is 8."
                },
                {
                    question: "The chemical symbol for sodium is:",
                    options: ["S", "So", "Na", "Sd"],
                    correctAnswer: 2,
                    explanation: "The chemical symbol for sodium is Na."
                },
                {
                    question: "The pH value of pure water at 25°C is:",
                    options: ["0", "7", "14", "10"],
                    correctAnswer: 1,
                    explanation: "The pH value of pure water at 25°C is 7."
                },
                {
                    question: "Which gas is known as 'laughing gas'?",
                    options: ["Carbon dioxide", "Nitrous oxide", "Nitric oxide", "Oxygen"],
                    correctAnswer: 1,
                    explanation: "Nitrous oxide is known as 'laughing gas'."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `Chemistry Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for Chemistry question ${i}.`
                });
            }
            return questions;
        },

        generatePhysicsQuestions() {
            // Use comprehensive physics questions if available
            if (typeof comprehensiveQuestions !== 'undefined' && comprehensiveQuestions.physics) {
                return comprehensiveQuestions.physics;
            }
            
            const questions = [
                {
                    question: "The SI unit of force is:",
                    options: ["Newton", "Joule", "Watt", "Pascal"],
                    correctAnswer: 0,
                    explanation: "The SI unit of force is Newton."
                },
                {
                    question: "Acceleration is the rate of change of:",
                    options: ["Speed", "Velocity", "Displacement", "Distance"],
                    correctAnswer: 1,
                    explanation: "Acceleration is the rate of change of velocity."
                },
                {
                    question: "The acceleration due to gravity on Earth is approximately:",
                    options: ["8.9 m/s²", "9.8 m/s²", "10.5 m/s²", "9.2 m/s²"],
                    correctAnswer: 1,
                    explanation: "The acceleration due to gravity on Earth is approximately 9.8 m/s²."
                },
                {
                    question: "Which law states that 'Every action has an equal and opposite reaction'?",
                    options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravitation"],
                    correctAnswer: 2,
                    explanation: "Newton's Third Law states that every action has an equal and opposite reaction."
                },
                {
                    question: "The speed of light in vacuum is approximately:",
                    options: ["3×10⁸ m/s", "3×10⁶ m/s", "3×10⁵ m/s", "3×10⁷ m/s"],
                    correctAnswer: 0,
                    explanation: "The speed of light in vacuum is approximately 3×10⁸ m/s."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `Physics Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for Physics question ${i}.`
                });
            }
            return questions;
        },

        generateBiologyQuestions() {
            // Use comprehensive biology questions if available
            if (typeof comprehensiveQuestions !== 'undefined' && comprehensiveQuestions.biology) {
                return comprehensiveQuestions.biology;
            }
            
            const questions = [
                {
                    question: "The basic unit of life is:",
                    options: ["Atom", "Cell", "Tissue", "Organ"],
                    correctAnswer: 1,
                    explanation: "The cell is the basic unit of life."
                },
                {
                    question: "The powerhouses of the cell are:",
                    options: ["Ribosomes", "Mitochondria", "Chloroplasts", "Nucleus"],
                    correctAnswer: 1,
                    explanation: "Mitochondria are known as the powerhouses of the cell."
                },
                {
                    question: "Which pigment is responsible for photosynthesis in plants?",
                    options: ["Carotene", "Xanthophyll", "Chlorophyll", "Anthocyanin"],
                    correctAnswer: 2,
                    explanation: "Chlorophyll is the pigment responsible for photosynthesis in plants."
                },
                {
                    question: "The process by which plants lose water vapour is called:",
                    options: ["Respiration", "Transpiration", "Translocation", "Osmosis"],
                    correctAnswer: 1,
                    explanation: "Transpiration is the process by which plants lose water vapour."
                },
                {
                    question: "Which organ filters blood in the human body?",
                    options: ["Liver", "Kidney", "Heart", "Lungs"],
                    correctAnswer: 1,
                    explanation: "The kidney filters blood in the human body."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `Biology Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for Biology question ${i}.`
                });
            }
            return questions;
        },

        generateCommerceQuestions() {
            // Use comprehensive commerce questions if available
            if (typeof comprehensiveQuestions !== 'undefined' && comprehensiveQuestions.commerce) {
                return comprehensiveQuestions.commerce;
            }
            
            const questions = [
                {
                    question: "Which of the following is not a type of business organization?",
                    options: ["Sole proprietorship", "Partnership", "Monopoly", "Cooperative society"],
                    correctAnswer: 2,
                    explanation: "Monopoly is not a type of business organization but a market structure."
                },
                {
                    question: "The accounting equation is:",
                    options: ["Assets = Liabilities + Capital", "Assets = Capital – Liabilities", "Liabilities = Assets + Capital", "Capital = Liabilities – Assets"],
                    correctAnswer: 0,
                    explanation: "The accounting equation is Assets = Liabilities + Capital."
                },
                {
                    question: "Which of these is an example of intangible assets?",
                    options: ["Machinery", "Building", "Goodwill", "Furniture"],
                    correctAnswer: 2,
                    explanation: "Goodwill is an example of intangible assets."
                },
                {
                    question: "The full form of GST is:",
                    options: ["Goods and Services Tax", "General Sales Tax", "Gross Service Tax", "Goods Supply Tax"],
                    correctAnswer: 0,
                    explanation: "GST stands for Goods and Services Tax."
                },
                {
                    question: "Which document is issued by the seller to the buyer before payment?",
                    options: ["Invoice", "Receipt", "Voucher", "Debit note"],
                    correctAnswer: 0,
                    explanation: "An invoice is issued by the seller to the buyer before payment."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `Commerce Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for Commerce question ${i}.`
                });
            }
            return questions;
        },

        generateWorldHistoryQuestions() {
            // Use comprehensive world history questions if available
            if (typeof comprehensiveQuestions !== 'undefined' && comprehensiveQuestions.worldHistory) {
                return comprehensiveQuestions.worldHistory;
            }
            
            const questions = [
                {
                    question: "The Great Pyramid of Giza was built during the reign of:",
                    options: ["Tutankhamun", "Khufu", "Ramses II", "Akhenaten"],
                    correctAnswer: 1,
                    explanation: "The Great Pyramid of Giza was built during the reign of Khufu."
                },
                {
                    question: "The Code of Hammurabi is associated with which ancient civilization?",
                    options: ["Egypt", "Mesopotamia", "Indus Valley", "China"],
                    correctAnswer: 1,
                    explanation: "The Code of Hammurabi is associated with the Mesopotamian civilization."
                },
                {
                    question: "The Olympic Games originated in:",
                    options: ["Rome", "Athens", "Olympia", "Sparta"],
                    correctAnswer: 2,
                    explanation: "The Olympic Games originated in Olympia."
                },
                {
                    question: "The Silk Road connected China mainly with:",
                    options: ["Africa", "Europe", "Australia", "Japan"],
                    correctAnswer: 1,
                    explanation: "The Silk Road connected China mainly with Europe."
                },
                {
                    question: "Who was the founder of the Persian Empire?",
                    options: ["Xerxes I", "Cyrus the Great", "Darius I", "Cambyses II"],
                    correctAnswer: 1,
                    explanation: "Cyrus the Great was the founder of the Persian Empire."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `World History Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for World History question ${i}.`
                });
            }
            return questions;
        },

        generateIndianHistoryQuestions() {
            // Use comprehensive Indian history questions if available
            if (typeof comprehensiveQuestions !== 'undefined' && comprehensiveQuestions.indianHistory) {
                return comprehensiveQuestions.indianHistory;
            }
            
            const questions = [
                {
                    question: "The Indus Valley Civilization is also known as:",
                    options: ["Harappan Civilization", "Aryan Civilization", "Gupta Civilization", "Vedic Civilization"],
                    correctAnswer: 0,
                    explanation: "The Indus Valley Civilization is also known as Harappan Civilization."
                },
                {
                    question: "Which was the main port of the Indus Valley Civilization?",
                    options: ["Lothal", "Harappa", "Mohenjo-daro", "Kalibangan"],
                    correctAnswer: 0,
                    explanation: "Lothal was the main port of the Indus Valley Civilization."
                },
                {
                    question: "The Rigveda is written in:",
                    options: ["Prakrit", "Sanskrit", "Pali", "Tamil"],
                    correctAnswer: 1,
                    explanation: "The Rigveda is written in Sanskrit."
                },
                {
                    question: "Who was the founder of the Maurya Empire?",
                    options: ["Ashoka", "Chandragupta Maurya", "Bindusara", "Bimbisara"],
                    correctAnswer: 1,
                    explanation: "Chandragupta Maurya was the founder of the Maurya Empire."
                },
                {
                    question: "The famous university of ancient India at Nalanda was founded during:",
                    options: ["Gupta Period", "Maurya Period", "Mughal Period", "Chola Period"],
                    correctAnswer: 0,
                    explanation: "The famous university of ancient India at Nalanda was founded during the Gupta Period."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `Indian History Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for Indian History question ${i}.`
                });
            }
            return questions;
        },

        generateGeneralKnowledgeQuestions() {
            return this.generatePlaceholderQuestions('general-knowledge', 100);
        },

        generateEnvironmentalScienceQuestions() {
            return this.generatePlaceholderQuestions('environmental-science', 100);
        },

        generateAstronomyQuestions() {
            return this.generatePlaceholderQuestions('astronomy', 100);
        },

        generateCivicsQuestions() {
            return this.generatePlaceholderQuestions('civics', 100);
        },

        generateEconomicsQuestions() {
            return this.generatePlaceholderQuestions('economics', 100);
        },

        generateSocialScienceQuestions() {
            return this.generatePlaceholderQuestions('social-science', 100);
        },

        generateMultimediaQuestions() {
            return this.generatePlaceholderQuestions('multimedia', 100);
        },

        generateComputerScienceQuestions() {
            const questions = [
                {
                    question: "What does CPU stand for?",
                    options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Computer Processing Unit"],
                    correctAnswer: 0,
                    explanation: "CPU stands for Central Processing Unit, which is the main processor of a computer."
                },
                {
                    question: "Which programming language is known as the 'language of the web'?",
                    options: ["Java", "Python", "JavaScript", "C++"],
                    correctAnswer: 2,
                    explanation: "JavaScript is known as the 'language of the web' as it's primarily used for web development."
                },
                {
                    question: "What is the binary representation of decimal number 10?",
                    options: ["1010", "1100", "1001", "1110"],
                    correctAnswer: 0,
                    explanation: "The binary representation of decimal number 10 is 1010."
                },
                {
                    question: "Which data structure follows LIFO principle?",
                    options: ["Queue", "Stack", "Array", "Linked List"],
                    correctAnswer: 1,
                    explanation: "Stack follows LIFO (Last In First Out) principle."
                },
                {
                    question: "What is the primary function of RAM?",
                    options: ["Permanent storage", "Temporary storage", "Processing data", "Displaying output"],
                    correctAnswer: 1,
                    explanation: "RAM (Random Access Memory) is used for temporary storage of data."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `Computer Science Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for Computer Science question ${i}.`
                });
            }
            return questions;
        },

        generateProgrammingQuestions() {
            const questions = [
                {
                    question: "What is a variable in programming?",
                    options: ["A container for storing data", "A function", "A loop", "A condition"],
                    correctAnswer: 0,
                    explanation: "A variable is a container for storing data values in programming."
                },
                {
                    question: "Which loop is used when you know the number of iterations?",
                    options: ["while loop", "for loop", "do-while loop", "if statement"],
                    correctAnswer: 1,
                    explanation: "A for loop is used when you know the number of iterations beforehand."
                },
                {
                    question: "What is the purpose of a function?",
                    options: ["To store data", "To repeat code", "To organize and reuse code", "To create variables"],
                    correctAnswer: 2,
                    explanation: "A function is used to organize and reuse code by grouping related statements."
                },
                {
                    question: "Which data type is used for whole numbers?",
                    options: ["String", "Float", "Integer", "Boolean"],
                    correctAnswer: 2,
                    explanation: "Integer data type is used for whole numbers."
                },
                {
                    question: "What is an array?",
                    options: ["A single value", "A collection of similar data types", "A function", "A loop"],
                    correctAnswer: 1,
                    explanation: "An array is a collection of similar data types stored in contiguous memory locations."
                }
            ];

            // Generate additional questions to reach 100
            for (let i = 6; i <= 100; i++) {
                questions.push({
                    question: `Programming Question ${i}?`,
                    options: [`Option A for question ${i}`, `Option B for question ${i}`, `Option C for question ${i}`, `Option D for question ${i}`],
                    correctAnswer: Math.floor(Math.random() * 4),
                    explanation: `This is the explanation for Programming question ${i}.`
                });
            }
            return questions;
        },

        generatePoliticsQuestions() {
            return this.generatePlaceholderQuestions('politics', 100);
        },

        generateScientistsQuestions() {
            return this.generatePlaceholderQuestions('scientists', 100);
        },

        generateIndianLeadersQuestions() {
            return this.generatePlaceholderQuestions('indian-leaders', 100);
        },

        generateWorldWar1Questions() {
            return this.generatePlaceholderQuestions('world-war-1', 100);
        },

        generateWorldWar2Questions() {
            return this.generatePlaceholderQuestions('world-war-2', 100);
        },

        generateIndianLawsQuestions() {
            return this.generatePlaceholderQuestions('indian-laws', 100);
        }
    },
    
    computed: {
        // Current question
        currentQuestion() {
            return this.quizQuestions[this.currentQuestionIndex] || null;
        },
        
        // Is last question
        isLastQuestion() {
            return this.currentQuestionIndex === this.quizQuestions.length - 1;
        },
        
        // Progress percentage
        progressPercentage() {
            return ((this.currentQuestionIndex + 1) / this.quizQuestions.length) * 100;
        },
        
        // Score percentage
        scorePercentage() {
            const total = this.correctAnswers + this.wrongAnswers;
            return total > 0 ? Math.round((this.correctAnswers / total) * 100) : 0;
        },
        
        // Is answer correct
        isAnswerCorrect() {
            return this.selectedAnswer === this.currentQuestion?.correctAnswer;
        }
    }
}).mount('#app');

// Additional utility functions
document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation to page
    const loader = document.createElement('div');
    loader.className = 'position-fixed w-100 h-100 d-flex justify-content-center align-items-center bg-white';
    loader.style.cssText = 'top: 0; left: 0; z-index: 9999;';
    loader.innerHTML = `
        <div class="text-center">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
            <p class="mt-3">Loading Topic Quest AI...</p>
        </div>
    `;
    
    document.body.appendChild(loader);
    
    // Remove loader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 300);
        }, 1000);
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('topicInput');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Escape to close modal
        if (e.key === 'Escape') {
            const modal = document.querySelector('.modal.show');
            if (modal) {
                const modalInstance = bootstrap.Modal.getInstance(modal);
                if (modalInstance) {
                    modalInstance.hide();
                }
            }
        }
    });
    
    // Add service worker for PWA capabilities (placeholder)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    }
});

// Performance monitoring
const performanceObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
            console.log('Page load time:', entry.loadEventEnd - entry.loadEventStart, 'ms');
        }
    }
});

performanceObserver.observe({ entryTypes: ['navigation'] });
