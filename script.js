// ===== 1. EFEITO DE DIGITAÇÃO NO SUBTÍTULO (PÁGINA INICIAL) =====
const typedElement = document.getElementById("typed-text");

if (typedElement) {
    const frases = [
        "Técnica de Enfermagem & Dev Front-end",
        "Iniciante em Programação no Programa Trilhas",
        "Unindo Saúde e Tecnologia na prática"
    ];

    let indiceFrase = 0;
    let indiceLetra = 0;
    let apagando = false;

    function efeitoDigitacao() {
        const fraseAtual = frases[indiceFrase];

        if (!apagando) {
            typedElement.textContent = fraseAtual.substring(0, indiceLetra + 1);
            indiceLetra++;

            if (indiceLetra === fraseAtual.length) {
                apagando = true;
                setTimeout(efeitoDigitacao, 2000);
                return;
            }
        } else {
            typedElement.textContent = fraseAtual.substring(0, indiceLetra - 1);
            indiceLetra--;

            if (indiceLetra === 0) {
                apagando = false;
                indiceFrase = (indiceFrase + 1) % frases.length;
            }
        }

        setTimeout(efeitoDigitacao, apagando ? 40 : 70);
    }

    efeitoDigitacao();
}

// ===== 2. ANIMAÇÃO SUAVE DE ENTRADA DOS ELEMENTOS =====
const elementosReveal = document.querySelectorAll(".reveal");

elementosReveal.forEach((el, index) => {
    setTimeout(() => {
        el.classList.add("show");
    }, 100 * index);
});

// ===== 3. ATUALIZA O ANO AUTOMATICAMENTE NO RODAPÉ =====
const anoEl = document.getElementById("ano-atual");
if (anoEl) {
    anoEl.textContent = new Date().getFullYear();
}