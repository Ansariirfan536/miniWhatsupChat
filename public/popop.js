document.addEventListener('DOMContentLoaded', function() {
    let deleteForm = document.getElementById('deleteForm');
    if (deleteForm) {
        deleteForm.addEventListener('submit', function(event) {
            if (!confirm(' ⚠ Are you sure you want to delete this chat?')) {
                event.preventDefault();
            }
        });
    }
});
