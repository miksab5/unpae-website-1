// Drag-to-scroll for the nav bar and image carousels, plus scrolling the
// active nav item into view (same behaviour as the original site).
(function () {
  document.querySelectorAll('.drag').forEach(function (el) {
    var down = false, moved = false, startX = 0, startLeft = 0
    el.addEventListener('mousedown', function (e) {
      down = true; moved = false; startX = e.pageX; startLeft = el.scrollLeft
    })
    window.addEventListener('mouseup', function () { down = false })
    el.addEventListener('mouseleave', function () { down = false })
    el.addEventListener('mousemove', function (e) {
      if (!down) return
      e.preventDefault()
      if (Math.abs(e.pageX - startX) > 3) moved = true
      el.scrollLeft = startLeft - (e.pageX - startX)
    })
    // A drag must not trigger a click on a link inside the bar
    el.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false }
    }, true)
    el.addEventListener('dragstart', function (e) { e.preventDefault() })
  })

  window.addEventListener('load', function () {
    var active = document.querySelector('.nav .active')
    if (active) {
      var nav = active.closest('.drag')
      nav.scrollLeft = active.offsetLeft - nav.offsetLeft
    }
  })
})()
