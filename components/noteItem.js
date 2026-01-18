export function NoteItem(note, onDelete){
    const card = document.createElement('article');
    card.className = 'card-note';
    card.style.background = note.color;

    const title = document.createElement('h3');
    title.textContent = note.title;

    const content = document.createElement('p');
    content.textContent = note.content;

    const btn = document.createElement('button');
    btn.textContent = '🗑️';
    btn.addEventListener('click',() => onDelete(note.id));
    card.append(title,content,btn);
    return card; 
}