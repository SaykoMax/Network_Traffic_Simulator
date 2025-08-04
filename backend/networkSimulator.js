const links = [
  { from: 'A', to: 'B', capacity: 80 },
  { from: 'A', to: 'C', capacity: 100 },
  { from: 'B', to: 'D', capacity: 70 },
  { from: 'C', to: 'D', capacity: 90 },
  { from: 'C', to: 'E', capacity: 100 },
  { from: 'D', to: 'E', capacity: 60 }
];

function simulateStep(io) {
  const simulatedLinks = links.map(link => ({
    ...link,
    load: Math.floor(Math.random() * link.capacity),  // Random load
    queue: Math.floor(Math.random() * 20)              // Random queue length
  }));
  io.emit('network-stats', { links: simulatedLinks });
}

module.exports = { simulateStep };
