import requests

print("-" * 50)
# cotação do Peso Argentino
link_peso = "https://economia.awesomeapi.com.br/all/ARS-BRL"
requisicao_peso = requests.get(link_peso)
dicRequisicao_peso = requisicao_peso.json()
print(dicRequisicao_peso)

pesoBuscador = dicRequisicao_peso['ARS']['bid']

# Finalmente, só imprimir !
print(f"Cotação do peso argentino para o real: {pesoBuscador}")
print("-" * 50)

# cotação do Ethereum
link_ethereum = "https://economia.awesomeapi.com.br/all/ETH-BRL"
requisicao_ethereum = requests.get(link_ethereum)
dicRequisicao_ethereum = requisicao_ethereum.json()
print(dicRequisicao_ethereum)

etheriumBuscador = dicRequisicao_ethereum['ETH']['bid']

# Finalmente, só imprimir !
print(f"Cotação do Ethereum para o real: {etheriumBuscador}")
print("-" * 50)

# cotação do Dólar
link_dolar = "https://economia.awesomeapi.com.br/all/USD-BRL"
requisicao_dolar = requests.get(link_dolar)
dicRequisicao_dolar = requisicao_dolar.json()
print(dicRequisicao_dolar)

dolarBuscador = dicRequisicao_dolar['USD']['bid']

# Finalmente, só imprimir !
print(f"Cotação do dólar para o real: {dolarBuscador}")
print("-" * 50)