export function calculateFinancials(inputs) {
  const { employees, marketing, baseExpenses, salaryPerEmployee, initialPrice, priceChange, quantity, cash } = inputs;

  const newPrice = initialPrice * (1 + priceChange / 100);
  const revenue = newPrice * quantity;
  const expenses = baseExpenses + employees * salaryPerEmployee + marketing;
  const profit = revenue - expenses;
  const profitMargin = revenue > 0 ? (profit / revenue) * 100 : 0;
  const burnRate = expenses;
  const runway = burnRate > 0 ? cash / burnRate : 0;

  return { revenue, expenses, profit, profitMargin, burnRate, runway, newPrice };
}
