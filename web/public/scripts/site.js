// Menu, image sliders and masonry layout.
(function () {
  // MENU --------------------------------------------------------------------
  var nav = document.querySelector('[data-nav]')
  if (nav) {
    var toggle = nav.querySelector('.nav-toggle')
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open)
      toggle.setAttribute('aria-expanded', String(open))
      toggle.textContent = open ? toggle.dataset.labelClose : toggle.dataset.labelOpen
    }
    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'))
    })
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false)
    })
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) setOpen(false)
    })
  }

  // SLIDERS: click & drag, clickable arrows ---------------------------------
  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    var track = carousel.querySelector('.slides')
    var prev = carousel.querySelector('.arrow-prev')
    var next = carousel.querySelector('.arrow-next')
    var down = false
    var moved = false
    var startX = 0
    var startLeft = 0

    var updateArrows = function () {
      if (!prev || !next) return
      var max = track.scrollWidth - track.clientWidth - 2
      prev.classList.toggle('is-hidden', track.scrollLeft <= 2)
      next.classList.toggle('is-hidden', track.scrollLeft >= max)
    }

    var slideOffsets = function () {
      return Array.prototype.map.call(track.children, function (s) {
        return s.offsetLeft - track.offsetLeft
      })
    }

    var go = function (dir) {
      var offsets = slideOffsets()
      var x = track.scrollLeft
      var target =
        dir > 0
          ? offsets.find(function (o) { return o > x + 2 })
          : offsets.slice().reverse().find(function (o) { return o < x - 2 })
      if (target === undefined) target = dir > 0 ? track.scrollWidth : 0
      track.scrollTo({left: target, behavior: 'smooth'})
    }

    if (prev) prev.addEventListener('click', function () { go(-1) })
    if (next) next.addEventListener('click', function () { go(1) })

    track.addEventListener('mousedown', function (e) {
      down = true
      moved = false
      startX = e.pageX
      startLeft = track.scrollLeft
      track.classList.add('is-dragging')
    })
    window.addEventListener('mousemove', function (e) {
      if (!down) return
      var dx = e.pageX - startX
      if (Math.abs(dx) > 3) moved = true
      track.scrollLeft = startLeft - dx
    })
    window.addEventListener('mouseup', function () {
      if (!down) return
      down = false
      track.classList.remove('is-dragging')
      if (!moved) return
      // Snap to the nearest image after a drag
      var x = track.scrollLeft
      var nearest = slideOffsets().reduce(function (a, b) {
        return Math.abs(b - x) < Math.abs(a - x) ? b : a
      }, 0)
      track.scrollTo({left: nearest, behavior: 'smooth'})
    })
    track.addEventListener(
      'click',
      function (e) {
        if (moved) {
          e.preventDefault()
          e.stopPropagation()
          moved = false
        }
      },
      true,
    )

    track.addEventListener('scroll', updateArrows, {passive: true})
    window.addEventListener('resize', updateArrows)
    track.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('load', updateArrows)
    })
    updateArrows()
  })

  // FOOTER: current year ----------------------------------------------------
  var footer = document.querySelector('[data-footer]')
  if (footer) {
    footer.textContent = footer.textContent.replace(/©\s*\d{4}/, '© ' + new Date().getFullYear())
  }

  // READ MORE (home and shop) ---------------------------------------------------
  document.querySelectorAll('[data-read-more]').forEach(function (box) {
    var text = box.querySelector('.read-more-text')
    var button = box.querySelector('.read-more')
    // Show the button only when the text is longer than two lines
    if (text.scrollHeight <= text.clientHeight + 2) {
      text.classList.remove('is-collapsed')
      return
    }
    button.hidden = false
    button.addEventListener('click', function () {
      var collapsed = text.classList.toggle('is-collapsed')
      button.setAttribute('aria-expanded', String(!collapsed))
      button.textContent = collapsed ? button.dataset.labelMore : button.dataset.labelLess
    })
  })

  // MASONRY: items keep their order, each one goes in the shortest column ----
  var main = document.querySelector('.main')
  if (main) {
    var items = Array.prototype.slice.call(main.children)
    var mq = window.matchMedia('(max-width: 768px)')
    var columns = []

    var layout = function () {
      var count = mq.matches ? 1 : 2
      if (columns.length !== count) {
        columns.forEach(function (c) { c.remove() })
        columns = []
        for (var i = 0; i < count; i++) {
          var col = document.createElement('div')
          col.className = 'masonry-col'
          main.appendChild(col)
          columns.push(col)
        }
      }
      // Measure every item at column width before placing them
      var heights = columns.map(function () { return 0 })
      items.forEach(function (item) { columns[0].appendChild(item) })
      var sizes = items.map(function (item) { return item.getBoundingClientRect().height })
      items.forEach(function (item, n) {
        var i = heights.indexOf(Math.min.apply(null, heights))
        columns[i].appendChild(item)
        heights[i] += sizes[n]
      })
    }

    main.classList.add('is-masonry')
    layout()
    var timer
    var relayout = function () {
      clearTimeout(timer)
      timer = setTimeout(layout, 100)
    }
    window.addEventListener('resize', relayout)
    main.querySelectorAll('img').forEach(function (img) {
      if (!img.complete) img.addEventListener('load', relayout)
    })
  }
})()
