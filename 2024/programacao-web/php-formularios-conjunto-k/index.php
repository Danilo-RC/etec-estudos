<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

    <h1 class="titulo">Teste</h1> 

    <?php
        echo "<h1 class='titulo'>Teste</h1>";
        

        //Tomada de decisão simples e composta
        //$media = 8;

        //operadores relacionais > < >= <= == !=
        //operadores lógicos && - e || - ou ! - não
        /*
        if($media>=5){
            echo "<p> Aprovado </p>";        
        }
        else{
            echo "<p> Reprovado </p>";        
        }
        */

        //tomada de decisão encadeada
        $mes = 4;
        if($mes>=1 && $mes<=2){
            echo "<p> 1º Bimestre </p>";        
        }
        else if($mes>=3 && $mes<=4){
            echo "<p> 2º Bimestre </p>";        
        }
        else if($mes>=5 && $mes<=6){
            echo "<p> 3º Bimestre </p>";        
        }
        else{
            echo "<p> Bimestre <br /> Inválido </p>";        
        }
    ?>


</body>
</html>