class TotoGenerator extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'generator-wrapper');

        const button = document.createElement('button');
        button.textContent = 'Get Your Lucky Numbers';
        button.addEventListener('click', () => this.generateNumbers());

        const numbersContainer = document.createElement('div');
        numbersContainer.setAttribute('class', 'numbers-container');

        const style = document.createElement('style');
        style.textContent = `
            @keyframes number-appear {
                from {
                    opacity: 0;
                    transform: scale(0.5);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }

            .generator-wrapper {
                background: var(--card-background, rgba(255, 255, 255, 0.05));
                backdrop-filter: blur(10px);
                border: 1px solid var(--card-border-color, rgba(255, 255, 255, 0.2));
                border-radius: 20px;
                padding: 2.5rem 3rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 2.5rem;
                box-shadow: 
                    0 4px 6px rgba(0, 0, 0, 0.1),
                    0 1px 3px rgba(0, 0, 0, 0.08),
                    0 10px 20px rgba(0, 0, 0, 0.05),
                    0 20px 40px rgba(0, 0, 0, 0.03);
            }

            button {
                font-family: 'Poppins', sans-serif;
                background: linear-gradient(45deg, var(--primary-color, #6a11cb), var(--secondary-color, #2575fc));
                color: var(--text-color, #ffffff);
                border: none;
                padding: 1rem 2rem;
                font-size: 1.1rem;
                font-weight: 600;
                border-radius: 50px;
                cursor: pointer;
                transition: transform 0.3s ease, box-shadow 0.3s ease;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            }

            button:hover {
                transform: translateY(-3px);
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
            }

            .numbers-container {
                display: flex;
                gap: 1rem;
                flex-wrap: wrap;
                justify-content: center;
                min-height: 60px;
            }

            .number-circle {
                width: 55px;
                height: 55px;
                border-radius: 50%;
                background: linear-gradient(135deg, var(--secondary-color, #2575fc), var(--primary-color, #6a11cb));
                color: var(--text-color, #ffffff);
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 1.6rem;
                font-weight: 600;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
                animation: number-appear 0.5s ease-out forwards;
                opacity: 0;
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(wrapper);
        wrapper.appendChild(button);
        wrapper.appendChild(numbersContainer);

        this.numbersContainer = numbersContainer;
    }

    generateNumbers() {
        this.numbersContainer.innerHTML = '';
        const numbers = new Set();
        while (numbers.size < 7) {
            const randomNumber = Math.floor(Math.random() * 49) + 1;
            numbers.add(randomNumber);
        }

        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

        sortedNumbers.forEach((number, index) => {
            const numberCircle = document.createElement('div');
            numberCircle.setAttribute('class', 'number-circle');
            numberCircle.textContent = number;
            // Stagger the animation
            numberCircle.style.animationDelay = `${index * 0.1}s`;
            this.numbersContainer.appendChild(numberCircle);
        });
    }
}

customElements.define('toto-generator', TotoGenerator);
