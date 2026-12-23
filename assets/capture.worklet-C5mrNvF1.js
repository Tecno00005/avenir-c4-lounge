/**
 * Leva o som do microfone para o worker que escuta, em blocos de 20 ms, sem passar pela linha da interface.
 * Roda dentro do AudioWorklet: JavaScript puro, sem importar nada.
 */
class Capture extends AudioWorkletProcessor {
  constructor() {
    super()
    this.size = Math.round(sampleRate / 50)
    this.block = new Float32Array(this.size)
    this.filled = 0
    this.to = null
    this.port.onmessage = ({ data }) => {
      this.to = data
    }
  }

  process([input]) {
    const samples = input[0]
    if (!samples || !this.to) return true
    for (let i = 0; i < samples.length; i++) {
      this.block[this.filled++] = samples[i]
      if (this.filled < this.size) continue
      this.to.postMessage(this.block, [this.block.buffer])
      this.block = new Float32Array(this.size)
      this.filled = 0
    }
    return true
  }
}

registerProcessor('carmotion-capture', Capture)
