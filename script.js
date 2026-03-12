function calcular(operacao) {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const campoResultado = document.getElementById('resultado');

    if (isNaN(n1) || isNaN(n2)) {
        campoResultado.innerText = "Resultado: Digite os números!";
        return;
    }

    let resultado;

    if (operacao === '+') {
        resultado = n1 + n2;
    } else if (operacao === '-') {
        resultado = n1 - n2;
    } else if (operacao === '*') {
        resultado = n1 * n2;
    } else if (operacao === '/') {
        if (n2 !== 0) {
            resultado = n1 / n2;
        } else {
            resultado = "Não é possível dividir por zero";
        }
    }

    campoResultado.innerText = "Resultado: " + resultado;
}