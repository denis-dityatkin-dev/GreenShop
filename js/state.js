document.addEventListener('DOMContentLoaded', () => {
    const countrySelect = document.getElementById('country');
    const stateSelect = document.getElementById('state');
    const stateContainer = document.getElementById('state-container');
    const stateLabel = document.querySelector('label[for="state"]');

    if (!countrySelect || !stateSelect || !stateContainer) return;

    const statesData = {
        'USA': [
            { value: 'AL', text: 'Alabama' }, { value: 'AK', text: 'Alaska' }, { value: 'AZ', text: 'Arizona' }, 
            { value: 'AR', text: 'Arkansas' }, { value: 'CA', text: 'California' }, { value: 'CO', text: 'Colorado' }, 
            { value: 'CT', text: 'Connecticut' }, { value: 'DE', text: 'Delaware' }, { value: 'FL', text: 'Florida' }, 
            { value: 'GA', text: 'Georgia' }, { value: 'HI', text: 'Hawaii' }, { value: 'ID', text: 'Idaho' }, 
            { value: 'IL', text: 'Illinois' }, { value: 'IN', text: 'Indiana' }, { value: 'IA', text: 'Iowa' }, 
            { value: 'KS', text: 'Kansas' }, { value: 'KY', text: 'Kentucky' }, { value: 'LA', text: 'Louisiana' }, 
            { value: 'ME', text: 'Maine' }, { value: 'MD', text: 'Maryland' }, { value: 'MA', text: 'Massachusetts' }, 
            { value: 'MI', text: 'Michigan' }, { value: 'MN', text: 'Minnesota' }, { value: 'MS', text: 'Mississippi' }, 
            { value: 'MO', text: 'Missouri' }, { value: 'MT', text: 'Montana' }, { value: 'NE', text: 'Nebraska' }, 
            { value: 'NV', text: 'Nevada' }, { value: 'NH', text: 'New Hampshire' }, { value: 'NJ', text: 'New Jersey' }, 
            { value: 'NM', text: 'New Mexico' }, { value: 'NY', text: 'New York' }, { value: 'NC', text: 'North Carolina' }, 
            { value: 'ND', text: 'North Dakota' }, { value: 'OH', text: 'Ohio' }, { value: 'OK', text: 'Oklahoma' }, 
            { value: 'OR', text: 'Oregon' }, { value: 'PA', text: 'Pennsylvania' }, { value: 'RI', text: 'Rhode Island' }, 
            { value: 'SC', text: 'South Carolina' }, { value: 'SD', text: 'South Dakota' }, { value: 'TN', text: 'Tennessee' }, 
            { value: 'TX', text: 'Texas' }, { value: 'UT', text: 'Utah' }, { value: 'VT', text: 'Vermont' }, 
            { value: 'VA', text: 'Virginia' }, { value: 'WA', text: 'Washington' }, { value: 'WV', text: 'West Virginia' }, 
            { value: 'WI', text: 'Wisconsin' }, { value: 'WY', text: 'Wyoming' }, { value: 'DC', text: 'District of Columbia' }
        ],
        'Canada': [
            { value: 'AB', text: 'Alberta' }, { value: 'BC', text: 'British Columbia' }, { value: 'MB', text: 'Manitoba' },
            { value: 'NB', text: 'New Brunswick' }, { value: 'NL', text: 'Newfoundland and Labrador' }, { value: 'NS', text: 'Nova Scotia' },
            { value: 'NT', text: 'Northwest Territories' }, { value: 'NU', text: 'Nunavut' }, { value: 'ON', text: 'Ontario' },
            { value: 'PE', text: 'Prince Edward Island' }, { value: 'QC', text: 'Quebec' }, { value: 'SK', text: 'Saskatchewan' },
            { value: 'YT', text: 'Yukon' }
        ],
        // Добавили Великобританию (графства/регионы)
        'UK': [
            { value: 'ENG', text: 'England' }, { value: 'SCT', text: 'Scotland' }, { value: 'WLS', text: 'Wales' }, 
            { value: 'NIR', text: 'Northern Ireland' }
        ],
        // Добавили Украину (области)
        'Ukraine': [
            { value: 'Cherkaska', text: 'Cherkaska' }, { value: 'Chernihivska', text: 'Chernihivska' }, 
            { value: 'Chernivetska', text: 'Chernivetska' }, { value: 'Dnipropetrovska', text: 'Dnipropetrovska' }, 
            { value: 'Donetska', text: 'Donetska' }, { value: 'Ivano-Frankivska', text: 'Ivano-Frankivska' }, 
            { value: 'Kharkivska', text: 'Kharkivska' }, { value: 'Khersonska', text: 'Khersonska' }, 
            { value: 'Khmelnytska', text: 'Khmelnytska' }, { value: 'Kirovohradska', text: 'Kirovohradska' }, 
            { value: 'Kyivska', text: 'Kyivska' }, { value: 'Luhanska', text: 'Luhanska' }, 
            { value: 'Lvivska', text: 'Lvivska' }, { value: 'Mykolaivska', text: 'Mykolaivska' }, 
            { value: 'Odeska', text: 'Odeska' }, { value: 'Poltavska', text: 'Poltavska' }, 
            { value: 'Rivnenska', text: 'Rivnenska' }, { value: 'Sumska', text: 'Sumska' }, 
            { value: 'Ternopilska', text: 'Ternopilska' }, { value: 'Vinnytska', text: 'Vinnytska' }, 
            { value: 'Volynska', text: 'Volynska' }, { value: 'Zakarpatska', text: 'Zakarpatska' }, 
            { value: 'Zaporizka', text: 'Zaporizka' }, { value: 'Zhytomyrska', text: 'Zhytomyrska' },
            { value: 'Kyiv', text: 'Kyiv (City)' }
        ]
    };

    function updateStateField() {
        const country = countrySelect.value;
        
        // Очищаем старые опции
        stateSelect.innerHTML = '<option value="" disabled selected>Select a region</option>';

        // Если для страны есть список, заполняем его
        if (statesData[country]) {
            // Показываем контейнер (на случай, если он был скрыт)
            stateContainer.style.display = 'block';
            stateSelect.required = true;

            // Меняем текст заголовка в зависимости от страны
            if (country === 'USA' || country === 'Canada') {
                stateLabel.innerHTML = 'State <span>*</span>';
            } else if (country === 'UK') {
                stateLabel.innerHTML = 'Region / County <span>*</span>';
            } else if (country === 'Ukraine') {
                stateLabel.innerHTML = 'Oblast / Region <span>*</span>';
            }

            // Добавляем новые опции
            statesData[country].forEach(state => {
                const option = document.createElement('option');
                option.value = state.value;
                option.textContent = state.text;
                stateSelect.appendChild(option);
            });
        } else {
            // Если страны нет в списке (запасной вариант) — скрываем
            stateContainer.style.display = 'none';
            stateSelect.required = false;
        }

        // Сбрасываем визуальное состояние кастомного селекта
        const wrapper = stateSelect.closest('.select-wrapper');
        if (wrapper) {
            wrapper.classList.remove('_is-open');
        }
    }

    countrySelect.addEventListener('change', updateStateField);

    if (countrySelect.value) {
        updateStateField();
    }
});