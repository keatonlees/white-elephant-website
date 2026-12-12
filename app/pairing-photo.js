async function paintArtwork(ctx, element, x, y, size) {
  if (element instanceof SVGSVGElement) {
    const svg = element.cloneNode(true)
    svg.setAttribute('width', size)
    svg.setAttribute('height', size)
    const image = new Image()
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg))
    await image.decode()
    ctx.drawImage(image, x, y, size, size)
    return
  }
  // Older saved games represent the portrait as an emoji.
  ctx.fillStyle = element.style.background
  ctx.beginPath()
  ctx.roundRect(x, y, size, size, size / 4)
  ctx.fill()
  ctx.font = (size * .65) + 'px sans-serif'
  ctx.fillText(element.textContent, x + size / 2, y + size * .74)
}

export async function downloadPairingPhoto(list, game) {
  const columns = Math.min(4, Math.ceil(Math.sqrt(game.order.length)))
  const rows = Math.ceil(game.order.length / columns)
  const cellWidth = 280, cellHeight = 238
  const width = columns * cellWidth + 64, height = rows * cellHeight + 154
  const canvas = document.createElement('canvas')
  const scale = Math.min(2, 8192 / Math.max(width, height))
  canvas.width = Math.ceil(width * scale)
  canvas.height = Math.ceil(height * scale)
  const ctx = canvas.getContext('2d')
  ctx.scale(scale, scale)
  ctx.textAlign = 'center'
  ctx.fillStyle = '#f4f0e5'
  ctx.fillRect(0, 0, width, height)
  ctx.fillStyle = '#1e453b'
  ctx.fillRect(0, 0, width, 112)
  ctx.fillStyle = '#e3bc78'
  ctx.font = 'bold 15px monospace'
  ctx.fillText('WHITE ELEPHANT CLUB', width / 2, 35)
  ctx.fillStyle = '#fff6de'
  ctx.font = '42px Georgia'
  ctx.fillText('Final pairings', width / 2, 83)

  for (const [i, seat] of Array.from(list.children).entries()) {
    const recipient = game.order[i]
    const giver = game.players.find(p => game.gifts[p.id].holder === recipient)
    const row = Math.floor(i / columns)
    const rowSize = Math.min(columns, game.order.length - row * columns)
    const x = width / 2 + (i % columns - (rowSize - 1) / 2) * cellWidth
    const y = 140 + row * cellHeight
    await paintArtwork(ctx, seat.querySelector('.portrait'), x - 63, y, 126)
    await paintArtwork(ctx, seat.querySelector('.parcel'), x + 14, y + 63, 80)
    const steals = game.gifts[giver.id].steals
    for (let lock = 0; lock < game.limit; lock++) {
      const left = x + (lock - (game.limit - 1) / 2) * 15 - 5
      ctx.strokeStyle = lock < steals ? '#96384a' : '#899586'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(left + 5, y + 149, 3.5, Math.PI, Math.PI * 2)
      ctx.stroke()
      ctx.strokeRect(left, y + 149, 10, 7)
      if (lock < steals) {
        ctx.fillStyle = ctx.strokeStyle
        ctx.fillRect(left, y + 149, 10, 7)
      }
    }
    ctx.fillStyle = '#223e36'
    ctx.font = 'bold 25px Georgia'
    ctx.fillText(game.players.find(p => p.id === recipient).name, x, y + 188, cellWidth - 18)
    ctx.font = '18px sans-serif'
    ctx.fillText('Gift from ' + giver.name, x, y + 215, cellWidth - 18)
  }
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('PNG creation failed')
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'white-elephant-final-pairings.png'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}
