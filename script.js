// função para cadastrar o usuário
function cadastrar() {
    // obtendo os valores dos campos do formulário/declarando as variáveis
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    // verificando se os campos obrigatórios estão preenchidos
    if (email === "" || senha === "") {
        alert("Por favor, preencha todos os campos.");//alerta de preenchimento dos campos obrigatórios
        document.getElementById("email").focus();//foco no campo de email
        return;

    }
    // mensagem de sucesso
    document.getElementById("mensagem").innerText = "Cadastro realizado com sucesso!";
    document.getElementById("mensagem").style.color = "green";

    // desabilitar o botão de cadastro
    document.getElementById("cadastrar").innerText = "Cadastrado";
    document.getElementById("cadastrar").disabled = true;

    // limpar os campos do formulário
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("senha").value = "";
    document.getElementById("telefone").value = "";

}
// função para somar dois números
function somar() {
    // obtendo os valores dos campos de entrada e convertendo para números
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    //soma os números
    let resultado

    resultado = num1 + num2;


    // exibindo o resultado na tela
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
}
// Exercício 3
function calcularArea() {

    let base = document.getElementById("baseRet").value;
    let altura = document.getElementById("alturaRet").value;

    if (base == "" || altura == "") {
        alert("Preencha todos os campos.");
        return;
    }

    let area = base * altura;

    let msg = document.getElementById("msgArea");
    msg.innerText = "Área = " + area;
    msg.style.color = "green";

    document.getElementById("btnArea").disabled = true;
}


// Exercício 4
function totalCompra() {

    let produto = document.getElementById("produto").value;
    let quantidade = document.getElementById("quantidade").value;
    let preco = document.getElementById("preco").value;

    if (quantidade == "" || preco == "") {
        alert("Preencha os campos obrigatórios.");
        return;
    }

    let total = quantidade * preco;

    document.getElementById("msgCompra").innerHTML =
        "Produto: " + produto + "<br><br>Total: R$ " + total;

    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
}


// Exercício 5
function inscrever() {

    let nome = document.getElementById("nomePart").value;
    let cidade = document.getElementById("cidade").value;
    let email = document.getElementById("emailPart").value;

    let msg = document.getElementById("msgPart");

    if (email == "") {

        msg.innerText = "Preencha os campos obrigatórios.";
        msg.style.color = "red";

        document.getElementById("emailPart").focus();

        return;
    }

    msg.innerHTML =
        "Inscrição realizada com sucesso!<br><br>" +
        "Participante: " + nome + "<br>" +
        "Cidade: " + cidade;

    msg.style.color = "green";

    document.getElementById("btnInscrever").innerText = "Inscrito";
    document.getElementById("btnInscrever").disabled = true;

    document.getElementById("nomePart").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("emailPart").value = "";
}
