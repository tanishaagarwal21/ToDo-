$('input').on('keypress', function(e) { 
    //console.log(e);

    if (e.which=== 13) {
        const todoText = $(this).val();
        //console.log(todoText);
        $('#list').append(`<li> <span>* </span>${todoText} </li>`);
        $(this).val(''); // Clear the input field  

         // Enter key
    }

});

//mark completed
$('ul').on('click', 'li', function() {
    $(this).toggleClass('completed');
});


//delete todo
$('ul').on('click', function() {
    e.stopPropagation();
    $(this).parent().fadeOut(600, function() {
        $(this).remove();
})

})

// toggle input field
$('#plus').on('click', function() {
    $('input').fadeToggle();
});
