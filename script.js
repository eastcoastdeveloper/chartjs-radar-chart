const ctx = document.getElementById('myRadarChart').getContext('2d');

new Chart(ctx, {
  type: 'radar',
  data: {
    labels: [
      'Speed',
      'Reliability',
      'Comfort',
      'Safety',
      'Efficiency',
      'Style',
    ],
    datasets: [
      {
        label: 'Car A',
        data: [65, 80, 70, 90, 85, 60],
        fill: true,
        backgroundColor: 'rgba(110,168,254,0.30)',
        borderColor: 'rgba(110,168,254,1)',
        pointBackgroundColor: 'rgba(110,168,254,1)',
      },
      {
        label: 'Car B',
        data: [75, 70, 80, 85, 80, 75],
        fill: true,
        backgroundColor: 'rgba(97,243,243,0.30)',
        borderColor: 'rgba(97,243,243,1)',
        pointBackgroundColor: 'rgba(97,243,243,1)',
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false, // <- key line
    scales: {
      r: {
        angleLines: { color: 'rgba(200,200,200,0.15)' },
        grid: { color: 'rgba(200,200,200,0.15)' },
        pointLabels: { color: '#e8eef6', font: { size: 14 } },
        ticks: { color: '#9aa4b2', backdropColor: 'transparent' },
      },
    },
    plugins: {
      legend: { labels: { color: '#e8eef6', font: { weight: 'bold' } } },
    },
  },
});
