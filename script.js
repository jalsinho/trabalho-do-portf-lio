// ========================================
// NAVEGAÇÃO DO MENU
// ========================================

function irPara(id) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// ========================================
// FLASHCARDS
// ========================================

function virar(card) {
    card.classList.toggle("active");
}


// ========================================
// CORRIGIR QUIZ
// ========================================

function corrigirQuiz() {

    // Respostas corretas
    const respostas = {
        q1: "b",
        q2: "b",
        q3: "a",
        q4: "c",
        q5: "a"
    };

    let pontos = 0;
    let respondidas = 0;

    // Verifica cada pergunta
    for (let pergunta in respostas) {

        const resposta =
            document.querySelector(
                'input[name="' + pergunta + '"]:checked'
            );

        // Se a questão foi respondida
        if (resposta) {

            respondidas++;

            // Se acertou
            if (resposta.value === respostas[pergunta]) {
                pontos++;
            }
        }
    }


    // Elemento onde aparecerá o resultado
    const resultado = document.getElementById("resultado");


    // Se nenhuma questão foi respondida
    if (respondidas === 0) {

        resultado.innerHTML =
            "⚠️ Responda pelo menos uma questão antes de ver o resultado.";

        resultado.style.background = "#fff3cd";
        resultado.style.color = "#856404";

        return;
    }


    // Mensagem de acordo com a pontuação
    let mensagem = "";

    if (pontos === 5) {

        mensagem =
            "🏆 Excelente! Você acertou tudo!";

    } else if (pontos >= 3) {

        mensagem =
            "👏 Muito bem! Você está indo bem, mas ainda pode revisar alguns pontos.";

    } else {

        mensagem =
            "📚 Continue estudando! Dê uma olhada no resumo e tente novamente.";

    }


    // Mostra o resultado
    resultado.innerHTML =
        "Você acertou <strong>" +
        pontos +
        "/5</strong> questões.<br><br>" +
        mensagem;


    // Muda a cor do resultado
    if (pontos === 5) {

        resultado.style.background = "#d4edda";
        resultado.style.color = "#155724";

    } else if (pontos >= 3) {

        resultado.style.background = "#fff3cd";
        resultado.style.color = "#856404";

    } else {

        resultado.style.background = "#f8d7da";
        resultado.style.color = "#721c24";
    }

}
