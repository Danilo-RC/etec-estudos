class Retangulo:
    def __init__(self, altura, largura):
        self.altura = altura
        self.largura = largura

    def Calcular_Area(self):
        return self.largura * self.altura

    def Calcular_Perimetro(self):

        return 2 * (self.largura + self.altura)

retangulo1 = Retangulo(5, 4)
print(f"""
Área: {retangulo1.Calcular_Area()}
Perímetro: {retangulo1.Calcular_Perimetro()}""")


