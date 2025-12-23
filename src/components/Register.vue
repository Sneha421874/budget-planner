<template>
  <div class="register">
    <h2>Register</h2>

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

    <button @click="register">Register</button>

    <p class="error" v-if="error">{{ error }}</p>
  </div>
</template>

<script>
import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default {
  name: "Register",
  data() {
    return {
      email: "",
      password: "",
      error: ""
    };
  },
  methods: {
    async register() {
      this.error = "";
      try {
        await createUserWithEmailAndPassword(
          auth,
          this.email,
          this.password
        );
        this.$emit("registered");

      } catch (err) {
        this.error = err.message;
      }
    }
  }
};
</script>

<style scoped>
.register {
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
