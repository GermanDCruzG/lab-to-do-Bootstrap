//Función Lista de tareas
function ListaTareas() {
    this.tareas = []
    //Dentro de esta función se define un método para agregar tareas a la lista
    this.agregar = function(tarea) {
        this.tareas.push(tarea)
        };
    this.eliminar = function(indice) {
        this.tareas.splice(indice, 1);
    };
    this.mostrar = function() {
        let listaDom = document.getElementById("lista");
        listaDom.innerHTML = ""; // Limpia lista    
        
        console.log("Lista de tareas: ")
        for (let i = 0; i < this.tareas.length; i++) {
            let li = document.createElement("li");
            li.innerHTML = `
                ${this.tareas[i]}
                <button class="borrar" onclick="borrarTarea(${i})">X</button>
            `;
            listaDom.appendChild(li);
        }
            console.log((i + 1) + "." + this.tareas[i])
        }
    }

//En esta línea se solicita a la función ListaTareas que cree con new una nueva tarea
let lista1 = new ListaTareas();

//Se muestra la lista de compras con los elementos agregados con el método agregar
lista1.mostrar();

//Función conectada al botón HTML
function agregarTarea() {
    let entrada = document.getElementById("nuevaTarea");
    let texto = entrada.value.trim();
    if (texto === "") {
        alert("Por favor escribe una tarea.");
        return;
    }
    alert("Has agregado una nueva tarea.");
    lista1.agregar(texto);
    entrada.value = "";
    lista1.mostrar();    
}

//Función para borrar tarea desde el botón
function borrarTarea(indice) {
    lista1.eliminar(indice);
    lista1.mostrar();
}