(() => {
  const get = selector => document.querySelector(selector)
  const video = get('video')
  const play = get('#play')
  const slider = get('input')
  const status = get('[role=status]')
  const help = status.textContent
  const de = document.documentElement.lang === 'de'
  const fps = 24, last = 191
  let frame = 0
  const clamp = n => Math.max(0, Math.min(n, last))
  function draw(n) {
    frame = clamp(n)
    slider.value = frame
    get('#check span').textContent = String(frame).padStart(3,'0')
  }
  function reset() {
    status.className = ''
    status.textContent = help
  }
  function seek(n) {
    video.pause()
    draw(n)
    // Seek to the middle of a frame to avoid boundary rounding in the decoder.
    video.currentTime = (frame + 0.5) / fps
  }
  function step(n) {
    reset()
    seek(n)
  }
  function toggle() {
    if (!video.paused) {
      video.pause()
      return
    }
    reset()
    if (frame === last) video.currentTime = 0
    video.play().catch(() => {
      video.controls = true
      status.textContent = de ? 'Bitte nutze die Videosteuerung oder lade die MP4-Datei herunter.' : 'Use the native controls or download the MP4.'
    })
  }
  function update() {
    if (video.paused) return
    draw(Math.floor(video.currentTime * fps))
    requestAnimationFrame(update)
  }
  video.addEventListener('play', () => {
    play.textContent = play.dataset.pause
    update()
  })
  video.addEventListener('pause', () => {
    play.textContent = play.dataset.play
    if (!video.seeking) draw(Math.floor(video.currentTime * fps))
  })
  video.addEventListener('ended', () => draw(last))
  get('#back').onclick = () => step(frame - 1)
  get('#next').onclick = () => step(frame + 1)
  slider.oninput = () => step(+slider.value)
  play.onclick = toggle
  get('#check').onclick = () => {
    seek(frame)
    const ok = frame === 83
    status.className = ok ? 'ok' : ''
    status.textContent = ok
      ? (de ? 'Treffer! 2–8 statt 2–1. Prüfe jetzt die beiden Nachbarbilder.' : 'Found it! 2–8 instead of 2–1. Now check the two adjacent frames.')
      : (de ? 'Hier stimmt der Spielstand. Schau etwas ' + (frame < 83 ? 'später.' : 'früher.') :
        'The score is correct here. Look a little ' + (frame < 83 ? 'later.' : 'earlier.'))
  }
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target === slider || get('#deck').hidden) return
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault()
      step(frame + (e.key === 'ArrowRight' ? 1 : -1))
    } else if (e.code === 'Space' && !e.target.closest('button,a,summary')) {
      e.preventDefault()
      if (!e.repeat) toggle()
    }
  })
  function enable() {
    video.controls = false
    get('#deck').hidden = false
  }
  if (video.readyState >= 1) enable()
  else video.addEventListener('loadedmetadata', enable, {once:true})
  video.addEventListener('error', () => {
    get('#deck').hidden = true
    video.controls = true
  })
})()
