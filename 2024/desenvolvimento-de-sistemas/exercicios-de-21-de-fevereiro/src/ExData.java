import java.util.Scanner;

public class ExData {

	public static void main(String[] args) {
		Scanner entrada = new Scanner(System.in);
		double base,altura,area,perimetro;
		
		System.out.println("Escreva a base do retângulo");
		base = entrada.nextDouble();
		
		System.out.println("Escreva a altura do retângulo");
		altura = entrada.nextDouble();
		
		area = base*altura;
		perimetro = base+base+altura+altura;
		
		System.out.println("Sua área deu o total de = "+area+"\nE seu perimetro deu o total de = "+perimetro);
	}

}
