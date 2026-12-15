const search = document.querySelector('input')
const filters = document.querySelectorAll('.disciplines button')
const scenes = document.querySelectorAll('.scene')

function showFeatures(selected) {
  const term = search.value.trim().toLowerCase()
  filters.forEach(button => button.setAttribute('aria-pressed', button === selected))
  let count = 0
  for (const scene of scenes) {
    for (const link of scene.querySelectorAll('a')) {
      const subject = link.querySelector('small').textContent
      const name = link.querySelector('span').textContent.toLowerCase()
      link.hidden = !name.includes(term) || (selected !== filters[0] && !subject.includes(selected.textContent))
      if (!link.hidden) count++
    }
    scene.hidden = !scene.querySelector('a:not([hidden])')
  }
  document.querySelector('#empty').hidden = count > 0
}
filters.forEach(button => button.onclick = () => showFeatures(button))
search.oninput = () => showFeatures(document.querySelector('.disciplines [aria-pressed=true]'))
document.querySelector('#reset').onclick = () => {
  search.value = ''
  showFeatures(filters[0])
}

const slides = document.querySelector('.slides')
const previous = document.querySelector('#previous')
const next = document.querySelector('#next')
function updatePage() {
  const index = Math.round(slides.scrollLeft / slides.clientWidth)
  document.querySelector('#position').value = (index + 1) + ' / ' + slides.childElementCount
  previous.disabled = index === 0
  next.disabled = index === slides.childElementCount - 1
}
previous.onclick = () => slides.scrollBy(-slides.clientWidth, 0)
next.onclick = () => slides.scrollBy(slides.clientWidth, 0)
slides.addEventListener('scroll', updatePage)
slides.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
  event.preventDefault()
  if (event.key === 'ArrowLeft') previous.click()
  else next.click()
})
updatePage()
