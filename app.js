// Initialize Chart.js configuration
const ctx = document.getElementById('expenseChart').getContext('2d');

const expenseChart = new Chart(ctx, {
    type: 'line', // Line graph representation
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Monthly Spending ($)',
            data: [1100, 1450, 900, 1300, 1250, 1600],
            backgroundColor: 'rgba(56, 189, 248, 0.2)',
            borderColor: 'rgba(56, 189, 248, 1)',
            borderWidth: 3,
            tension: 0.3, // Curve smoothing
            fill: true
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { labels: { color: '#f8fafc' } }
        },
        scales: {
            y: { grid: { color: '#334155' }, ticks: { color: '#f8fafc' } },
            x: { grid: { color: '#334155' }, ticks: { color: '#f8fafc' } }
        }
    }
});

// Interactive action for user simulation
document.getElementById('addTransactionBtn').addEventListener('click', () => {
    const description = prompt("Enter item description:");
    const amount = prompt("Enter value amount (e.g., -50 or +100):");

    if (description && amount) {
        const list = document.getElementById('transactionList');
        const listItem = document.createElement('li');
        
        const isExpense = amount.startsWith('-');
        const colorClass = isExpense ? 'text-danger' : 'text-success';
        
        listItem.innerHTML = `<span>${description}</span> <span class="${colorClass}">${amount}</span>`;
        list.prepend(listItem);
    }
});