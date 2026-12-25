const questions = [
    {
        q: 'Какое настроение у тебя сегодня?',
        a: [
            { t: 'Хочу уюта и тепла', r: 'chocolate' },
            { t: 'Лёгкое и свежее', r: 'cheesecake' },
            { t: 'Праздничное', r: 'mousse' },
            { t: 'Спокойное и размеренное', r: 'eclair' },
            { t: 'Яркое и фруктовое', r: 'fruit' }
        ]
    },
    {
        q: 'Какой вкус тебе ближе?',
        a: [
            { t: 'Глубокий шоколад', r: 'chocolate' },
            { t: 'Сливочная нежность', r: 'cheesecake' },
            { t: 'Ягодная кислинка', r: 'mousse' },
            { t: 'Заварной крем', r: 'eclair' },
            { t: 'Свежие фрукты', r: 'fruit' }
        ]
    },
    {
        q: 'Сколько времени готовы ждать десерт?',
        a: [
            { t: 'Готов ждать долго', r: 'chocolate' },
            { t: 'Полчаса — норм', r: 'cheesecake' },
            { t: 'Главное — красиво', r: 'mousse' },
            { t: 'Хочу побыстрее', r: 'eclair' },
            { t: 'Лучше сразу', r: 'fruit' }
        ]
    },
    {
        q: 'С кем бы ты разделил десерт?',
        a: [
            { t: 'С близким человеком', r: 'chocolate' },
            { t: 'С подругой за чаем', r: 'cheesecake' },
            { t: 'На празднике', r: 'mousse' },
            { t: 'С кофе в одиночестве', r: 'eclair' },
            { t: 'С детьми', r: 'fruit' }
        ]
    },
    {
        q: 'Какая текстура тебе нравится?',
        a: [
            { t: 'Плотная и насыщенная', r: 'chocolate' },
            { t: 'Кремовая и гладкая', r: 'cheesecake' },
            { t: 'Воздушная', r: 'mousse' },
            { t: 'Хрустящая снаружи', r: 'eclair' },
            { t: 'Сочная', r: 'fruit' }
        ]
    },
    {
        q: 'Какой цвет тебя привлекает?',
        a: [
            { t: 'Тёмный шоколад', r: 'chocolate' },
            { t: 'Белоснежный', r: 'cheesecake' },
            { t: 'Ярко-красный', r: 'mousse' },
            { t: 'Золотистый', r: 'eclair' },
            { t: 'Разноцветный', r: 'fruit' }
        ]
    },
    {
        q: 'Что для тебя важнее в десерте?',
        a: [
            { t: 'Насыщенность', r: 'chocolate' },
            { t: 'Нежность', r: 'cheesecake' },
            { t: 'Эффектность', r: 'mousse' },
            { t: 'Классика', r: 'eclair' },
            { t: 'Свежесть', r: 'fruit' }
        ]
    },
    {
        q: 'Какой напиток выберешь?',
        a: [
            { t: 'Крепкий кофе', r: 'chocolate' },
            { t: 'Чай с молоком', r: 'cheesecake' },
            { t: 'Ягодный морс', r: 'mousse' },
            { t: 'Капучино', r: 'eclair' },
            { t: 'Свежий сок', r: 'fruit' }
        ]
    },
    {
        q: 'Какой праздник тебе ближе?',
        a: [
            { t: 'День рождения', r: 'chocolate' },
            { t: 'Семейный ужин', r: 'cheesecake' },
            { t: 'Свидание', r: 'mousse' },
            { t: 'Утро выходного дня', r: 'eclair' },
            { t: 'Пикник', r: 'fruit' }
        ]
    },
    {
        q: 'Что ты выберешь в кондитерской?',
        a: [
            { t: 'Кусок торта', r: 'chocolate' },
            { t: 'Чизкейк', r: 'cheesecake' },
            { t: 'Муссовое пирожное', r: 'mousse' },
            { t: 'Эклер', r: 'eclair' },
            { t: 'Тарталетку с фруктами', r: 'fruit' }
        ]
    },
    {
        q: 'Какой аромат тебе нравится?',
        a: [
            { t: 'Какао и ваниль', r: 'chocolate' },
            { t: 'Сливочный', r: 'cheesecake' },
            { t: 'Ягодный', r: 'mousse' },
            { t: 'Кофейный', r: 'eclair' },
            { t: 'Цитрусовый', r: 'fruit' }
        ]
    },
    {
        q: 'Как ты относишься к сладкому?',
        a: [
            { t: 'Люблю понасыщеннее', r: 'chocolate' },
            { t: 'Умеренно', r: 'cheesecake' },
            { t: 'Главное — баланс', r: 'mousse' },
            { t: 'Обожаю крем', r: 'eclair' },
            { t: 'Предпочитаю кислинку', r: 'fruit' }
        ]
    },
    {
        q: 'Какой размер порции тебе подходит?',
        a: [
            { t: 'Большой кусок', r: 'chocolate' },
            { t: 'Средний', r: 'cheesecake' },
            { t: 'Маленькое, но изысканное', r: 'mousse' },
            { t: 'Одно пирожное', r: 'eclair' },
            { t: 'Лёгкая порция', r: 'fruit' }
        ]
    },
    {
        q: 'Какой стиль оформления нравится?',
        a: [
            { t: 'Классический', r: 'chocolate' },
            { t: 'Минимализм', r: 'cheesecake' },
            { t: 'Яркий и глянцевый', r: 'mousse' },
            { t: 'Уютный', r: 'eclair' },
            { t: 'Летний', r: 'fruit' }
        ]
    },
    {
        q: 'Что бы ты выбрал на десерт прямо сейчас?',
        a: [
            { t: 'Шоколадный торт', r: 'chocolate' },
            { t: 'Чизкейк', r: 'cheesecake' },
            { t: 'Муссовый десерт', r: 'mousse' },
            { t: 'Эклеры', r: 'eclair' },
            { t: 'Фруктовые пирожные', r: 'fruit' }
        ]
    }
];

