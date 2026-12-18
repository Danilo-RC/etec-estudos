import sys
from PyQt5.QtWidgets import QApplication, QWidget, QVBoxLayout, QLineEdit, QLabel, QPushButton
from PyQt5.QtCore import Qt

class Janela(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowTitle('Exemplo - PyQt5')
        self.resize(420,220)

        layout = QVBoxLayout()

        self.entrada = QLineEdit()
        self.entrada.setPlaceholderText('Digite seu nome')
        layout.addWidget(self.entrada)

        self.botao = QPushButton('Enviar')
        self.botao.clicked.connect(self.enviar)
        layout.addWidget(self.botao)

        self.label_resultado = QLabel('Digite seu nome acima e clique em Enviar.')
        self.label_resultado.setAlignment(Qt.AlignCenter)
        layout.addWidget(self.label_resultado)

        self.setLayout(layout)

    def enviar(self):
        nome = self.entrada.text().strip()
        if nome:
            self.label_resultado.setText(f'Olá, {nome}!')
        else:
            self.label_resultado.setText('Escreva seu nome e clique em Enviar.')

if __name__ == '__main__':
    app = QApplication(sys.argv)
    janela = Janela()
    janela.show()
    sys.exit(app.exec_())