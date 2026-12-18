<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Empresa</title>
</head>
<body>
    <?php
        $nome = "Renatin";
        $salario = 5000;
        $aumento = 10; // 10% de aumento

        // Calcular o valor do aumento
        $aumento = $salario * ($aumento / 100);

        // Calcular o novo salario
        $novo_salario = $salario + $aumento;
    ?>

    <?php echo ' Nome do funcionario: '. $nome.'';   ?><br>
    
    <?php echo ' Salario anterior: '. $salario.''; ?><br>

    <?php echo ' Novo salario: '. $novo_salario.''; ?><br>
    

    
</body>
</html>