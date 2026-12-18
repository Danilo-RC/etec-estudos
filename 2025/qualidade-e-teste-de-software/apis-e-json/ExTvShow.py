import requests

# escolhe um programa para pesquisar
programa = "Breaking Bad"  # Pode trocar por outro nome/programa de tv tipo Superman

# monta a URL para a API
url = f"https://api.tvmaze.com/search/shows?q={programa}"

# faz a requisição e transforma em JSON
response = requests.get(url)
dados = response.json()

# verifica se encontrou algo
if dados:
    show = dados[0]["show"]  # pega o primeiro da lista
    nome = show["name"]
    idioma = show["language"]
    generos = ", ".join(show["genres"])
    resumo = show["summary"]

    # mostra os detalhes do programa de tv
    print("-" * 50)
    print(f"Nome: {nome}")
    print("-" * 50)
    print(f"Idioma: {idioma}")
    print("-" * 50)
    print(f"Gêneros: {generos}")
    print("-" * 50)
    print(f"Resumo: {resumo}")
    print("-" * 50)
else:
    print("Nenhum programa encontrado.")
    print("-" * 50)
