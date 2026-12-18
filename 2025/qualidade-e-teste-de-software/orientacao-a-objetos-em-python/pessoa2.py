class Pessoa:
    ## cria a função com um construtor ##
    ## passando por parâmetro o nome e a idade ##
    ## self é instrução obrigatória ##
    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

    ## utilizando métodos que são ações ##
    def apresentar(self):
        print(f"Olá, meu nome é {self.nome} e tenho {self.idade} anos.")

    def aniversario(self):
        self.idade += 1
        print(f"Parabéns {self.nome}! Agora você tem {self.idade} anos.")


# Criando pessoas e testando
pessoa1 = Pessoa('Fernando', 32)
pessoa2 = Pessoa("Maria", 17)

# Acessando atributos
print(pessoa1.nome)
print(pessoa1.idade)
print(pessoa2.nome)
print(pessoa2.idade)

# Chamando métodos pessoa 1
pessoa1.apresentar()
pessoa1.aniversario()

# Chamando métodos pessoa 2
pessoa2.aniversario()
pessoa2.apresentar()
