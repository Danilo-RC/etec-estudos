class Pessoa:
    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

    def apresentar(self):
        print(f"Olá, meu nome é {self.nome} e tenho {self.idade} anos.")

    def aniversario(self):
        self.idade += 1
        print(f"Parabéns {self.nome}! Agora você tem {self.idade} anos.")

# Entrada de dados pelo usuário
nome_usuario = input("Digite o nome da pessoa: ")
idade_usuario = int(input("Digite a idade da pessoa: "))

# Criação do objeto
pessoa = Pessoa(nome_usuario, idade_usuario)

# Usando os métodos
pessoa.apresentar()

# Exemplo: simular um aniversário
#strip() -- Remove espaços em branco no início e no fim da string
#lower()  -- Converte o caracter para minusculo

resposta = input("A pessoa fez aniversário? (s/n): ").strip().lower()
if resposta == 's':
    pessoa.aniversario()
    pessoa.apresentar()
