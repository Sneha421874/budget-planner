<template>
  <AddExpense />
  <ExpenseList />
  <ExpenseChart />
</template>

<script>
import AddExpense from "./components/AddExpense.vue";
import ExpenseList from "./components/ExpenseList.vue";
import ExpenseChart from "./components/ExpenseChart.vue";

export default {
  components: {
    AddExpense,
    ExpenseList,
    ExpenseChart
  }
};
</script>
