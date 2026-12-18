import java.util.Scanner;
public class Ex05 {
	public static void main (String [] args) {	
          int dia, mes, ano;
          
          Scanner ler = new Scanner(System.in);
          System.out.println("DIgite a quantidade de dias: ");
          dia = ler.nextInt();
          mes = dia/30;
          ano = dia/365;
          System.out.println("O valor de dias convertido em mes/meses: "+mes+".");
          System.out.println("O valor de dias convertido em ano/anos: "+ano+".");
 }
}