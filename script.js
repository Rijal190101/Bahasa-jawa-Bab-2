function scrollToSection(sectionId) {
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        }

        function toggleAnswer(answerId) {
            const answer = document.getElementById(answerId);
            const isHidden = answer.classList.contains('hidden');
            document.querySelectorAll('.answer-text').forEach(el => {
                if(el.id !== answerId) {
                    el.classList.add('hidden');
                }
            });
            if (isHidden) {
                answer.classList.remove('hidden');
            }
        }

        const questions = {
            1: { lugu: 'nedha', alus: 'dhahar', luguInput: 'q1_lugu_input', alusInput: 'q1_alus_input', feedback: 'q1_feedback' },
            2: { lugu: 'kesah', alus: 'tindak', luguInput: 'q2_lugu_input', alusInput: 'q2_alus_input', feedback: 'q2_feedback' },
            3: { lugu: 'ningali', alus: 'mirsani', luguInput: 'q3_lugu_input', alusInput: 'q3_alus_input', feedback: 'q3_feedback' },
            4: { lugu: 'mireng', alus: 'midhanget', luguInput: 'q4_lugu_input', alusInput: 'q4_alus_input', feedback: 'q4_feedback' },
            5: { lugu: 'tumbas', alus: 'mundhut', luguInput: 'q5_lugu_input', alusInput: 'q5_alus_input', feedback: 'q5_feedback' }
        };

        function checkAnswer(questionNum) {
            const questionData = questions[questionNum];
            const luguInput = document.getElementById(questionData.luguInput).value.trim().toLowerCase();
            const alusInput = document.getElementById(questionData.alusInput).value.trim().toLowerCase();
            const feedbackEl = document.getElementById(questionData.feedback);
            
            feedbackEl.style.opacity = '0';
            
            setTimeout(() => {
                let isCorrect = true;
                let feedbackText = '';
                
                if (luguInput === questionData.lugu) {
                    feedbackText += 'Krama Lugu: 👍 Bener! ';
                } else {
                    feedbackText += `Krama Lugu: 😔 Salah. Sing bener: ${questionData.lugu}. `;
                    isCorrect = false;
                }
                
                if (alusInput === questionData.alus) {
                    feedbackText += 'Krama Alus: 👍 Bener!';
                } else {
                    feedbackText += `Krama Alus: 😔 Salah. Sing bener: ${questionData.alus}.`;
                    isCorrect = false;
                }
                
                feedbackEl.textContent = feedbackText;
                feedbackEl.className = `feedback opacity-100 mt-2 font-semibold text-center ${isCorrect ? 'text-green-600' : 'text-red-600'}`;
            }, 100);
        }