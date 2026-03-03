/**
 * North Sussex Judo – Monthly Training Fee Calculator
 * Business Logic and UI Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    const calcForm = document.getElementById('calcForm');
    const trainingPlanSelect = document.getElementById('trainingPlan');
    const numCompetitionsInput = document.getElementById('numCompetitions');
    const compNote = document.getElementById('compNote');
    const resultSection = document.getElementById('resultSection');
    const resetBtn = document.getElementById('resetBtn');

    // Constants for business rules
    const WEEKS_PER_MONTH = 4;
    const TRAINING_RATES = {
        'Beginner': 25.00,
        'Intermediate': 30.00,
        'Elite': 35.00
    };
    const PRIVATE_COACHING_RATE = 9.50;
    const COMPETITION_ENTRY_FEE = 22.00;

    const WEIGHT_CATEGORIES = {
        '66': 'Flyweight',
        '73': 'Lightweight',
        '81': 'Light-Middleweight',
        '90': 'Middleweight',
        '100': 'Light-Heavyweight',
        'unlimited': 'Heavyweight'
    };

    // Handle Beginner restriction on competitions
    trainingPlanSelect.addEventListener('change', () => {
        if (trainingPlanSelect.value === 'Beginner') {
            numCompetitionsInput.value = 0;
            numCompetitionsInput.disabled = true;
            compNote.classList.remove('hidden');
        } else {
            numCompetitionsInput.disabled = false;
            compNote.classList.add('hidden');
        }
    });

    // Form Submission
    calcForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Input Values
        const name = document.getElementById('athleteName').value.trim();
        const plan = trainingPlanSelect.value;
        const weight = parseFloat(document.getElementById('currentWeight').value);
        const categoryKey = document.getElementById('weightCategory').value;
        const competitions = parseInt(numCompetitionsInput.value) || 0;
        const coachingHours = parseFloat(document.getElementById('coachingHours').value) || 0;

        // Validation
        if (!name || !plan || isNaN(weight) || !categoryKey) {
            alert('Please fill in all required fields correctly.');
            return;
        }

        if (coachingHours > 5) {
            alert('Private coaching is limited to a maximum of 5 hours per week.');
            return;
        }

        // Calculations
        const monthlyTrainingCost = TRAINING_RATES[plan] * WEEKS_PER_MONTH;
        const monthlyCoachingCost = coachingHours * PRIVATE_COACHING_RATE * WEEKS_PER_MONTH;
        const monthlyCompCost = competitions * COMPETITION_ENTRY_FEE;
        const totalMonthlyCost = monthlyTrainingCost + monthlyCoachingCost + monthlyCompCost;

        // Weight Comparison Logic
        let weightStatus = '';
        let weightBadgeClass = '';
        let weightDetail = '';

        if (categoryKey === 'unlimited') {
            weightStatus = 'Within Category';
            weightBadgeClass = 'success';
            weightDetail = `Athlete is in the Heavyweight (Unlimited) category.`;
        } else {
            const limit = parseFloat(categoryKey);
            if (weight <= limit) {
                weightStatus = 'Within Category';
                weightBadgeClass = 'success';
                weightDetail = `Current weight (${weight}kg) is within the ${WEIGHT_CATEGORIES[categoryKey]} limit (${limit}kg).`;
            } else {
                weightStatus = 'Above Category';
                weightBadgeClass = 'error';
                const diff = (weight - limit).toFixed(1);
                weightDetail = `Current weight (${weight}kg) is ${diff}kg above the ${WEIGHT_CATEGORIES[categoryKey]} limit (${limit}kg).`;
            }
        }

        // Update UI Results
        document.getElementById('resAthleteName').textContent = name;
        document.getElementById('resTrainingCost').textContent = `£${monthlyTrainingCost.toFixed(2)}`;
        document.getElementById('resCoachingCost').textContent = `£${monthlyCoachingCost.toFixed(2)}`;
        document.getElementById('resCompCost').textContent = `£${monthlyCompCost.toFixed(2)}`;
        document.getElementById('resTotalCost').textContent = `£${totalMonthlyCost.toFixed(2)}`;
        
        const statusEl = document.getElementById('resWeightStatus');
        const badgeEl = document.getElementById('weightBadge');
        statusEl.textContent = weightStatus;
        badgeEl.className = `badge ${weightBadgeClass}`;
        document.getElementById('resWeightDetail').textContent = weightDetail;

        // Show Result Section
        resultSection.classList.remove('hidden');
        resultSection.scrollIntoView({ behavior: 'smooth' });
    });

    // Reset Functionality
    resetBtn.addEventListener('click', () => {
        calcForm.reset();
        numCompetitionsInput.disabled = false;
        compNote.classList.add('hidden');
        resultSection.classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
