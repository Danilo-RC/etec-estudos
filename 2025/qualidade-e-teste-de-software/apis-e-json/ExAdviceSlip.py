import requests

# url da api
url = "https://api.adviceslip.com/advice"

# aqui faz a requisição
response = requests.get(url)

# conversão para JSON
dados = response.json()

# extraindo os dados
id_conselho = dados['slip']['id']
advice = dados['slip']['advice']

# exibindo os dados
print("-"* 50)
print(f"ID do conselho: {id_conselho}")
print("-"* 50)
print(f"Conselho: {advice}")
print("-"* 50)

