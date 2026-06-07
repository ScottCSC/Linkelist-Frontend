const linkedListDisplay = document.getElementById('linkedListDisplay');

// Clase para manejar la lista enlazada
class LinkedList {
    constructor() {
        this.head = null; // Inicializa la cabeza de la lista como nula
    }

    // Método para agregar un nodo a la lista
    add(value, position = null) {
        const newNode = { value, next: null }; // Crea un nuevo nodo
        if (position === null || position >= this.size()) {
            // Si no se especifica posición o es mayor que el tamaño, agrega al final
            if (!this.head) this.head = newNode; // Si la lista está vacía, el nuevo nodo es la cabeza
            else {
                let current = this.head;
                while (current.next) current = current.next; // Navega hasta el final de la lista
                current.next = newNode; // Agrega el nuevo nodo al final
            }
            return this.size() - 1; // Retorna la posición del nodo agregado
        } else {
            // Agrega en una posición específica
            if (position === 0) {
                newNode.next = this.head; // Inserta al inicio
                this.head = newNode;
            } else {
                let current = this.head;
                let previous = null;
                let index = 0;
                while (index < position) {
                    previous = current;
                    current = current.next; // Navega hasta la posición deseada
                    index++;
                }
                newNode.next = current; // Inserta el nuevo nodo
                previous.next = newNode;
            }
            return position; // Retorna la posición del nodo agregado
        }
    }

    // Método para eliminar un nodo en una posición específica
    remove(position) {
        if (position < 0 || position >= this.size()) return; // Verifica si la posición es válida
        if (position === 0) this.head = this.head.next; // Elimina la cabeza
        else {
            let current = this.head;
            let previous = null;
            let index = 0;
            while (index < position) {
                previous = current;
                current = current.next; // Navega hasta la posición deseada
                index++;
            }
            previous.next = current.next; // Elimina el nodo
        }
    }

    // Método para obtener el tamaño de la lista
    size() {
        let count = 0;
        let current = this.head;
        while (current) {
            count++;
            current = current.next; // Cuenta los nodos
        }
        return count;
    }

    // Método para convertir la lista a un array
    toArray() {
        const array = [];
        let current = this.head;
        while (current) {
            array.push(current.value); // Agrega el valor de cada nodo al array
            current = current.next;
        }
        return array;
    }
}

// Instancia de la lista enlazada
const linkedList = new LinkedList();

// Configuración de Sortable.js para permitir arrastrar y soltar nodos
Sortable.create(linkedListDisplay, {
    animation: 200,
    onStart: evt => evt.item.classList.add('dragging'), // Añade clase al iniciar el arrastre
    onEnd: evt => {
        evt.item.classList.remove('dragging'); // Remueve clase al finalizar el arrastre
        updateListOrder(); // Actualiza el orden de la lista
    }
});

// Función para agregar un nodo a la lista
function addNode() {
    const nodeValue = document.getElementById('nodeValue').value.trim();
    const positionValue = parseInt(document.getElementById('positionValue').value);

    if (nodeValue === '') {
        alert('Por favor, ingrese un valor para el nodo.'); // Verifica que el valor no esté vacío
        return;
    }

    if (!isNaN(positionValue) && positionValue < 0) {
        alert('La posición no puede ser un número negativo.'); // Verifica que la posición no sea negativa
        return;
    }

    // Obtener la posición del nodo agregado
    const addedPosition = linkedList.add(nodeValue, isNaN(positionValue) ? null : positionValue);
    document.getElementById('nodeValue').value = ''; // Limpia el campo de valor
    document.getElementById('positionValue').value = ''; // Limpia el campo de posición
    renderList(addedPosition); // Resaltar el nodo agregado
}

// Función para eliminar un nodo
function removeNode(index) {
    linkedList.remove(index); // Elimina el nodo en la posición dada
    renderList(null); // Sin resaltar ningún nodo
}

// Función para renderizar la lista en el DOM
function renderList(highlightIndex) {
    linkedListDisplay.innerHTML = ''; // Limpia la visualización actual
    const nodes = linkedList.toArray(); // Obtiene los nodos como un array
    nodes.forEach((value, index) => {
        const nodeElement = document.createElement('div');
        nodeElement.className = 'node';
        if (index === highlightIndex) nodeElement.classList.add('last-node'); // Resaltar solo el nodo agregado
        nodeElement.innerText = value;

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.innerText = 'Eliminar';
        deleteButton.onclick = () => removeNode(index); // Asigna la función de eliminar al botón
        nodeElement.appendChild(deleteButton);

        linkedListDisplay.appendChild(nodeElement); // Agrega el nodo al contenedor
    });
}

// Función para actualizar el orden de la lista después de arrastrar
function updateListOrder() {
    const nodes = document.querySelectorAll('#linkedListDisplay .node');
    const newLinkedList = new LinkedList();

    nodes.forEach(node => {
        const value = node.childNodes[0].nodeValue.trim(); // Obtiene el valor del nodo
        newLinkedList.add(value); // Agrega el valor a la nueva lista enlazada
    });

    linkedList.head = newLinkedList.head; // Actualiza la cabeza de la lista original
}
