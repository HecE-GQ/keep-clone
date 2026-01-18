import './style.css';

import { Header } from '../components/header'; 
import { noteList } from '../components/note_list';
import { noteForm } from '../components/noteForm';
import { Footer } from '../components/footer';

import { getnotes, addNote, deleteNote } from './services/noteService';  

const app = document.querySelector('#app');

function renderApp(){
  app.innerHTML = '';
  app.appendChild(Header());
  app.appendChild(
    noteForm((note)=>{
      addNote(note);
      renderApp();
    })
  );
  app.appendChild(
    noteList(getnotes(), (id)=>{
      deleteNote(id);
      renderApp();
    })
  );

  app.appendChild(Footer()); //footer
}

renderApp();
