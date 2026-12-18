import java.util.Scanner;

public class Questão4 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        // EsquemaDoTabuleiro
        char[][] tabuleiro = {
            {' ', ' ', ' '},
            {' ', ' ', ' '},
            {' ', ' ', ' '}
        };
        
        char jogador = 'X';
        boolean jogoEmAndamento = true;
        
        while (jogoEmAndamento) {
           
        	// MostraTabuleiro
        	System.out.println("  1 2 3");
            for (int i = 0; i < 3; i++) {
                System.out.print((i + 1) + " ");
                for (int j = 0; j < 3; j++) {
                    System.out.print(tabuleiro[i][j] + " ");
                }
                System.out.println();
            }
            
            System.out.println("Jogador '" + jogador + "', informe a linha e coluna (ex: 1 1):");
            int linha = scanner.nextInt() - 1;
            int coluna = scanner.nextInt() - 1;
            
            if (linha < 0 || linha > 2 || coluna < 0 || coluna > 2 || tabuleiro[linha][coluna] != ' ') {
                System.out.println("Jogada inválida! Tente novamente.");
                continue;
            }
            
            tabuleiro[linha][coluna] = jogador;
            
            //VerificarLinhas
            boolean venceu = false;
            for (int i = 0; i < 3; i++) {
                if (tabuleiro[i][0] == jogador && tabuleiro[i][1] == jogador && tabuleiro[i][2] == jogador) {
                    venceu = true; //LinhaS
                }
                if (tabuleiro[0][i] == jogador && tabuleiro[1][i] == jogador && tabuleiro[2][i] == jogador) {
                    venceu = true; //ColunaS
                }
            }
            if (tabuleiro[0][0] == jogador && tabuleiro[1][1] == jogador && tabuleiro[2][2] == jogador) {
                venceu = true; //DiagonalPrincipal
            }
            if (tabuleiro[0][2] == jogador && tabuleiro[1][1] == jogador && tabuleiro[2][0] == jogador) {
                venceu = true; // DiagonalSecundária
            }
            if (venceu) {
                System.out.println("Jogador '" + jogador + "' venceu!");
                jogoEmAndamento = false;
            } else {
                //VerificarEmpate
                boolean empate = true;
                for (int i = 0; i < 3; i++) {
                    for (int j = 0; j < 3; j++) {
                        if (tabuleiro[i][j] == ' ') {
                            empate = false;
                        }
                    }
                }
                if (empate) {
                    System.out.println("O jogo terminou em empate!(Deu velha)");
                    jogoEmAndamento = false;
                }
            }
            
            jogador = (jogador == 'X') ? 'O' : 'X';
        }
        
        scanner.close(); 
    }}