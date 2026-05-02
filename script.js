<script>
let completedSections = new Set(['teoria']);

function openTab(evt, tabName) {
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".tab-link").forEach(l => l.classList.remove("active"));
    
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");

    completedSections.add(tabName);
    updateProgress();
}

function updateProgress() {
    let progress = (completedSections.size / 4) * 100;
    document.getElementById("bar").style.width = progress + "%";
    document.getElementById("percent").innerText = Math.round(progress) + "%";
}

function validateIcfes() {
    const selected = document.querySelector('input[name="q1"]:checked');
    const result = document.getElementById("quiz-result");
    if (!selected) {
        result.innerHTML = "<p style='color: orange'>Selecciona una opción primero.</p>";
        return;
    }
    if (selected.value === "b") {
        result.innerHTML = "<p style='color: green'><strong>¡Correcto!</strong> La Negrita aumenta el grosor del trazo, lo que visualmente destaca el título sin afectar el tamaño.</p>";
    } else {
        result.innerHTML = "<p style='color: red'><strong>Incorrecto.</strong> Revisa el concepto de Formato de Carácter en la primera sección.</p>";
    }
}

// Lógica de Juego
document.querySelectorAll('.item').forEach(item => {
    item.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text', e.target.id);
    });
});

function allowDrop(e) { e.preventDefault(); }

function drop(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData('text');
    const draggableElement = document.getElementById(id);
    const dropzone = e.target.closest('.zone');
    const typeNeeded = dropzone.id === 'zone-caracter' ? 'caracter' : 'parrafo';

    if (draggableElement.getAttribute('data-type') === typeNeeded) {
        dropzone.appendChild(draggableElement);
        draggableElement.style.background = "#10ac84";
        checkGameWin();
    } else {
        alert("¡Cuidado! Esa herramienta no pertenece a esta categoría.");
    }
}

function checkGameWin() {
    if (document.querySelectorAll('.draggables .item').length === 0) {
        document.getElementById('game-feedback').innerHTML = "<h3>🎉 ¡Laboratorio completado! Eres un experto en formatos.</h3>";
    }
}
</script>