const choice = document.querySelector('#division')
const link = document.querySelector('#join-mail')
if (choice && link) {
  const initial = link.href
  function updateDraft() {
    link.href = initial.replace(
      encodeURIComponent('diminati: '),
      encodeURIComponent('diminati: ' + choice.value),
    )
  }
  choice.addEventListener('change', updateDraft)
  updateDraft()
}
