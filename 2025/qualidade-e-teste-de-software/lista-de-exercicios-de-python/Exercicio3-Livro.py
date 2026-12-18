class Livro:
    def __init__(self, Livro, Autor, Paginas):
        self.Livro = Livro
        self.Autor = Autor
        self.Paginas = Paginas


    def Resumo(self):
        print(f"""
        O livro {self.Livro} foi escrito por {self.Autor} e tem {self.Paginas} páginas.""")


livro1 = Livro("Dom Casmurro","Machado de Assis","256")

livro1.Resumo()

