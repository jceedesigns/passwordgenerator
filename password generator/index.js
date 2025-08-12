function generatePasswords() {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=<>?";
    let passwordLength = 18;

    function createPassword() {
        let password = "";
        for (let i = 0; i < passwordLength; i++) {
            let randomIndex = Math.floor(Math.random() * chars.length);
            password += chars[randomIndex];
        }
        return password;
    }

    document.getElementById("pw1").textContent = createPassword();
    document.getElementById("pw2").textContent = createPassword();
}