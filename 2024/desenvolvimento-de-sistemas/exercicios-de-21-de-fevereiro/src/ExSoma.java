import java.util.Scanner;

public class ExSoma {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int[] vetorA = new int[10];
        int[] vetorB = new int[10];
        int[] vetorC = new int[10];
       
        System.out.println("Digite os valores do vetor A:");
        for (int i = 0; i < 10; i++) {
            vetorA[i] = scanner.nextInt();
        }
       
        System.out.println("Digite os valores do vetor B:");
        for (int i = 0; i < 10; i++) {
            vetorB[i] = scanner.nextInt();
        }
      
        for (int i = 0; i < 10; i++) {
            vetorC[i] = vetorA[i] + vetorB[i];
        }
        
        System.out.println("Vetor C (soma de A com B):");
        for (int i = 0; i < 10; i++) {
            System.out.print(vetorC[i] + " ");
        }
        
        scanner.close();
    }
}
