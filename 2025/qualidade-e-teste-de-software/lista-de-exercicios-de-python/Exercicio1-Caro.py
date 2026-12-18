class Carro:

    def __init__(self, Modelo, Ano, Marca, Combustivel, Valor):
        self.Modelo = Modelo
        self.Ano = Ano
        self.Marca = Marca
        self.Combustivel = Combustivel
        self.Valor = Valor


    def Exibir_Dados(self):
        print(f"""
        Modelo do carro: {self.Modelo}
        Ano do carro:  {self.Ano}
        Marca do carro: {self.Marca}
        Combustivel do carro: {self.Combustivel}
        Valor do carro: {self.Valor}""")


carro1 = Carro("Monza","1996","Chevrolet","Gasolina Comum","R$12.000,00")

carro1.Exibir_Dados()


