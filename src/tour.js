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

        console.log(err)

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

        <h2>🎉 Visite terminée !</h2>

        <p>Merci de votre visite.</p>

        <button id="restartBtn">

            Recommencer la visite

        </button>

    `

    document.getElementById("restartBtn").onclick = () => {

        location.reload()

    }

}