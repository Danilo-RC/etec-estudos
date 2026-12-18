import java.util.Scanner;
public class Ex02 {
	public static void main(String[] args) {
		Scanner in = new Scanner (System.in); 
		double salarioMinimo, salario;
		System.out.println("Digite o seu salário");
salario = in.nextDouble();
System.out.println("Digite o salário minimo atual");
salarioMinimo = in.nextDouble();
if (salario<salarioMinimo) {
	System.out.println("O seu salário é Inadequado!!!");
}	else {
		System.out.println("O seu salário é Adequado!");
	}
	
}
	}

