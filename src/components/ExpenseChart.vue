<template>
  <h2>Expense Chart</h2>
  <canvas ref="chart"></canvas>
</template>

<script>
import { Chart } from "chart.js/auto";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default {
  async mounted() {
    const snapshot = await getDocs(collection(db, "expenses"));
    const data = {};

    snapshot.forEach(doc => {
      const { category, amount } = doc.data();
      data[category] = (data[category] || 0) + Number(amount);
    });

    new Chart(this.$refs.chart, {
      type: "pie",
      data: {
        labels: Object.keys(data),
        datasets: [
          {
            data: Object.values(data),
            backgroundColor: ["red", "blue", "green", "orange"]
          }
        ]
      }
    });
  }
};
</script>
