import java.util.Scanner;
public class Ex02 {
	public static void main (String [] args) {
		double base, hip, area;
		
		Scanner ler = new Scanner(System.in);
		System.out.println("Digite o valor da Base: "); //Leia o valor da base
		base = ler.nextDouble();
		System.out.println("Digite o valor da Hipotenusa: "); //Leia o valor da hipotenusa
		hip = ler.nextDouble();
		area = (base*hip)/2; //Cálculo 
		System.out.println("O resultado da área é igual a: "+ area);
	} 

}
