const search = document.querySelector('input')
const scenes = document.querySelectorAll('aside button')
const subjects = document.querySelectorAll('.subjects button')
const sections = document.querySelectorAll('.list section')
let scene = Number(location.hash.match(/^#s([0-4])$/)?.[1] || 0)
let subject = -1
function update() {
  const term = search.value.trim().toLowerCase()
  const all = !!term || scene === -1
  let count = 0
  scenes.forEach((b,i) => b.setAttribute('aria-pressed', !all && scene === i))
  subjects.forEach(b => b.setAttribute('aria-pressed', Number(b.value) === subject))
  sections.forEach((section,i) => {
    section.querySelector('h3').hidden = !all
    for (const row of section.querySelectorAll('a')) {
      row.hidden = (!all && i !== scene) ||
        (subject !== -1 && !row.dataset.sub.includes(subject)) ||
        !row.querySelector('strong').textContent.toLowerCase().includes(term)
      if (!row.hidden) count++
    }
    section.hidden = !section.querySelector('a:not([hidden])')
  })
  document.querySelector('#empty').hidden = count > 0
}
function selectScene(i) {
  scene = i
  subject = -1
  search.value = ''
  update()
}
scenes.forEach((b,i) => b.onclick = () => selectScene(i))
subjects.forEach(b => b.onclick = () => {
  subject = Number(b.value)
  update()
})
search.oninput = update
document.querySelector('#reset').onclick = () => selectScene(-1)
update()
