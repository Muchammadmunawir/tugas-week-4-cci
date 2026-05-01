document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    // Fungsi untuk menambahkan tugas
    function addTask() {
        const taskText = taskInput.value.trim();
        
        if (taskText !== '') {
            // Membuat elemen list (li)
            const li = document.createElement('li');
            li.textContent = taskText;

            // Membuat tombol hapus
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Hapus';
            deleteBtn.className = 'delete-btn';
            
            // Event listener untuk menghapus tugas
            deleteBtn.onclick = function(e) {
                e.stopPropagation(); // Mencegah memicu klik pada 'li'
                taskList.removeChild(li);
            };

            // Event listener untuk menandai tugas selesai
            li.onclick = function() {
                li.classList.toggle('completed');
            };

            // Menyatukan tombol hapus ke dalam list, lalu memasukkan list ke ul
            li.appendChild(deleteBtn);
            taskList.appendChild(li);

            // Mengosongkan input setelah ditambah
            taskInput.value = '';
        } else {
            alert('Silakan tulis tugas terlebih dahulu!');
        }
    }

    // Menjalankan addTask saat tombol Tambah diklik
    addBtn.addEventListener('click', addTask);

    // Menjalankan addTask saat menekan tombol "Enter" di keyboard
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
}); 