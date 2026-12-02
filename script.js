let grupos = [0, 0, 0, 0];

let sorteioAtivo = true;

document.getElementById("sortear").onclick = function() {

    if (sorteioAtivo == false) {
        return;
    }

    let numero = Math.floor(Math.random() * 4);


    grupos[numero]++;


    for (let i = 0; i < 4; i++) {
        document.getElementById("g" + (i + 1)).innerText = grupos[i];
    }

    if (grupos[numero] == 10) {

        sorteioAtivo = false;

        document.getElementById("resultado").innerText =
            "Grupo " + (numero + 1) + " venceu!";

        document.getElementById("sortear").disabled = true;
    }
};