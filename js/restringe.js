const input = document.getElementById('nome')
const contador = document.getElementById('contador')
input.addEventListener('input', () => {
  contador.textContent = `${input.value.length} / ${input.maxLength}`
})
