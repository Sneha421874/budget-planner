<template>
  <div class="login">
    <h2>Login</h2>

    <input
      type="email"
      v-model="email"
      placeholder="Email"
    />

    <input
      type="password"
      v-model="password"
      placeholder="Password"
    />

    <button @click="login">Login</button>

    <p class="error" v-if="error">{{ error }}</p>
  </div>
</template>

<script>
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default {
  name: "Login",
  data() {
    return {
      email: "",
      password: "",
      error: ""
    };
  },
  methods: {
    async login() {
      this.error = "";
      try {
        await signInWithEmailAndPassword(auth, this.email, this.password);
        this.$emit("logged-in");
        alert("Login successful");
      } catch (err) {
        this.error = err.message;
      }
    }
  }
};
</script>

<style scoped>
.login {
  max-width: 300px;
  margin: 60px auto;
  text-align: center;
}

input {
  display: block;
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
}

button {
  width: 100%;
  padding: 8px;
}

.error {
  color: red;
}
</style>
