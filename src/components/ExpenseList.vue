<template>
  <div>
    <h2>Expenses</h2>
    <ul>
      <li v-for="e in expenses" :key="e.id">
        {{ e.category }} - ₹{{ e.amount }}
      </li>
    </ul>
  </div>
</template>

<script>
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default {
  data() {
    return { expenses: [] };
  },
  async mounted() {
    const snapshot = await getDocs(collection(db, "expenses"));
    this.expenses = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  }
};
</script>
