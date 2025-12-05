const left = document.querySelector('.left'); // grabbing the left panel
const right = document.querySelector('.right'); // grabbing the right panel
const container = document.querySelector('.container'); // main wrapper we apply classes to

left.addEventListener('mouseenter', function(){ // when hovering over the left side
    container.classList.add('hover-left'); // expand left, shrink right
})
left.addEventListener('mouseleave', function(){ // when leaving the left side
    container.classList.remove('hover-left'); // reset layout back to normal
})

right.addEventListener('mouseenter', function(){ // same idea but for the right side
    container.classList.add('hover-right'); // expand right, shrink left
})
right.addEventListener('mouseleave', function(){ // when leaving the right side
    container.classList.remove('hover-right'); // reset
})
