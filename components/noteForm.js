import {colors} from '../src/constant/colors';


export function noteForm(onCreateNote){
    const form = document.createElement('form'); //create element crea el elemento en html como una etiqueta, en este caso crea un form y abajo creara su atributo que es un placeholder
    form.className = 'note-form';

    const titleInput = document.createElement('input');
    titleInput.placeholder = 'Titulo';
    const textInput = document.createElement('textarea');
    textInput.placeholder = 'Contenido';

    const colorSelect = document.createElement('select');
    colors.forEach((color) => {
        const opcion = document.createElement('option');
        opcion.value = color;
        opcion.textContent = color;
        colorSelect.appendChild(opcion);
    });

    const button = document.createElement('button');
    button.textContent = 'Guardar';

    form.append(titleInput, textInput, colorSelect, button);
    form.addEventListener('submit', (e)=>{
        e.preventDefault();
        if(!titleInput.value || !textInput.value) return;

        onCreateNote({
            title : titleInput.value,
            content : textInput.value,
            color : colorSelect.value
        });
        form.reset();
    });
    return form;
}