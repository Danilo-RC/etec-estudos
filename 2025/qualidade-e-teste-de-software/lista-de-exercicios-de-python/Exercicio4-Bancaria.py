class Bancaria:
    def __init__(self, Titular, Saldo):
        self.Titular = Titular
        self.Saldo = Saldo

    def Depositar(self, valor):
        self.Saldo += valor
        return self.Saldo

    def Sacar(self, valor):
        self.Saldo -= valor
        return self.Saldo

    def exibir_dados(self):
        print(f"Bem vindo! {self.Titular}, seu saldo é: R${self.Saldo}")


#Dados
Titular_Conta = input("Digite o seu nome: ")
Depositar_Conta = int(input("Digite o quanto quer Depositar: R$"))
Sacar_Conta = int(input("Digite o quanto Sacar: R$"))

#Criando Objeto
conta = Bancaria(Titular_Conta, 100.00)

#Chamando método
conta.exibir_dados()

