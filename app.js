const service_UUID = ''
const Chard_UUID = ''

let caracteriscaLed = null

const statusEl = document.getElementById('status')
const modal = document.getElementById('meuModal')
const modalTexto = document.getElementById('modalTexto')
const btnFecharModal = document.getElementById('btnFecharModal')

document.getElementById('btnConectar').addEventListener('click',conectarBLE)
document.getElementById('btnLigar').addEventListener('click',()=> enviarComando('1'))
document.getElementById('btnDesligar').addEventListener('click',()=> enviarComando('0'))

btnFecharModal.addEventListener('click',()=> modal.closest())

function exibirModal(mensagem){
    modalTexto.innerText = mensagem
    modal.showModal()
}

async function conectarBLE(){
    try{
        statusEl.innerText = 'Status: Procurando Dispositivo...'
        const device = await navigator.bluetooth.requestDevice({filters:[{name:'ESP32_PWA'}],optionalServices:[service_UUID]})
        statusEl.innerText = "Status: Conectando..."
        const server = await device.gatt.connect()
        const service = await server.getPrimaryService(service_UUID)
        caracteriscaLed = await service.getCharacteristic(Chard_UUID)
        statusEl.innerText = 'Status: Conectado!'
        exibirModal("Dispositivo conectado com sucesso!")
    }catch(error){
        console.log(error)
        statusEl.innerText = "Status: Desconectado"
        exibirModal("Erro de conexão: ",error.message)
    }
}

async function enviarComando(valor){
    if(!caracteriscaLed){
        exibirModal("Atenção: você precisa conectar ao ESP32 primeiro!")
        return
    }
    try {
        const encoder = new TextEncoder()
        await caracteriscaLed.writeValueWithResponse(encoder.encode(valor))
    } catch (error) {
        console.error("Erro ao enviar comando:",error)
        exibirModal("Falha ao enviar comando: ",error.message)
    }
}

if('serviceWorker' in navigator){
    navigator.serviceWorker.register('sw.js')
}