let score = 0
const box = document.getElementById('box')
const scoreSpan = document.getElementById('score')

box.addEventListener('click', () => {
  score++
  scoreSpan.textContent = score

  // 随机颜色
  const r = Math.random() * 255
  const g = Math.random() * 255
  const b = Math.random() * 255
  box.style.backgroundColor = `rgb(${r},${g},${b})`

  // 随机位置
  const x = Math.random() * (window.innerWidth - 150)
  const y = Math.random() * 400
  box.style.position = 'absolute'
  box.style.left = x + 'px'
  box.style.top = y + 'px'
})