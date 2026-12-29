$(document).ready(function(){
  let slideCount = $('.LP-slides .LP-slide').length;
  let currentIndex = 0;
  let slidesToShow = 3; // Default number of slides to show (was 4)

  // Function to update slidesToShow based on browser width
  function updateSlidesToShow() {
      if ($(window).width() <= 991) {
          slidesToShow = 1; // Change number of slides to show on mobile
      } else {
          slidesToShow = 3; // Revert back to default for larger screens  (was 4)
      }
  }

  // Initial setup
  updateSlidesToShow();
  let dotCount = 10; // Adjust dot count
  
  $('.LP-slides').css('width', (100 / slidesToShow * slideCount) + '%');
  $('.LP-slide').css('width', (100 / slideCount) + '%');
  
  $('.LP-slider').append('<div class="LP-prev">&#10094;</div><div class="LP-next">&#10095;</div>');
  
  // Create dot navigation
  for (let i = 0; i < dotCount; i++) { // Use dotCount
    $('.LP-dot-navigation').append('<span class="LP-dot"></span>');
  }
  
  $('.LP-dot-navigation .LP-dot').eq(currentIndex).addClass('active');
  
  $('.LP-next').click(function(){
    if(currentIndex < slideCount - slidesToShow) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateSlider();
  });
  
  $('.LP-prev').click(function(){
    if(currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = slideCount - slidesToShow;
    }
    updateSlider();
  });
  
  $('.LP-dot-navigation .LP-dot').click(function(){
    currentIndex = $(this).index();
    updateSlider();
  });
  
  function updateSlider() {
    $('.LP-slides').css('transform', 'translateX(' + (-100 / slideCount * currentIndex) + '%)');
    $('.LP-dot-navigation .LP-dot').removeClass('active');
    $('.LP-dot-navigation .LP-dot').eq(currentIndex).addClass('active');
  }

  // Update slidesToShow on window resize
  $(window).resize(function() {
      updateSlidesToShow();
      dotCount = slideCount - slidesToShow + 1; // Recalculate dot count
      updateSlider();
  });
});
