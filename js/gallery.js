document.addEventListener('DOMContentLoaded', () => {
  const imagePairs = {
    1: {
      before: 'assets/gallery/before1.gif',
      after: 'assets/gallery/after1.gif'
    },
    2: {
      before: 'assets/gallery/before2.gif',
      after: 'assets/gallery/after2.gif'
    },
    3: {
      before: 'assets/gallery/before3.jpg',
      after: 'assets/gallery/after3.jpg'
    },
    4: {
      before: 'assets/gallery/before4.jpg',
      after: 'assets/gallery/after4.jpg'
    },
    5: {
      before: 'assets/gallery/before5.jpg',
      after: 'assets/gallery/after5.jpg'
    }
  };

  const modal = document.getElementById('ba-modal');
  const closeBtn = modal.querySelector('.ba-close');
  const wrapper = modal.querySelector('.twentytwenty-wrapper');

  // Set click listeners
  document.querySelectorAll('.thumbnail').forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
      const pairId = thumbnail.getAttribute('data-pair');
      const images = imagePairs[pairId];

      // Set image comparison content
      wrapper.innerHTML = `
        <img src="${images.before}" alt="Before">
        <img src="${images.after}" alt="After">
      `;

      // Initialize plugin after DOM updates
      setTimeout(() => {
        $(wrapper).twentytwenty({ default_offset_pct: 0.5 });
      }, 100);
      

      // Show modal
      modal.classList.remove('hidden');
    });
  });

  // Close modal
  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    wrapper.innerHTML = ''; // clear contents
  });
});
