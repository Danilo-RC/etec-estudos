import requests

# URL da API de previsão do tempo
link = "http://api.tempo.com/index.php?api_lang=br&localidad=12996&affiliate_id=tk99un15usak&v=3.0"

# requisicao e conversao do JSON
resposta = requests.get(link)
dados = resposta.json()

# exibindo informacao geral
print("=== Previsão do Tempo para São Paulo ===")
print(f"Local: {dados.get('location', 'Desconhecido')}")
print(f"URL: {dados.get('url', 'Não disponível')}\n")

# a chave 'day' contém os dados dos dias, com chaves como '1', '2', etc.
dias = dados.get("day", {})

for chave, info in dias.items():
    # reformatar a data se for necessário (a data vem no formato AAAAMMDD)
    data_str = info.get("date", "")
    if len(data_str) == 8:
        data_formatada = f"{data_str[6:8]}/{data_str[4:6]}/{data_str[0:4]}"
    else:
        data_formatada = data_str

    nome_dia = info.get("name", "Sem nome")
    descricao = info.get("symbol_description", "Sem descrição")
    temp_min = info.get("tempmin", "N/A")
    temp_max = info.get("tempmax", "N/A")
    umidade = info.get("humidity", "N/A")

    # informações do vento
    vento = info.get("wind", {})
    velocidade_vento = vento.get("speed", "N/A")
    rajadas = vento.get("gusts", "N/A")

    # informações do sol e da lua, podem nem sempre estar presentes
    sol = info.get("sun", {})
    nascer_sol = sol.get("in", "N/A")
    por_sol = sol.get("out", "N/A")

    lua = info.get("moon", {})
    fase_lua = lua.get("desc", "N/A")

    print(f"Dia {chave}: {nome_dia} - {data_formatada}")
    print(f"Descrição: {descricao}")
    print(f"Temperatura: Mínima {temp_min}°C / Máxima {temp_max}°C")
    print(f"Umidade: {umidade}%")
    print(f"Vento: {velocidade_vento} km/h (Rajadas: {rajadas} km/h)")
    print(f"Nascer do Sol: {nascer_sol} | Pôr do Sol: {por_sol}")
    print(f"Fase da Lua: {fase_lua}")
    print("-" * 50)