import { questions } from "./questions"

export function showQuiz(step, nextStep) {

    const quiz = document.getElementById("quizUI")

    quiz.style.display = "flex"

    document.getElementById("questionText").innerText =
        questions[step].question

    const buttons = document.querySelectorAll(".answerBtn")

    buttons.forEach((button, index) => {

        if (index < questions[step].answers.length) {

            button.style.display = "block"
            button.innerText = questions[step].answers[index]

        } else {

            button.style.display = "none"

        }

        button.onclick = () => {

            quiz.style.display = "none"

            const correct =
                index === questions[step].correct

            alert(correct ? "✅ Bonne réponse !" : "❌ Mauvaise réponse !")

            setTimeout(() => {

                nextStep()

            }, 500)

        }

    })

}