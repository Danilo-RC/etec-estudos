import java.util.Scanner;

public class ExSalario {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        double valHora, sal, aliquota, descontoL, salLiq;
        int aulaMes;

        System.out.println("Escreva o valor da hora aula:");
        valHora = entrada.nextDouble();

        System.out.println("Escreva o número de aulas dadas por mês:");
        aulaMes = entrada.nextInt();

        sal = valHora * aulaMes;

        if (sal <= 1212) {
            aliquota = 0.075;
        } else if (sal <= 2427.35) {
            aliquota = 0.09;
        } else if (sal <= 3641.03) {
            aliquota = 0.12;
        } else if (sal <= 7087.22) {
            aliquota = 0.14;
        } else if (sal <= 12136.79) {
            aliquota = 0.145;
        } else if (sal <= 24273.57) {
            aliquota = 0.165;
        } else if (sal <= 47333.46) {
            aliquota = 0.19;
        } else {
            aliquota = 0.22;
        }

        descontoL = sal * aliquota;
        salLiq = sal - descontoL;

        System.out.println("Seu salário líquido é: R$" + salLiq);

        entrada.close();
    }
}
