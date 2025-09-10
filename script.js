
  // Typewriter effect for Hero Badge
  document.addEventListener("DOMContentLoaded", () => {
    const badge = document.querySelector(".badge");
    const text = "🚀 Next-Gen Library Management";
    let index = 0;

    function typeWriter() {
      if (index < text.length) {
        badge.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100); // Adjust speed here
      }
    }

    badge.textContent = "";
    typeWriter();
  });

  // Animated Stats Counter
  const stats = document.querySelectorAll(".stat-box h3");
  
  stats.forEach(stat => {
    let target = parseInt(stat.textContent.replace(/\D/g, "")); // Remove non-numbers
    let count = 0;
    let speed = 50; // ms between increments

    function updateCount() {
      if (count < target) {
        count += Math.ceil(target / 100); // Increment
        if(count > target) count = target;
        stat.textContent = stat.textContent.includes('+') ? count + '+' : count;
        setTimeout(updateCount, speed);
      }
    }
    updateCount();
  });