const form = document.getElementById('loginForm')
const errorMessage = document.getElementById('errorMessage')
form.addEventListener('submit', async (e) => {
    e.preventDefault()

    errorMessage.style.display = 'none'
    errorMessage.textContent = ''

    try {
        const username = document.getElementById('username').value
        const password = document.getElementById('password').value
    
        const resposta = await axios.post('http://localhost:3000/auth/login', { username, password })
        
        localStorage.setItem('token', resposta.data.token)

        window.location.href = './pages/base.html'

    } catch (error) {
        if (error.response) {
            errorMessage.textContent = error.response.data.message || 'Credenciais inválidas'
        } else {
            errorMessage.textContent = 'Erro ao conectar com o servidor'
        }

        errorMessage.style.display = 'block'
    }
})


// const getUsers = async () => {
//     try {
//         const resposta = await axios.get('http://localhost:3000/users', {
//             headers: {
//                 Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJyYWZhb2xpIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzc3MjE1NjAyLCJleHAiOjE3NzcyNDQ0MDJ9.6kt4a8j_9mEtzJbwAFJDXG2lQ3egtkPYVdAGWTJpcpE"
//             }
//         })

//         const data = resposta.data;

//         const lista = document.getElementById("lista");
//         lista.innerHTML = "";

//         data.forEach(user => {
//             const li = document.createElement("li");
//             li.textContent = user.username;
//             lista.appendChild(li);
//         });

//     } catch (error) {
//         console.error(error);
//     }
// }

// const criarUsers = async () => {
//     const username = document.getElementById("username").value;
//     const password = document.getElementById("password").value;
//     const role = document.getElementById("role").checked ? "admin" : "user";

//     try {
        
//         await axios.post('http://localhost:3000/users', {
//             username,
//             password,
//             role
//         }, {
//             headers: {
//                 Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJyYWZhb2xpIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzc3MjE1NjAyLCJleHAiOjE3NzcyNDQ0MDJ9.6kt4a8j_9mEtzJbwAFJDXG2lQ3egtkPYVdAGWTJpcpE"
//             }
//         });
//         alert("Usuário criado com sucesso!");
//     } catch (error) {
//         console.error(error.response.data);
//     }
// }

