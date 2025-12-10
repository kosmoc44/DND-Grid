
const items = document.querySelectorAll('.container > div')
let draggedItem = null
let isSwapping = null

function animateFlip(element, oldRect, newRect) {
  const deltaX = oldRect.left - newRect.left
  const deltaY = oldRect.top - newRect.top

  if (Math.abs(deltaX) < 1 && Math.abs(deltaY)< 1) return

  element.style.transition = 'none'
  element.style.transform = `translate(${deltaX}px, ${deltaY}px)`

  element.getBoundingClientRect()

  element.classList.remove('is-animating')

  requestAnimationFrame(() => {
  element.classList.add('is-animating')
  element.style.transform = ''
  element.style.transition = ''

  })
  
  element.addEventListener('transitionend', function handler() {
    element.classList.remove('is-animating')
    element.removeEventListener('transitionend', handler)
  }, {once: true})

}

items.forEach(item => {
  item.setAttribute('draggable', 'true')

  item.addEventListener('dragstart', function() {
    draggedItem = this
    this.style.transition = 'none'
    this.style.opacity = '0.4'
  })

  item.addEventListener('dragend', function() {
    this.style.opacity = '1'
    this.style.transition = ''
    draggedItem = null
  })

  item.addEventListener('dragover', function(e) {
    e.preventDefault()
  })

  item.addEventListener('dragenter', function(e) {
    e.preventDefault()
    if (this === draggedItem) return
    if (isSwapping) return

    isSwapping = true
    const targetItem = this

    const draggedRectBefore = draggedItem.getBoundingClientRect()
    const targetRectBefore = targetItem.getBoundingClientRect()

    const currentDragArea = window.getComputedStyle(draggedItem).gridArea
    const currentDropArea = window.getComputedStyle(targetItem).gridArea

    draggedItem.style.gridArea = currentDropArea
    targetItem.style.gridArea = currentDragArea

    const draggedRectAfter = draggedItem.getBoundingClientRect()
    const targetRectAfter = targetItem.getBoundingClientRect()

    const onEnd = () => isSwapping = false

    animateFlip(draggedItem, draggedRectBefore, draggedRectAfter)
    animateFlip(targetItem, targetRectBefore, targetRectAfter)

    draggedItem.addEventListener('transitionend', onEnd, {once: true})
    targetItem.addEventListener('transitionend', onEnd, {once: true})
  })

  item.addEventListener('drop', function(e) {
    e.preventDefault()
  })
})