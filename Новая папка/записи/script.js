const form = document.getElementById('note-form');
const notesList = document.getElementById('notes-list');
const emptyNote = document.getElementById('empty-note');
const formTitle = document.getElementById('form-title');
const editIndexInput = document.getElementById('edit-index');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');

const ingredientsList = document.getElementById('ingredients-list');
const stepsList = document.getElementById('steps-list');
const addIngredientBtn = document.getElementById('add-ingredient');
const addStepBtn = document.getElementById('add-step');
const imageInput = document.getElementById('image');

let notes = JSON.parse(localStorage.getItem('pastry-notes') || '[]');

function saveNotes() {
    try {
        localStorage.setItem('pastry-notes', JSON.stringify(notes));
    } catch (e) {
        alert('Не удалось сохранить: возможно, картинка слишком большая. Попробуйте выбрать файл меньше.');
    }
}

function addDynamicRow(container, placeholder) {
    const row = document.createElement('div');
    row.className = 'dynamic-row';
    row.innerHTML = `
        <input type="text" placeholder="${placeholder}">
        <button type="button" class="remove-line">×</button>
    `;
    row.querySelector('.remove-line').addEventListener('click', () => row.remove());
    container.appendChild(row);
}

addIngredientBtn.addEventListener('click', () => addDynamicRow(ingredientsList, 'Например: мука — 200 г'));
addStepBtn.addEventListener('click', () => addDynamicRow(stepsList, 'Например: смешать сухие ингредиенты'));

function getRows(container) {
    return Array.from(container.querySelectorAll('input'))
        .map(input => input.value.trim())
        .filter(Boolean);
}

function renderNotes() {
    notesList.querySelectorAll('.note').forEach(el => el.remove());

    if (notes.length === 0) {
        emptyNote.style.display = 'block';
        return;
    }

    emptyNote.style.display = 'none';

    notes.forEach((note, index) => {
        const article = document.createElement('article');
        article.className = 'note';

        const imgHtml = note.image
            ? `<div class="note-img"><img src="${note.image}" alt="${note.title}"></div>`
            : '';

        const ingredientsHtml = note.ingredients && note.ingredients.length
            ? `<div class="note-section-title">Ингредиенты:</div>
               <ul>${note.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>`
            : '';

        const stepsHtml = note.steps && note.steps.length
            ? `<div class="note-section-title">Действия:</div>
               <ol>${note.steps.map(s => `<li>${s}</li>`).join('')}</ol>`
            : '';

        article.innerHTML = `
            ${imgHtml}
            <h3>${note.title}</h3>
            <div class="note-meta">Время: ${note.time}</div>
            ${ingredientsHtml}
            ${stepsHtml}
            <div class="note-meta">${note.date}</div>
            <div class="note-actions">
                <button class="note-edit" data-index="${index}">Изменить</button>
                <button class="note-delete" data-index="${index}">Удалить</button>
            </div>
        `;

        notesList.appendChild(article);
    });

    notesList.querySelectorAll('.note-delete').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.index);
            notes.splice(idx, 1);
            saveNotes();
            renderNotes();
        });
    });

    notesList.querySelectorAll('.note-edit').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.index);
            startEdit(idx);
        });
    });
}

function startEdit(index) {
    const note = notes[index];
    if (!note) return;

    editIndexInput.value = index;
    formTitle.textContent = 'Редактирование записи';
    saveBtn.textContent = 'Сохранить изменения';
    cancelBtn.style.display = 'inline-block';

    document.getElementById('title').value = note.title;
    document.getElementById('time').value = note.time;

    ingredientsList.innerHTML = '';
    (note.ingredients || []).forEach(ing => {
        addDynamicRow(ingredientsList, 'Например: мука — 200 г');
        ingredientsList.lastElementChild.querySelector('input').value = ing;
    });

    stepsList.innerHTML = '';
    (note.steps || []).forEach(step => {
        addDynamicRow(stepsList, 'Например: смешать сухие ингредиенты');
        stepsList.lastElementChild.querySelector('input').value = step;
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
    form.reset();
    editIndexInput.value = -1;
    formTitle.textContent = 'Новая запись';
    saveBtn.textContent = 'Сохранить';
    cancelBtn.style.display = 'none';
    ingredientsList.innerHTML = '';
    stepsList.innerHTML = '';
    addDynamicRow(ingredientsList, 'Например: мука — 200 г');
    addDynamicRow(stepsList, 'Например: смешать сухие ингредиенты');
}

cancelBtn.addEventListener('click', resetForm);

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const time = document.getElementById('time').value.trim();
    const ingredients = getRows(ingredientsList);
    const steps = getRows(stepsList);
    const editIndex = Number(editIndexInput.value);

    if (!title || !time || !ingredients.length || !steps.length) {
        alert('Заполните название, время, хотя бы один ингредиент и один шаг.');
        return;
    }

    const date = new Date().toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const file = imageInput.files[0];

    function finish(imageData) {
        if (editIndex >= 0) {
            const old = notes[editIndex];
            notes[editIndex] = {
                title,
                time,
                ingredients,
                steps,
                image: imageData !== undefined ? imageData : old.image,
                date: old.date
            };
        } else {
            notes.unshift({
                title,
                time,
                ingredients,
                steps,
                image: imageData || null,
                date
            });
        }

        saveNotes();
        renderNotes();
        resetForm();
    }

    if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
            finish(event.target.result);
        };
        reader.readAsDataURL(file);
    } else {
        finish(undefined);
    }
});

resetForm();
renderNotes();