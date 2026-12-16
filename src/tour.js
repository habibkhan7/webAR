import { showQuiz } from "./quiz"

let currentStep = 0

let audios = []

export function initTour() {

    audios = [
        document.getElementById("audio1"),
        document.getElementById("audio2"),
        document.getElementById("audio3")
    ]

    const startButton = document.getElementById("startButton")

    startButton.addEventListener("click", () => {

        document.getElementById("startUI").style.display = "none"

        // iPhone only lets audio play later if it was started by a tap.
        // Start and pause each track now, inside this tap, so the later
        // narrations are allowed to play after the quizzes.
        audios.forEach(audio => {

            audio.play().catch(() => {})
            audio.pause()

        })

        playStep(0)

        startButton.disabled = true

    })

}

function playStep(index) {

    currentStep = index

    audios.forEach(audio => {

        audio.pause()

        audio.currentTime = 0

        audio.onended = null

    })

    const audio = audios[index]

    audio.play().catch(err => {

        // If the narration cannot start, go straight to its quiz so the tour does not get stuck.
        console.log(err)
        showQuiz(index, nextStep)

    })

    audio.onended = () => {

        showQuiz(index, nextStep)

    }

}

function nextStep() {

    currentStep++

    if (currentStep < audios.length) {

        playStep(currentStep)

    } else {

        finishTour()

    }

}

function finishTour(){

    const quiz = document.getElementById("quizUI")

    quiz.style.display = "flex"

    document.getElementById("quizCard").innerHTML = `

        <h2>🎉 ¡Visita terminada!</h2>

        <p>Gracias por su visita.</p>

        <button id="restartBtn">

            Reiniciar la visita

        </button>

    `

    document.getElementById("restartBtn").onclick = () => {

        location.reload()

    }

}