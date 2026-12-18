/** The 3D chunk, shared by React.lazy and the opening (which reports its real download). */
let promise: Promise<typeof import('../scene/CardScene')> | null = null

export function loadCardScene() {
  promise ??= import('../scene/CardScene')
  return promise
}
