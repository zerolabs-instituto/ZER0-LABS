/**
 * Simulación de Base de Datos Local (Database.js)
 * Preparado para integración futura con Supabase o Servidor Local.
 */

const DB = {
    usuarios: [
        { id: 1, user: "admin", pass: "1234", nombre: "Administrador", rol: "profesor" },
        { id: 2, user: "alumno", pass: "alumno123", nombre: "Estudiante Demo", rol: "alumno" }
    ],

    validarLogin: function(user, pass) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const usuario = this.usuarios.find(u => u.user === user && u.pass === pass);
                if (usuario) {
                    resolve(usuario);
                } else {
                    reject("Usuario o contraseña incorrectos");
                }
            }, 1000);
        });
    },

    repositorios: [
        // Aquí se guardarán las referencias a los repositorios creados
    ],

    guardarRepositorio: function(repo) {
        this.repositorios.push(repo);
        console.log("Repositorio guardado:", repo);
    }
};

window.DB = DB;
