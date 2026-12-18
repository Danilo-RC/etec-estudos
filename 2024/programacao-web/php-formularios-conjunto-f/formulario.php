<?php include 'header.php'; ?>

    <!-- Conteúdo do Formulário -->
    <div class="form-container">
        <h2>Login</h2>
        <form action="login.php" method="POST">
            <table class="login-table">
                <tr>
                    <td><input type="text" name="username" placeholder="Usuário" required></td>
                </tr>
                <tr>
                    <td><input type="password" name="password" placeholder="Senha" required></td>
                </tr>
                <tr>
                    <td><button type="submit">Entrar</button></td>
                </tr>
            </table>
        </form>
    </div>

<?php include 'footer.php'; ?>