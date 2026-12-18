import java.util.Scanner;
public class Ex03 {
	public static void main(String[] args) {
		int dataNasc, anoAtual, idade;

		Scanner ler = new Scanner(System.in);
		System.out.println("Digite seu ano de nascimento: ");
		dataNasc = ler.nextInt();
		System.out.println("Digite o ano atual: ");
		anoAtual = ler.nextInt();
		idade = anoAtual - dataNasc;
		System.out.println("O ano atual é: "+anoAtual+". A idade é: "+idade+".");
	}

}
