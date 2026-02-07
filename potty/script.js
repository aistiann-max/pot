<script>
  const trickBtn = document.getElementById('trickBtn');

  trickBtn.addEventListener('mousemove', () => {
    // Get window size
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // Get button size
    const btnWidth = trickBtn.offsetWidth;
    const btnHeight = trickBtn.offsetHeight;

    // Random position but keep it inside screen
    const x = Math.random() * (windowWidth - btnWidth - 20);  // 20px margin
    const y = Math.random() * (windowHeight - btnHeight - 20);

    trickBtn.style.position = 'absolute';
    trickBtn.style.left = x + 'px';
    trickBtn.style.top = y + 'px';
  });
</script>
