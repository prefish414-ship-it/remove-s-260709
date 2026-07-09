//await delay (2000)
export function delay(ms: number) {
  return new Promise(resolve => {
    setTimeout(resolve, ms)
  })
}

export function loadImage(src: string) {
  return new Promise(resolve => {
    const imgEl = document.createElement('img')

    imgEl.addEventListener('load', () => {
      resolve(imgEl)
    })
    imgEl.src = src // 할당하는 순간부터 로딩이 시작됨.
  })
}
