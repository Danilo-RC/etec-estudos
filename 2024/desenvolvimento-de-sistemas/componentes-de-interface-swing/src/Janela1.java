

import java.awt.Color;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

import javax.swing.ButtonGroup;
import javax.swing.JButton;
import javax.swing.JCheckBox;
import javax.swing.JComboBox;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JList;
import javax.swing.JOptionPane;
import javax.swing.JRadioButton;
import javax.swing.JTextField;
import javax.swing.ListModel;

public class Janela1 extends JFrame {
    
    JLabel lbNome;
    JTextField txNome;
    JButton btExibir;
    JComboBox cbCurso;
    JRadioButton rdTurma1;
    JRadioButton rdTurma2;
    JRadioButton rdTurma3;
    ButtonGroup bgTurma;
    JCheckBox ckCoresPreferida1;
    JCheckBox ckCoresPreferida2;
    JCheckBox ckCoresPreferida3;
    ButtonGroup bgCores;
    
    public Janela1() {
    	
        this.setTitle("Minha primeira Janela!");
        this.setSize(800, 300);
        //this.setLocation(0,0);
        this.setLocationRelativeTo(null); 
        this.setDefaultCloseOperation(EXIT_ON_CLOSE); 
        this.setLayout(null);

        lbNome = new JLabel();
        lbNome.setBounds(20, 20, 100, 20); 
        lbNome.setText("Digite seu Nome: ");
        add(lbNome);

        txNome = new JTextField();
        txNome.setBounds(20, 40, 100, 20); 
        add(txNome);

        btExibir = new JButton();
        btExibir.setBounds(20, 180, 100, 40);
        btExibir.setText("Exibir");
        btExibir.setBackground(Color.BLACK);
        btExibir.setForeground(Color.YELLOW); 
        add(btExibir);

        btExibir.addActionListener(new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                String nome, curso, turma= "", cor= "";
                nome = txNome.getText();
                curso = cbCurso.getSelectedItem().toString();

                if (rdTurma1.isSelected()) {
                    turma = rdTurma1.getText(); 
                } else if (rdTurma2.isSelected()) {
                    turma = rdTurma2.getText();
                } else {
                    turma = rdTurma3.getText();
                }

                if (ckCoresPreferida1.isSelected()) {
                    cor = cor + " " + ckCoresPreferida1.getText();
                }

                if (ckCoresPreferida2.isSelected()) {
                    cor = cor + " " + ckCoresPreferida2.getText();
                }

                if (ckCoresPreferida3.isSelected()) {
                    cor = cor + " " + ckCoresPreferida3.getText();
                }

                
                JOptionPane.showMessageDialog(null, "Nome do aluno: " + nome + "\nCurso: "
                        + curso + "\nTurma: " + turma +"\nCor Preferida: "+ cor);
            }
        });

        cbCurso = new JComboBox();
        cbCurso.setBounds(20, 70, 150, 20);
        cbCurso.addItem("MTEC DS");
        cbCurso.addItem("MTEC Nutrição"); 
        cbCurso.addItem("Técnico em ADM"); 
        add(cbCurso);

        rdTurma1 = new JRadioButton();
        rdTurma1.setBounds(20, 100, 100, 20); 
        rdTurma1.setText("1ª série"); 
        add(rdTurma1);

        rdTurma2 = new JRadioButton(); 
        rdTurma2.setBounds(125, 100, 100, 20); 
        rdTurma2.setText("2ª série"); 
        add(rdTurma2);

        rdTurma3 = new JRadioButton();
        rdTurma3.setBounds(225, 100, 100, 20); 
        rdTurma3.setText("3ª série"); 
        add(rdTurma3);

        bgTurma = new ButtonGroup();
        bgTurma.add(rdTurma1);
        bgTurma.add(rdTurma2);
        bgTurma.add(rdTurma3);

        ckCoresPreferida1 = new JCheckBox();
        ckCoresPreferida1.setBounds(20, 130, 100, 20); 
        ckCoresPreferida1.setText("Azul");
        add(ckCoresPreferida1);

        ckCoresPreferida2 = new JCheckBox();
        ckCoresPreferida2.setBounds(125, 130, 100, 20); 
        ckCoresPreferida2.setText("Amarelo"); 
        add(ckCoresPreferida2);

        ckCoresPreferida3 = new JCheckBox(); 
        ckCoresPreferida3.setBounds(225, 130, 100, 20); 
        ckCoresPreferida3.setText("Verde"); 
        add(ckCoresPreferida3);

        /*
        bgCores = new ButtonGroup();
        bgCores.add(ckCoresPreferida1);
        bgCores.add(ckCoresPreferida2);
        bgCores.add(ckCoresPreferida3);
        */
        
        this.setVisible(true);
    }

    public void limpar() { 
        txNome.setText("");
    }
}