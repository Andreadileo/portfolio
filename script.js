document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const form = e.target;
  const status = document.getElementById("form-status");

  status.textContent = "Invio in corso... ⏳";

  const data = {
    nome: form.nome.value,
    email: form.email.value,
    messaggio: form.messaggio.value
  };

  try {
    const response = await fetch(
      "https://build.twin.so/triggers/ede90b3c-5129-4664-babf-bfe4e47d2959/webhook",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      }
    );

    if (response.ok) {
      status.textContent = "Messaggio inviato correttamente ✅";
      form.reset();
    } else {
      status.textContent = "Errore nell'invio ❌";
    }
  } catch (error) {
    status.textContent = "Errore di connessione ❌";
    console.error(error);
  }
});