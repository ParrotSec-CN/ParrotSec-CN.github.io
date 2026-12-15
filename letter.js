(() => {
  const dialog = document.getElementById('farewell')
  const link = document.querySelector('[aria-controls="farewell"]')
  const scroll = dialog.querySelector('.letter-scroll')
  const open = () => {
    dialog.showModal()
    scroll.scrollTop = 0
  }
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    open()
  })
  for (const button of dialog.querySelectorAll('button')) {
    button.addEventListener('click', () => dialog.close())
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close()
  })
  if (dialog.open) {
    dialog.close()
    open()
  }
})()
