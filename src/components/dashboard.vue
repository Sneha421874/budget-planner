<template>
  <div class="dashboard">
    <h2>Welcome to Budget Planner</h2>

    <p>You are logged in successfully.</p>

    <button @click="logout">Logout</button>
  </div>
</template>

<script>
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

export default {
  name: "Dashboard",
  methods: {
    async logout() {
      await signOut(auth);
      alert("Logged out");
      location.reload();
    }
  }
};
</script>

<style scoped>
.dashboard {
  text-align: center;
  margin-top: 60px;
}
button {
  padding: 10px 20px;
}
</style>
