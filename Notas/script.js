let notes = JSON.parse(localStorage.getItem('notes')) || [];

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');
const noteInput = document.getElementById('note-input');
const addNoteBtn = document.getElementById('add-note-btn');
const notesList = document.getElementById('notes-list');

async function getQuote() {
    try {
        const quoteText = document.getElementById('quote-text');
        const quoteAuthor = document.getElementById('quote-author');
        
        quoteText.innerText = "Cargando inspiración...";

        const response = await fetch('https://dummyjson.com/quotes/random'); 
        const data = await response.json();

        quoteText.innerText = `"${data.quote}"`; 
        quoteAuthor.innerText = `- ${data.author}`;
        
    } catch (error) {
        console.error("Error al obtener la frase: - script.js:24", error);
    }
}

function renderNotes() {

    const sortedNotes = [...notes].sort((a, b) => b.important - a.important);
    
    notesList.innerHTML = '';
    sortedNotes.forEach(note => {
        const li = document.createElement('li');
        li.className = `note-item ${note.important ? 'important' : ''}`;
        li.dataset.id = note.id;
        
        li.innerHTML = `
            <span>${note.text}</span>
            <div class="actions">
                <button class="btn-star">🌟</button>
                <button class="btn-del">🗑️</button>
            </div>
        `;
        notesList.appendChild(li);
    });
    
    updateStats();
    saveToLocalStorage();
}

function addNote() {
    const text = noteInput.value.trim();
    if (!text) return alert("La nota no puede estar vacía");

    const newNote = {
        id: Date.now(),
        text: text,
        important: false
    };

    notes.push(newNote);
    noteInput.value = '';
    renderNotes();
}

function toggleImportant(id) {
    notes = notes.map(note => 
        note.id === id ? { ...note, important: !note.important } : note
    );
    renderNotes();
}

function deleteNote(id, element) {

    element.classList.add('fade-out');
    
    setTimeout(() => {
        notes = notes.filter(note => note.id !== id);
        renderNotes();
    }, 300);
}

function updateStats() {
    document.getElementById('total-count').innerText = notes.length;
    document.getElementById('important-count').innerText = notes.filter(n => n.important).length;
}

function saveToLocalStorage() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

newQuoteBtn.addEventListener('click', getQuote);

addNoteBtn.addEventListener('click', addNote);

notesList.addEventListener('click', (e) => {
    const id = Number(e.target.closest('.note-item').dataset.id);
    const element = e.target.closest('.note-item');

    if (e.target.classList.contains('btn-star')) toggleImportant(id);
    if (e.target.classList.contains('btn-del')) deleteNote(id, element);
});
window.onload = () => {
    getQuote();
    renderNotes();
};