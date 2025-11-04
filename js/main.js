
$(document).ready(function () {
        $('#carousel-imagens').slick({
            autoplay: true,
        });

$('#telefone').mask('(00) 00000-0000')

$('#cpf').mask('000.000.000-00')

$('#cep').mask('00000-000')

$('form').validate({
    rules: {
        nome: {
            required: true
        },
        email: {
            required: true,
            email: true
        },
        telefone: {
            required: true
        },
        endereco: {
            required: true
        },
        cep: {
            required: true
        },
        cpf: {
            required: true
        },
    },

    messages: {
        nome: 'Por favor, insira o seu nome.',
        email: 'Por favor, preencha com seu e-mail.',
        telefone: 'Por favor, informe o seu telefone.',
        endereço: 'Essa informação é importante para a entrega.',
        cep: 'Para continuar, por favor, insira o seu CEP.',
        cpf: 'Essa informação é obrigatória.',
    },

    submitHandler: function (form) {
        alert("Sua requisição foi enviada para análise, parabéns pela aquisição!");
    },
    invalidHandler: function(evento, validador) {
        let camposIncorretos = validador.numberOfInvalids();
            if (camposIncorretos) {
                alert(`Existem ${camposIncorretos} campos incorretos.`)
        }
    }
})
})