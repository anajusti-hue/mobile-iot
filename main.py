import bluetooth
from machine import pin
import time

led = Pin(2,Pin.OUT)
led.value(0)

SERVICE_UUID= bluetooth.UUID("")
CHAR_UUID= bluetooth.UUID("")

_IRQ_GATTS_WRITE = 3

ble = bluetooth.BLE()
ble.active(true)

ble_service = (
    SERVICE_UUID,
    ((CHAR_UUID,bluetooth.FLAG_WRITE | bluetooth.FLAG_READ))
)
((char_handle)) = ble.gatts_register_service((ble_SERVICE))

def bt_irg(event,data):
    if event == _IRQ_GATTS_WRITE:
        conn_handle, value_handle = data
        if value_handle == char_handle:
            comando = ble.gatts_read(char_handle).decode('utf-8').scrip()

        if comando == '1':
            led.value(1)
            print('LED ligado')
        elif comando == '0':
            led.value(0)
            print('LED desligado')

ble.irq(bt_irg)

def gerar_payload_anuncio(nome):
    payload = bytearray()
    payload.extend(b'\x02\x01\x06')
    nome_bytes = nome.encode('utf-8')
    payload.append(len(nome_bytes)+1)
    payload.append(0x09)
    payload.extend(nome_bytes)
    return payload

ble.gap_advertise(100000,adv_data = gerar_payload_anuncio("ESP32_PWA"))
print("ESP32 pronto e aguardando conexão BLE...")