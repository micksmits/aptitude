import { liquids } from "@/components/liquid/liquids"
import { fragmentShader, vertexShader } from "@/components/liquid/shader"
import {
  MAX_DRIPS,
  MAX_DROPS,
  type Simulation,
} from "@/components/liquid/simulation"

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

/**
 * Draws every card with one WebGL context, then copies the picture to the
 * card. So the shader compiles once, and opening a page stays fast.
 */
function createRenderer() {
  const canvas = document.createElement("canvas")
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    depth: false,
  })
  if (!gl) return null

  const program = gl.createProgram()
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexShader))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentShader))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    for (const shader of gl.getAttachedShaders(program) ?? []) {
      console.error(gl.getShaderInfoLog(shader))
    }
    return null
  }
  gl.useProgram(program)

  const locations = new Map<string, WebGLUniformLocation | null>()
  const at = (name: string) => {
    if (!locations.has(name)) {
      locations.set(name, gl.getUniformLocation(program, name))
    }
    return locations.get(name)!
  }
  const drops = new Float32Array(MAX_DROPS * 3)
  const drips = new Float32Array(MAX_DRIPS * 4)

  function draw(
    target: HTMLCanvasElement,
    simulation: Simulation,
    /** Leaves out the glass and the background. */
    overPage = false
  ) {
    if (!gl || gl.isContextLost()) return false
    const { width, height } = target
    // Only grows, because changing the size is slow.
    if (canvas.width < width) canvas.width = width
    if (canvas.height < height) canvas.height = height
    gl.viewport(0, 0, width, height)
    gl.enable(gl.SCISSOR_TEST)
    gl.scissor(0, 0, width, height)

    simulation.drops.forEach(({ x, y, radius }, index) => {
      drops.set([x, y, radius], index * 3)
    })
    simulation.drips.forEach(({ x, head, radius, width }, index) => {
      drips.set([x, head, radius, width], index * 4)
    })
    gl.uniform4fv(at("uDrips"), drips)
    gl.uniform1i(at("uDripCount"), simulation.drips.length)
    gl.uniform2f(at("uSize"), simulation.width, simulation.height)
    gl.uniform1f(at("uScale"), width / simulation.width)
    gl.uniform1f(at("uTime"), simulation.time)
    gl.uniform1f(at("uLevel"), simulation.level)
    gl.uniform1fv(at("uHeights"), simulation.heights)
    gl.uniform3fv(at("uDrops"), drops)
    gl.uniform1i(at("uDropCount"), simulation.drops.length)
    gl.uniform1i(at("uStyle"), liquids[simulation.liquid].style)
    gl.uniform1i(at("uOverPage"), overPage ? 1 : 0)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    // WebGL puts the origin at the bottom left.
    const from = canvas.height - height
    const context = target.getContext("2d", { alpha: overPage })
    if (overPage) context?.clearRect(0, 0, width, height)
    context?.drawImage(canvas, 0, from, width, height, 0, 0, width, height)
    return true
  }

  return { draw, isLost: () => gl.isContextLost() }
}

let renderer: ReturnType<typeof createRenderer> | undefined

export function getRenderer() {
  if (renderer === undefined || renderer?.isLost()) renderer = createRenderer()
  return renderer
}
