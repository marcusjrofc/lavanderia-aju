// Número oficial do WhatsApp da Lavanderia Aju (somente dígitos com DDI 55)
const WHATS = '557932315470';

/**
 * Obtém o dia da semana e os minutos atuais no fuso de Aracaju (America/Maceio).
 * Assim funciona corretamente mesmo se o visitante estiver em outro fuso horário.
 */
function agoraAracaju() {
    const partes = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Maceio',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
    }).formatToParts(new Date());

    const pegar = tipo => partes.find(item => item.type === tipo).value;
    const mapaDias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

    const hora = parseInt(pegar('hour'), 10) % 24;
    const minuto = parseInt(pegar('minute'), 10);

    return {
        dia: mapaDias[pegar('weekday')],
        minutos: hora * 60 + minuto
    };
}

/**
 * Atualiza a pílula "Aberto agora / Fechado" e destaca o dia atual na tabela.
 */
function atualizarStatus() {
    const { dia, minutos } = agoraAracaju();
    let aberto = false;

    // Segunda (1) a sexta (5): 8h-12h (480-720) e 14h-18h (840-1080)
    if (dia >= 1 && dia <= 5) {
        aberto = (minutos >= 480 && minutos < 720) || (minutos >= 840 && minutos < 1080);
    }

    // Sábado (6): 8h-12h (480-720)
    if (dia === 6) {
        aberto = minutos >= 480 && minutos < 720;
    }

    const dot = document.getElementById('statusDot');
    const texto = document.getElementById('statusText');

    dot.classList.toggle('on', aberto);
    texto.textContent = aberto ? 'Aberto agora' : 'Fechado no momento';

    document.querySelectorAll('.tabela-horarios tr').forEach(linha => {
        const diasLinha = linha.dataset.days.split(',');
        linha.classList.toggle('today', diasLinha.includes(String(dia)));
    });
}

// Atualiza o ano no rodapé e executa a verificação inicial
document.getElementById('ano').textContent = new Date().getFullYear();
atualizarStatus();
setInterval(atualizarStatus, 60000);

// =========================================================
// FORMULÁRIO DE AGENDAMENTO (BLOQUEIO DE DOMINGO E SÁBADO)
// =========================================================
const campoData = document.getElementById('data');
const campoTurno = document.getElementById('turno');
const opcaoTarde = document.getElementById('optTarde');
const aviso = document.getElementById('aviso');
const formAgenda = document.getElementById('formAgenda');

// Define a data mínima como "hoje" para evitar datas passadas
const hoje = new Date();
const anoHoje = hoje.getFullYear();
const mesHoje = String(hoje.getMonth() + 1).padStart(2, '0');
const diaHoje = String(hoje.getDate()).padStart(2, '0');
campoData.min = `${anoHoje}-${mesHoje}-${diaHoje}`;

function mostrarAviso(mensagem) {
    aviso.textContent = mensagem;
    aviso.classList.remove('d-none');
}

function esconderAviso() {
    aviso.classList.add('d-none');
    aviso.textContent = '';
}

campoData.addEventListener('change', () => {
    esconderAviso();
    opcaoTarde.disabled = false;

    if (!campoData.value) return;

    // Adiciona T12:00:00 para evitar bug de fuso ao converter a string em Date
    const diaSemana = new Date(campoData.value + 'T12:00:00').getDay();

    if (diaSemana === 0) {
        mostrarAviso('Aos domingos estamos fechados. Escolha outro dia, de segunda a sábado.');
        campoData.value = '';
    } else if (diaSemana === 6) {
        opcaoTarde.disabled = true;
        if (campoTurno.value.startsWith('tarde')) {
            campoTurno.value = '';
        }
        mostrarAviso('Aos sábados atendemos apenas pela manhã (8h às 12h).');
    }
});

formAgenda.addEventListener('submit', evento => {
    evento.preventDefault();
    esconderAviso();

    const nome = document.getElementById('nome').value.trim();
    const servico = document.getElementById('servico').value;
    const pecas = document.getElementById('pecas').value.trim();
    const data = campoData.value;
    const turno = campoTurno.value;
    const obs = document.getElementById('obs').value.trim();

    if (!nome || !servico || !data || !turno) {
        mostrarAviso('Preencha nome, serviço, data e turno para continuar.');
        return;
    }

    if (pecas !== '' && Number(pecas) < 1) {
        mostrarAviso('A quantidade de peças deve ser pelo menos 1.');
        return;
    }

    if (data < campoData.min) {
        mostrarAviso('Escolha uma data igual ou posterior a hoje.');
        return;
    }

    const [ano, mes, dia] = data.split('-');

    let mensagem = 'Olá Lavanderia Aju! Gostaria de agendar:\n\n';
    mensagem += `*Nome:* ${nome}\n`;
    mensagem += `*Serviço:* ${servico}\n`;
    if (pecas) {
        mensagem += `*Peças:* ${pecas}\n`;
    }
    mensagem += `*Data:* ${dia}/${mes}/${ano}\n`;
    mensagem += `*Turno:* ${turno}\n`;
    if (obs) {
        mensagem += `*Observações:* ${obs}\n`;
    }
    mensagem += '\nPoderiam confirmar o horário e orçamento?';

    const urlWhats = `https://wa.me/${WHATS}?text=${encodeURIComponent(mensagem)}`;
    window.open(urlWhats, '_blank', 'noopener');
});
