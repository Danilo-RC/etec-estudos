

##importação de biblioteca
from selenium import webdriver
from selenium.webdriver.common.by import By


##para quebra de linha adicionar os
import os


##adicionar um tempo para que carregue toda a pagina
import time

##driver que abre navegador
driver =webdriver.Chrome()


##link da url
driver.get('https://www.chipart.com.br/secao/placamae')

##adicionar o tempo
time.sleep(5)

## inserir o XPATH criado ##
##escolher o elements porque são varios h3 ##
#criar variavel para receber valores ##
produtos = driver.find_elements(By.XPATH, "//a[@class=' _text-left _h-12 _mt-3 texto-card-produto _font-bold _text-xs _text-[#252525] _overflow-ellipsis _line-clamp-3']")


##laço de repetição para buscar todas informaçoes##
#se tiver mais informaçoes a serem extraidas usar o laço de repetição
'''for titulo, preco in zip(titulos, precos):
    arquivo.write(f'{titulo.text}; {preco.text}{os.linesep}')'''


##produto nome dado no for e produtos vem das informaçoes armazenadas na variavel
##( Porque é apenas um elemento )
for produto in produtos:

       ##escrever dentro do arquivo
       # abrir documento csv para gravar informaçoes #
       # a -> append para adiciona informaçoes
       # encodding para manter caracteres especiais ##
       ##arquivo nome da operaçao

  with open ('documento.csv','a',encoding="utf-8") as arquivo:

        ##escrever no arquivo##
        ## Exemplo para exibir mais de um item
        ## entre chaves interpolação dinamica
        ##.text para pegar o texto
        # arquivo.write(f'{produtos.text},{precos.text}')
        ##oslinesep -> busca importação do os e pula linh

      arquivo.write(f'{produto.text}{os.linesep}')


##colocar um input  vazio para a pagina nao fechar

input (" ")


