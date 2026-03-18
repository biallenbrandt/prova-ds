class ComponenteMonitor {
    constructor(idElemento) {
        this.elemento = document.getElementById(idElemento);
    }
}


class CardHardware extends ComponenteMonitor {
    atualizar(valor, tipo) {
        const span = this.elemento.querySelector('span');
        span.innerText = valor;

        if ((tipo === 'temp' && valor > 75) || (tipo === 'cpu' && valor > 90)) {
            this.elemento.className = "card alerta-critico";
        } else {
            this.elemento.className = "card";
        }
    }
}

const cpuCard = new CardHardware('card-cpu');
const ramCard = new CardHardware('card-ram');
const tempCard = new CardHardware('card-temp');

async function buscarDados() {
    try {
        const response = await fetch('/api/status');
        const dados = await response.json();
        
        cpuCard.atualizar(dados.cpu, 'cpu');
        ramCard.atualizar(dados.ram, 'ram');
        tempCard.atualizar(dados.temp, 'temp');
    } catch (erro) {
        console.error("Erro ao buscar dados:", erro);
    }
}

setInterval(buscarDados, 2000);