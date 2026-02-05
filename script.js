const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const checkbox = document.getElementById("checkbox");
const submitBtn = document.getElementById("submit");
const existingBtn = document.getElementById("existing");
const form = document.querySelector("form");
function checkExistingUser() {
    const savedUser = localStorage.getItem("username");
    if (savedUser) {
        existingBtn.style.display = "block";
    } else {
        existingBtn.style.display = "none";
    }
}
form.addEventListener("submit", (e) => {
    e.preventDefault(); 
    const username = usernameInput.value;
    const password = passwordInput.value;
    alert(`Logged in as ${username}`);
    if (checkbox.checked) {
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);
    } else {
        localStorage.removeItem("username");
        localStorage.removeItem("password");
    }
    checkExistingUser();
});
existingBtn.addEventListener("click", () => {
    const savedUser = localStorage.getItem("username");
    alert(`Logged in as ${savedUser}`);
});
checkExistingUser();