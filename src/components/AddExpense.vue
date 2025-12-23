<template>
  <div class="expense">
    <h2>Add Expense</h2>

    <input type="number" v-model="amount" placeholder="Amount" />
    
    <select v-model="category">
      <option disabled value="">Select Category</option>
      <option>Food</option>
      <option>Rent</option>
      <option>Travel</option>
      <option>Shopping</option>
    </select>

    <button @click="addExpense">Add Expense</button>

    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default {
  data() {
    return {
      amount: "",
      category: "",
      message: ""
    };
  },
  methods: {
    async addExpense() {
      if (!this.amount || !this.category) {
        this.message = "Please fill all fields";
        return;
      }

      await addDoc(collection(db, "expenses"), {
        amount: this.amount,
        category: this.category,
        createdAt: new Date()
      });

      this.message = "Expense added successfully!";
      this.amount = "";
      this.category = "";
    }
  }
};
</script>

<style scoped>
.expense {
  text-align: center;
  margin-top: 50px;
}
input, select {
  padding: 8px;
  margin: 10px;
}
button {
  padding: 8px 16px;
}
</style>
