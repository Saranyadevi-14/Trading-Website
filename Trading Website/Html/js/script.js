function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("active");
}

 const tabs = document.querySelectorAll('.tab');
    const cards = document.querySelectorAll('.cards');
    const highlight = document.querySelector('.tab-highlight');

    function moveHighlight(tab) {
      const index = Array.from(tabs).indexOf(tab);
      const width = tab.offsetWidth;
      const left = tab.offsetLeft;
      highlight.style.width = width + "px";
      highlight.style.left = left + "px";
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        cards.forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.target).classList.add('active');
        moveHighlight(tab);
      });
    });

    // Initial position
    moveHighlight(document.querySelector('.tab.active'));