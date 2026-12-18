package formasGeometricas;

public class Circulo extends formaGeometrica{
	
	public void CalcularAreaCirculo() {
		r = Math.pow(getRaio(), 2)*3.14;
		System.out.println("A área do Círculo é: "+r);
	}
}