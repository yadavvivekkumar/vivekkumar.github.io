// Interactive button functionality
const button = document.getElementById('clickBtn');
const message = document.getElementById('message');

button.addEventListener('click', () => {
    message.textContent = "You clicked the button! 🎯";
    message.style.color = "#007bff";
    message.style.fontWeight = "bold";
});
