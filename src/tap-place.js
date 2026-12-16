// Component that places 3d model where the ground is clicked

let avatarPlaced = false
let avatarEntity = null

export const tapPlaceComponent = {

  init() {
    const ground = document.getElementById('ground')
    this.prompt = document.getElementById('promptText')

    ground.addEventListener('click', (event) => {

      const point = event.detail.intersection.point

      // After the guide is placed, tapping the floor moves it.
      if (avatarPlaced) {
        avatarEntity.setAttribute('position', `${point.x} ${point.y} ${point.z}`)
        return
      }

      // Dismiss the prompt text.
      this.prompt.style.display = 'none'

      // Create new entity for the new object
      const newElement = document.createElement('a-entity')

      newElement.setAttribute('position', point)
      newElement.setAttribute('rotation', '0 0 0')

      // adjust scale of avatar to be more visible in the scene
      const avatarScale = 3.5

      newElement.setAttribute('visible', 'false')
      newElement.setAttribute('scale', '0.0001 0.0001 0.0001')

      newElement.setAttribute('shadow', {
        receive: false,
      })

      newElement.setAttribute('gltf-model', '#RedCapManModel')
      newElement.setAttribute('id', 'tourGuide')
      this.el.sceneEl.appendChild(newElement)

      avatarPlaced = true
      avatarEntity = newElement

      window.avatar = newElement

      window.dispatchEvent(new Event("avatarPlaced"))

      newElement.addEventListener('model-loaded', () => {
        // Once the model is loaded, we are ready to show it popping in using an animation
        newElement.setAttribute('visible', 'true')

        newElement.setAttribute("animation-mixer", "clip: *; loop: repeat")

        const camera = document.getElementById("camera")

        const avatarPos = newElement.object3D.position
        const camPos = camera.object3D.position

        const dx = camPos.x - avatarPos.x
        const dz = camPos.z - avatarPos.z

        const angle = Math.atan2(dx, dz) * 180 / Math.PI

        newElement.setAttribute("rotation", `0 ${angle} 0`)

        newElement.setAttribute('animation', {
          property: 'scale',
          to: `${avatarScale} ${avatarScale} ${avatarScale}`,
          easing: 'easeOutElastic',
          dur: 800,
        })

        document.getElementById("startUI").style.display = "block"
      })
    })
  },
}
