let secret = Math.floor(Math.random() * 100) + 1;

const soundFrio = document.getElementById("soundFrio");
const soundQuente = document.getElementById("soundQuente");
const soundAcerto = document.getElementById("soundAcerto");

const alImg = document.getElementById("al-img");

function verifyNumber() {
  const guess = Number(document.getElementById("guess").value);
  const result = document.getElementById("result");

  if (!guess) {
    result.innerHTML = "Digite um número! 😵";
    result.style.color = "#444";
    alImg.src = "aleatorio_confuso.png";
    return;
  }

  // -------------------- FRIO --------------------
  if (guess < secret) {
    result.innerHTML = "❄️ Está frio! Aleatório ri de você...";
    result.style.color = "#395b9a";

    soundFrio.currentTime = 0;
    soundFrio.play();

    alImg.src = "aleatorio_rindo.png";
  }

  // -------------------- QUENTE --------------------
  else if (guess > secret) {
    result.innerHTML = "🔥 Quente demais! Você passou!";
    result.style.color = "#c0392b";

    soundQuente.currentTime = 0;
    soundQuente.play();

    alImg.src = "aleatorio_assustado.png";
  }

  // -------------------- ACERTOU --------------------
  else {
    result.innerHTML = `
      <span class="confetti">🎉🎉 ACERTOU!!! 🎉🎉</span><br>
      Aleatório explode em confetes!
    `;
    result.style.color = "#2ecc71";

    soundAcerto.currentTime = 0;
    soundAcerto.play();

    alImg.src = "aleatorio_feliz.png";

    setTimeout(() => {
      secret = Math.floor(Math.random() * 100) + 1;
      result.innerHTML += "<br><br>Novo desafio desbloqueado! 🔓";
    }, 1500);
  }
}
