function calcular() {
    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);
    let c = Number(document.getElementById("c").value);

    let resultado = document.getElementById("resultado");

    if (a === 0) {
        resultado.innerHTML = "❌ O valor de <b>a</b> não pode ser zero!";
        resultado.classList.remove("oculto");
        resultado.style.animation = "aparecerResultado 0.6s ease";
        return;
    }

    let delta = b * b - 4 * a * c;
    let conteudo = "";

    if (delta > 0) {
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);

        conteudo = `
            ✨ Δ = ${delta}<br>
            🌸 Duas raízes reais:<br>
            💗 x₁ = ${x1.toFixed(2)}<br>
            💗 x₂ = ${x2.toFixed(2)}
        `;
    } 
    else if (delta === 0) {
        let x = -b / (2 * a);

        conteudo = `
            ✨ Δ = 0<br>
            🌸 Raiz única:<br>
            💗 x = ${x.toFixed(2)}
        `;
    } 
    else {
        let real = (-b / (2 * a)).toFixed(2);
        let imag = (Math.sqrt(-delta) / (2 * a)).toFixed(2);

        conteudo = `
            ✨ Δ = ${delta} (negativo)<br>
            🌸 Raízes complexas:<br>
            💗 x₁ = ${real} + ${imag}i<br>
            💗 x₂ = ${real} - ${imag}i
        `;
    }

    resultado.innerHTML = conteudo;
    resultado.classList.remove("oculto");

    // Reinicia animação
    resultado.style.animation = "none";
    void resultado.offsetWidth;
    resultado.style.animation = "aparecerResultado 0.6s ease";
}
