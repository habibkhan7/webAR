// Component that places 3d model where the ground is clicked

let avatarPlaced = false
//let avatarEntity = null
let isDragging = false

export const tapPlaceComponent = {
  
  init() {
    const ground = document.getElementById('ground')
    this.prompt = document.getElementById('promptText')
    
    ground.addEventListener('click', (event) => {
      
      if (avatarPlaced) return

      
      // Dismiss the prompt text.
      this.prompt.style.display = 'none'
      
      // Create new entity for the new object
      const newElement = document.createElement('a-entity')

      // The raycaster gives a location of the touch in the scene
      const touchPoint = event.detail.intersection.point
      newElement.setAttribute('position', touchPoint)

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

ground.classList.remove("cantap")

window.avatar = newElement

window.dispatchEvent(new Event("avatarPlaced"))

      newElement.addEventListener('model-loaded', () => {
        // Once the model is loaded, we are ready to show it popping in using an animation
        newElement.setAttribute('visible', 'true')

        newElement.setAttribute(
    "animation-mixer",
    "clip: *; loop: repeat"
)

        const camera = document.getElementById("camera")

const avatarPos = newElement.object3D.position
const camPos = camera.object3D.position

const dx = camPos.x - avatarPos.x
const dz = camPos.z - avatarPos.z

const angle = Math.atan2(dx, dz) * 180 / Math.PI

newElement.setAttribute(
    "rotation",
    `0 ${angle} 0`
)


        newElement.setAttribute('animation', {
          property: 'scale',
          to: `${avatarScale} ${avatarScale} ${avatarScale}`,
          easing: 'easeOutElastic',
          dur: 800,
        })

        document.getElementById("startUI").style.display="block"
        // Mobile drag support
newElement.classList.add("cantap")

newElement.addEventListener("touchstart", () => {
    isDragging = true
})

window.addEventListener("touchend", () => {
    isDragging = false
})

ground.addEventListener("click", (event) => {

    if (!isDragging) return

    const point = event.detail.intersection.point

    newElement.setAttribute(
        "position",
        `${point.x} ${point.y} ${point.z}`
    )

})


      })
    })
  },
}
