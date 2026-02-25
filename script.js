document.getElementById("formMeta").addEventListener("submit", function(e){
    e.preventDefault();

    const data = {
        nombre: document.getElementById("nombre").value,
        meta: document.getElementById("meta").value,
        fecha: document.getElementById("fecha").value
    };

    fetch("http://localhost:3000/insertar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(response => {
        alert("Meta guardada correctamente");
    })
    .catch(error => {
        alert("Error al guardar");
        console.error(error);
    });
});
