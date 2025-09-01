alert('main.js cargado correctamente');

document.addEventListener('DOMContentLoaded', () => {
    const welcomeButton = document.getElementById('welcomeButton');
    const addButton = document.getElementById('addButton');
    const removeButton = document.getElementById('removeButton');
    const itemList = document.getElementById('itemList');

    welcomeButton.addEventListener('click', () => {
        alert('¡Bienvenido! Esta es tu sorpresa 🎉');
    });

    addButton.addEventListener('click', () => {
        const li = document.createElement('li');
        li.textContent = 'Nuevo elemento';
        itemList.appendChild(li);
        alert('¡Elemento agregado!');
    });

    removeButton.addEventListener('click', () => {
        if (itemList.lastChild) {
            itemList.removeChild(itemList.lastChild);
            alert('Elemento eliminado');
        } else {
            alert('No hay elementos para eliminar');
        }
    });
});