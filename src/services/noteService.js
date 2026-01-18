import {load,save} from '../utils/storgae';

const STORAGE_KEY = 'keep-notes';

let notes = load(STORAGE_KEY) || [];

export function getnotes(){
    return notes;
}

export function addNote(note){
    const newNote = {
        ...note,
        id: crypto.randomUUID(),
    };
    notes.push(newNote);
    save(STORAGE_KEY, notes)
}

export function deleteNote(id){
    notes = notes.filter((note)=>note.id !== id);
    save(STORAGE_KEY, notes);
}

