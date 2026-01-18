import { NoteItem } from "./noteItem";
export function noteList(notes, onDelete){
    const seccion = document.createElement('section');
    seccion.className = 'section-notes';

    notes.forEach((note) => {
        seccion.appendChild(NoteItem(note, onDelete))
    });

    return seccion;
}