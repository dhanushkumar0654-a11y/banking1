const app = {
    data: {
        balance: 12450.00,
        transactions: [
            { id: 1, title: 'Netflix Subscription', date: 'Today', amount: -15.00, type: 'debit' },
            { id: 2, title: 'Salary Deposit', date: 'Yesterday', amount: 3500.00, type: 'credit' },
            { id: 3, title: 'Grocery Store', date: 'Yesterday', amount: -64.20, type: 'debit' }
        ]
    },

    init() {
        // Check if logged in (mock)
        // this.renderBalance();
        // this.renderTransactions();
        // this.setupNavigation();
    },

    handleLogin(e) {
        e.preventDefault();
        // Simulate loading
        const btn = e.target.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Signing In...';

        setTimeout(() => {
            document.getElementById('login-view').style.display = 'none';
            document.querySelector('.app-container').style.display = 'flex';

            this.renderBalance();
            this.renderTransactions();
            this.setupNavigation();

            btn.innerText = originalText;
        }, 800);
    },

    renderBalance() {
        const balanceEl = document.querySelector('.balance-card .amount');
        balanceEl.textContent = `$${this.data.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
    },

    renderTransactions() {
        const listEl = document.getElementById('recent-transactions');
        listEl.innerHTML = this.data.transactions.map(t => `
            <li class="transaction-item">
                <div class="trans-info">
                    <strong>${t.title}</strong>
                    <small>${t.date}</small>
                </div>
                <div class="trans-amount ${t.type === 'credit' ? 'positive' : 'negative'}">
                    ${t.type === 'credit' ? '+' : ''}$${Math.abs(t.amount).toFixed(2)}
                </div>
            </li>
        `).join('');
    },

    showTransferModal() {
        document.getElementById('transfer-modal').style.display = 'flex';
    },

    closeModal() {
        document.getElementById('transfer-modal').style.display = 'none';
        // Clear inputs
        document.getElementById('transfer-to').value = '';
        document.getElementById('transfer-amount').value = '';
    },

    handleTransfer(e) {
        e.preventDefault();
        const recipient = document.getElementById('transfer-to').value;
        const amount = parseFloat(document.getElementById('transfer-amount').value);

        if (amount > 0 && amount <= this.data.balance) {
            // Update Data
            this.data.balance -= amount;
            this.data.transactions.unshift({
                id: Date.now(),
                title: `Transfer to ${recipient}`,
                date: 'Just Now',
                amount: -amount,
                type: 'debit'
            });

            // Re-render
            this.renderBalance();
            this.renderTransactions();
            this.closeModal();

            alert(`Successfully sent $${amount} to ${recipient}`);
        } else {
            alert('Invalid amount or insufficient funds.');
        }
    },

    setupNavigation() {
        const links = document.querySelectorAll('.nav-links li');
        links.forEach(link => {
            link.addEventListener('click', () => {
                // Remove active class
                document.querySelectorAll('.nav-links li').forEach(l => l.classList.remove('active'));
                document.querySelectorAll('.page-view').forEach(p => p.style.display = 'none');

                // Add active to clicked
                link.classList.add('active');
                const pageId = link.getAttribute('data-page');
                const page = document.getElementById(pageId);
                if (page) {
                    page.style.display = 'block';
                    if (pageId === 'dashboard') page.style.display = 'grid'; // Maintain grid layout
                }
            });
        });
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
