let nav_links = document.querySelectorAll('.nav-link');

nav_links.forEach(link => {
    link.addEventListener('click', function() {
        nav_links.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

let products=[
    { name: 'مصابيح LED', price: 120, stock: 420 },
    { name: 'حماية الطلاء', price: 80, stock: 185 },
    { name: 'إطارات', price: 200, stock: 112 }
];

function calculateTotalValue( pro) {
  let maxproduct=100;
    let totalValue = products.length;
    return (( totalValue/maxproduct)*100+"%");
}
document.getElementById('totalProduct').textContent = calculateTotalValue(products);
 


/* ── Donut Chart ── */
new Chart(document.getElementById('donutChart'), {
  type: 'doughnut',
  data: {
    labels: ['مصابيح LED', 'حماية الطلاء', 'إطارات'],
    datasets: [{
      data: [420, 185, 112],
      backgroundColor: ['#6c8ebf', '#e88a6a', '#7a7a8c'],
      borderColor: '#1e293b',
      borderWidth: 3,
      hoverOffset: 6
    }]
  },
  options: {
    cutout: '72%',
    plugins: { legend: { display: false }, tooltip: { rtl: true } },
    animation: { animateRotate: true, duration: 900 }
  }
});

/* ── Bar Chart Data ── */
const months  = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const years   = ['2020','2021','2022','2023','2024'];

const monthlyData = {
  labels: months,
  datasets: [
    {
      label: 'العام الحالي',
      data: [90,110,75,140,95,160,125,115,85,130,105,150],
      backgroundColor: '#3b82f6',
      borderRadius: 4,
      borderSkipped: false
    },
    {
      label: 'العام السابق',
      data: [60,80,55,100,70,120,90,85,65,95,75,110],
      backgroundColor: '#1e3a5f',
      borderRadius: 4,
      borderSkipped: false
    }
  ]
};

const yearlyData = {
  labels: years,
  datasets: [
    {
      label: 'إجمالي المبيعات',
      data: [980, 1150, 1340, 1520, 1730],
      backgroundColor: '#3b82f6',
      borderRadius: 6,
      borderSkipped: false
    }
  ]
};

const barCtx = document.getElementById('barChart').getContext('2d');
const barChart = new Chart(barCtx, {
  type: 'bar',
  data: monthlyData,
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#94a3b8', font: { family: 'Cairo', size: 12 }, padding: 16 }
      },
      tooltip: { rtl: true }
    },
    scales: {
      x: {
        ticks: { color: '#64748b', font: { family: 'Cairo', size: 11 } },
        grid: { color: '#1e3a5f55' }
      },
      y: {
        ticks: { color: '#64748b', font: { family: 'Cairo', size: 11 } },
        grid: { color: '#1e3a5f55' },
        border: { dash: [4,4] }
      }
    }
  }
});

function switchView(view) {
  if (view === 'monthly') {
    barChart.data = monthlyData;
    document.getElementById('btnMonthly').className = 'btn btn-primary';
    document.getElementById('btnYearly').className  = 'btn btn-outline-secondary';
  } else {
    barChart.data = yearlyData;
    document.getElementById('btnYearly').className  = 'btn btn-primary';
    document.getElementById('btnMonthly').className = 'btn btn-outline-secondary';
  }
  barChart.update();
}
