document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageElement = document.getElementById('message');

    // Send data to your Node.js server
    axios.post('http://localhost:8080/login', {
        email: email,
        password: password
    })
    .then(response => {
        // This runs if the server sends back res.json()
        messageElement.style.color = "green";
        messageElement.innerText = response.data.message; 
    })
    .catch(error => {
        // This runs if the server fails or isn't running
        messageElement.style.color = "red";
        messageElement.innerText = "Server Error: Could not save data.";
    });
});