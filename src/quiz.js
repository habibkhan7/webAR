import { questions } from "./questions"

export function showQuiz(step, nextStep) {

    const quiz = document.getElementById("quizUI")
    const questionText = document.getElementById("questionText")
    const buttons = document.querySelectorAll(".answerBtn")

    quiz.style.display = "flex"

    questionText.innerText = questions[step].question

    let answered = false

    buttons.forEach((button, index) => {

        button.disabled = false

        if (index < questions[step].answers.length) {

            button.style.display = "block"
            button.innerText = questions[step].answers[index]

        } else {

            button.style.display = "none"

        }

        button.onclick = () => {

            if (answered) return
            answered = true

            const correct = index === questions[step].correct

            // Show feedback on the quiz card instead of alert(),
            // because alert() freezes the AR camera on iPhone.
            questionText.innerText = correct ? "✅ ¡Respuesta correcta!" : "❌ ¡Respuesta incorrecta!"

            buttons.forEach(b => b.disabled = true)

            setTimeout(() => {

                quiz.style.display = "none"

                nextStep()

            }, 1500)

        }

    })

}
