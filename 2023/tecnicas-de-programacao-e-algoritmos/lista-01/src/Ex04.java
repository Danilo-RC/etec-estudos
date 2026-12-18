import java.util.Scanner;
public class Ex04 {
	public static void main(String [] args) {
		int a, b, c;
		
		Scanner ler = new Scanner(System.in);
		System.out.println("Digite um valor para A: ");
		a = ler.nextInt();
		System.out.println("Digite outro valor para B: ");
		b = ler.nextInt();
		c = a; //Coloque o valor de A em outra variável: C
		a = b; //Troque o valor de A por B
		b = c; //Troque o valor de B por A em C
		System.out.println("O valor de A foi trocado por B: "+a+".");
		System.out.println("O valor de B foi trocado por A: "+b+".");
	}
}
