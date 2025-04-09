document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.menu-item.has-children > a')
      .forEach(function(link) {
        link.addEventListener('click', function(event) {
          // Optionally prevent the parent link from navigating right away:
          // event.preventDefault();
          event.preventDefault();
          event.stopPropagation();
          this.parentElement.classList.toggle('open');
        });
      });
  });
  
