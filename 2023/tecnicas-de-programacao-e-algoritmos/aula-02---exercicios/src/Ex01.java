import java.util.Scanner;
public class Ex01 {
	public static void main(String[] args) {
 Scanner in = new Scanner (System.in);
 int anoNasc, anoAtual, idade;
 
 System.out.println("Digite o Ano do seu Nascimento");
 anoNasc = in.nextInt();
 System.out.println("Digite o Ano Atual");
 anoAtual = in.nextInt();
 idade = anoAtual - anoNasc;
 System.out.println("Você tem "+idade+" Anos de Idade");
 if (idade<18) { 
	  System.out.println("Você é menor de idade!");
 }  else {
		  System.out.println("Você é maior de idade!");
	  }
	  
 }
	
}