class Login {
    constructor() {
      this.emailInput = document.querySelector("input[type='email']");
      this.passwordInput = document.querySelector("input[type='password']");
      this.loginButton = document.querySelector(".btnn");
      this.passwordEyeButton = document.createElement("button");
      this.passwordEyeButton.type = "button";
      this.passwordEyeButton.textContent = "Show";
      this.passwordEyeButton.className = "password-eye";
      this.passwordInput.parentNode.appendChild(this.passwordEyeButton);
    }
  
    verifyLogin() {
      if (this.emailInput.value === "" || this.passwordInput.value === "") {
        alert("Please fill in both email and password fields.");
        return;
      }
  
      // You can add more verification logic here, such as checking for valid email format or password length.
  
      // If verification passes, redirect to login page.
      window.location.href = "https://skylark-lecture-m346gx.mystrikingly.com";
    }
  
    togglePasswordVisibility() {
      if (this.passwordInput.type === "password") {
        this.passwordInput.type = "text";
        this.passwordEyeButton.textContent = "Hide";
      } else {
        this.passwordInput.type = "password";
        this.passwordEyeButton.textContent = "Show";
      }
    }
  
    addEventListeners() {
      this.loginButton.addEventListener("click", this.verifyLogin.bind(this));
      this.passwordEyeButton.addEventListener("click", this.togglePasswordVisibility.bind(this));
    }
  }
  
  const login = new Login();
  login.addEventListeners();