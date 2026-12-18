import java.util.Scanner;

public class ExPrecoVenda {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        char continuar = 'S';

        while (continuar == 'S' || continuar == 's') {
            System.out.println("Digite o preço do produto:");
            double preco = scanner.nextDouble();

            System.out.println("Digite a margem de lucro (em porcentagem):");
            double margemLucro = scanner.nextDouble();

            double precoVenda = preco * (1 + margemLucro / 100);

            System.out.println("O preço de venda é: " + precoVenda);

            System.out.println("Deseja continuar a execução? (S/N)");
            continuar = scanner.next().charAt(0);
        }

        scanner.close();
    }
}