const results = {
    chocolate: {
        title: 'Шоколадный торт',
        img: '../foto/1.jpg',
        text: 'Сегодня тебе хочется насыщенного, глубокого вкуса. Шоколадный торт с ганашем — идеальный выбор: он согреет и подарит чувство уюта.'
    },
    cheesecake: {
        title: 'Чизкейк',
        img: '../foto/2.jpg',
        text: 'Тебе нужна нежность и сливочная гладкость. Чизкейк с ягодной глазурью — лёгкий, но сытный десерт, который подойдёт к чаю или кофе.'
    },
    mousse: {
        title: 'Муссовый десерт',
        img: '../foto/3.jpg',
        text: 'Ты настроен на что-то эффектное и воздушное. Муссовый десерт с яркой глазурью — это праздник в каждом кусочке.'
    },
    eclair: {
        title: 'Эклеры',
        img: '../foto/10.jpg',
        text: 'Тебе по душе классика и кремовая текстура. Эклеры с заварным кремом — уютный выбор для спокойного вечера или утра выходного дня.'
    },
    fruit: {
        title: 'Фруктовые пирожные',
        img: '../foto/9.jpg',
        text: 'Тебе хочется свежести и яркости. Фруктовые пирожные с лёгким муссом подарят заряд бодрости и настроения.'
    }
};

let current = 0;
let scores = {
    chocolate: 0,
    cheesecake: 0,
    mousse: 0,
    eclair: 0,
    fruit: 0
};

const quizEl = document.getElementById('quiz');
const resultEl = document.getElementById('result');
const questionText = document.getElementById('question-text');
const answersEl = document.getElementById('answers');
const currentQ = document.getElementById('current-q');

function showQuestion() {
    const q = questions[current];
    currentQ.textContent = current + 1;
    questionText.textContent = q.q;
    answersEl.innerHTML = '';

    q.a.forEach(answer => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer.t;
        btn.addEventListener('click', () => {
            scores[answer.r]++;
            current++;
            if (current < questions.length) {
                showQuestion();
            } else {
                showResult();
            }
        });
        answersEl.appendChild(btn);
    });
}

function showResult() {
    quizEl.style.display = 'none';
    resultEl.style.display = 'block';

    let best = 'chocolate';
    let max = -1;
    for (const key in scores) {
        if (scores[key] > max) {
            max = scores[key];
            best = key;
        }
    }

    const res = results[best];
    document.getElementById('result-title').textContent = res.title;
    document.getElementById('result-img').src = res.img;
    document.getElementById('result-img').alt = res.title;
    document.getElementById('result-text').textContent = res.text;
}

document.getElementById('restart').addEventListener('click', () => {
    current = 0;
    scores = { chocolate: 0, cheesecake: 0, mousse: 0, eclair: 0, fruit: 0 };
    resultEl.style.display = 'none';
    quizEl.style.display = 'block';
    showQuestion();
});

showQuestion();