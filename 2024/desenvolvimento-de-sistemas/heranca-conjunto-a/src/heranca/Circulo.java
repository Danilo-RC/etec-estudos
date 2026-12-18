package heranca;
import java.util.Scanner;
public class Circulo extends FiguraGeometrica{ //extends é ultilizado pala validar a herança e permitindo futuras modificações em massa
	public void CalcularArea() {
   	 Scanner ler = new Scanner(System.in);
			System.out.println("Insira o valor do raio");  
			double raio = ler.nextDouble(); 
			raio = (raio*raio)*3.14;
			System.out.println("A Área do Circulo é: "+raio);
	}
}
