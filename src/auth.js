document.addEventListener('DOMContentLoaded', () => {
    // Registro
    const formRegistro = document.getElementById('form-registro');
    if (formRegistro) {
        formRegistro.addEventListener('submit', async(e) => {
            e.preventDefault();
            const usuario = document.getElementById('registro-usuario').value;
            const password = document.getElementById('registro-password').value;

            try {
                const respuesta = await fetch('http://localhost:3001/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ usuario, password })
                });
                const datos = await respuesta.json();
                if (respuesta.ok) {
                    alert(datos.mensaje || '¡Registro exitoso!');
                    formRegistro.reset();
                } else {
                    alert(datos.mensaje || 'Error en el registro');
                }
            } catch (error) {
                alert('No se pudo conectar con el servidor');
            }
        });
    }

    // Login
    const formLogin = document.getElementById('form-login');
    if (formLogin) {
        formLogin.addEventListener('submit', async(e) => {
            e.preventDefault();
            const usuario = document.getElementById('login-usuario').value;
            const password = document.getElementById('login-password').value;

            try {
                const respuesta = await fetch('http://localhost:3001/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ usuario, password })
                });
                const datos = await respuesta.json();
                if (respuesta.ok) {
                    alert(datos.mensaje || '¡Login exitoso!');
                    formLogin.reset();
                } else {
                    alert(datos.mensaje || 'Error en el login');
                }
            } catch (error) {
                alert('No se pudo conectar con el servidor');
            }
        });
    }
});