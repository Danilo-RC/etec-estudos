import java.util.Scanner;

public class Questão3 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int[][] matriz = new int[3][3];
        int pares = 0, impares = 0;
        
        System.out.println("Digite os valores para preencher a matriz 3x3(Um abaixo do outro):");
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                matriz[i][j] = scanner.nextInt();
                if (matriz[i][j] % 2 == 0) {
                    pares++;
                    System.out.println("Valor par: " + matriz[i][j] + ", posição: [" + i + "][" + j + "]");
                } else {
                    impares++;
                    System.out.println("Valor ímpar: " + matriz[i][j] + ", posição: [" + i + "][" + j + "]");
                }
            }
        }
        
        System.out.println("Quantidade de valores pares: " + pares);
        System.out.println("Quantidade de valores ímpares: " + impares);
        
        scanner.close(); 
    }
}