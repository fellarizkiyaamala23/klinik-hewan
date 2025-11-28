/**
 * Menangani saat form disubmit, menambahkan entri baru ke tabel, dan menampilkan pesan.
 * @param {Event} event - Event submit.
 * @example
 * document.getElementById('mainForm').addEventListener('submit', function(event) {
 *   event.preventDefault();
 *   addEntry();
 *   alert('Data berhasil disimpan!');
 * });
 */
document.getElementById('mainForm').addEventListener('submit', function(event) {
    event.preventDefault();
    addEntry();
    alert('Data berhasil disimpan!');
    saveToLocalStorage();
});

/**
 * Mereset form ketika tombol cancel diklik dan menampilkan pesan.
 * @example
 * document.getElementById('cancelButton').addEventListener('click', function() {
 *   document.getElementById('mainForm').reset();
 *   alert('Form berhasil direset!');
 * });
 */
document.getElementById('cancelBtn').addEventListener('click', function() {
    document.getElementById('mainForm').reset();
    alert('Form berhasil direset!');
});

/**
 * Menambahkan entri baru ke tabel.
 * @example
 * addEntry();
 */
function addEntry() {
    let namaPemilik = document.getElementById('namaPemilik').value;
    let nomorTlp = document.getElementById('nomorTlp').value;
    let namaHewan = document.getElementById('namaHewan').value;
    let petType = document.getElementById('petType').value;
    let tanggal = document.getElementById('tanggal').value;
    let jenisPerawatan = document.getElementById('jenisPerawatan').value;

    if (namaPemilik === '' || nomorTlp === '' || petType === '' || tanggal === '' || jenisPerawatan === '') {
        alert('Silakan isi kolom yang tersedia !');
        return;
    }

    let table = document.getElementById('ownerTable').getElementsByTagName('tbody')[0];
    if (!table) {
        console.error("Tabel tidak ditemukan");
        return;
    }
    
    let newRow = table.insertRow();

    let cell1 = newRow.insertCell(0);
    let cell2 = newRow.insertCell(1);
    let cell3 = newRow.insertCell(2);
    let cell4 = newRow.insertCell(3);
    let cell5 = newRow.insertCell(4);
    let cell6 = newRow.insertCell(5);
    let cell7 = newRow.insertCell(6);

    cell1.innerHTML = namaPemilik;
    cell2.innerHTML = nomorTlp;
    cell3.innerHTML = namaHewan;
    cell4.innerHTML = petType || '-';
    cell5.innerHTML = tanggal;
    cell6.innerHTML = jenisPerawatan;
    cell7.innerHTML = `<div class="button-aksi">
        <button onclick="editRow(this)" class="edit-button"><i class="fas fa-edit"></i></button>
        <button onclick="deleteRow(this)" class="delete-button"><i class="fas fa-trash"></i></button>
    </div>`;

    document.getElementById('mainForm').reset();
    saveToLocalStorage();
}

/**
 * Mengedit baris dalam tabel.
 * @param {HTMLElement} btn - Tombol edit yang diklik.
 * @example
 * editRow(document.querySelector('.edit-button'));
 */
function editRow(btn) {
    let row = btn.parentNode.parentNode.parentNode;
    let cells = row.getElementsByTagName("td");

    document.getElementById('namaPemilik').value = cells[0].innerHTML;
    document.getElementById('nomorTlp').value = cells[1].innerHTML;
    document.getElementById('namaHewan').value = cells[2].innerHTML;
    document.getElementById('petType').value = cells[3].innerHTML;
    document.getElementById('tanggal').value = cells[4].innerHTML;
    document.getElementById('jenisPerawatan').value = cells[5].innerHTML;

    row.parentNode.removeChild(row);
    alert('Data berhasil diubah!');
    saveToLocalStorage();
}

/**
 * Menghapus baris dalam tabel.
 * @param {HTMLElement} btn - Tombol delete yang diklik.
 * @example
 * deleteRow(document.querySelector('.delete-button'));
 */
function deleteRow(btn) {
    let row = btn.parentNode.parentNode.parentNode;
    row.parentNode.removeChild(row);
    alert('Data berhasil dihapus!');
    saveToLocalStorage();
}

/**
 * Mencari teks dalam tabel berdasarkan input pencarian.
 * @param {string} tableId - ID tabel yang akan dicari.
 * @param {string} inputId - ID input pencarian.
 * @example
 * searchTable('ownerTable', 'searchOwner');
 */
function searchTable(tableId, inputId) {
    let input, filter, table, tr, td, i, j, txtValue, match;
    input = document.getElementById(inputId);
    filter = input.value.toUpperCase();
    table = document.getElementById(tableId);
    tr = table.getElementsByTagName("tr");

    for (i = 1; i < tr.length; i++) { 
        tr[i].style.display = "none"; 
        td = tr[i].getElementsByTagName("td");
        for (j = 0; j < td.length; j++) {
            if (td[j]) {
                txtValue = td[j].textContent || td[j].innerText;
                if (txtValue.toUpperCase().indexOf(filter) > -1) {
                    tr[i].style.display = ""; 
                    break; 
                }
            }
        }
    }
}

/**
 * Mengurutkan tabel secara ascending berdasarkan kolom yang dipilih.
 * @param {string} tableId - ID tabel yang akan diurutkan.
 * @param {number} column - Indeks kolom yang akan diurutkan.
 * @example
 * sortTable('ownerTable', 0);
 */
function sortTable(tableId, column) {
    let table, rows, switching, i, x, y, shouldSwitch;
    table = document.getElementById(tableId);
    switching = true;

    while (switching) {
        switching = false;
        rows = table.rows;

        for (i = 1; i < (rows.length - 1); i++) {
            shouldSwitch = false;
            x = rows[i].getElementsByTagName("TD")[column];
            y = rows[i + 1].getElementsByTagName("TD")[column];

            if (x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
                shouldSwitch = true;
                break;
            }
        }
        if (shouldSwitch) {
            rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
            switching = true;
        }
    }
    alert('Tabel berhasil diurutkan!');
}

/**
 * Mengurutkan tabel secara descending berdasarkan kolom yang dipilih.
 * @param {string} tableId - ID tabel yang akan diurutkan.
 * @param {number} column - Indeks kolom yang akan diurutkan.
 * @example
 * sortTableDesc('ownerTable', 0);
 */
function sortTableDesc(tableId, column) {
    let table, rows, switching, i, x, y, shouldSwitch;
    table = document.getElementById(tableId);
    switching = true;

    while (switching) {
        switching = false;
        rows = table.rows;

        for (i = 1; i < (rows.length - 1); i++) {
            shouldSwitch = false;
            x = rows[i].getElementsByTagName("TD")[column];
            y = rows[i + 1].getElementsByTagName("TD")[column];

            if (x.innerHTML.toLowerCase() < y.innerHTML.toLowerCase()) {
                shouldSwitch = true;
                break;
            }
        }
        if (shouldSwitch) {
            rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
            switching = true;
        }
    }
    alert('Tabel berhasil diurutkan!');
}

/**
 * Save table data to LocalStorage.
 * @example
 * saveToLocalStorage();
 */
function saveToLocalStorage() {
    let table = document.getElementById('ownerTable').getElementsByTagName('tbody')[0];
    let rows = table.getElementsByTagName('tr');
    let data = [];

    for (let i = 0; i < rows.length; i++) {
        let cells = rows[i].getElementsByTagName('td');
        let row = {
            namaPemilik: cells[0].innerHTML,
            nomorTlp: cells[1].innerHTML,
            namaHewan: cells[2].innerHTML,
            petType: cells[3].innerHTML,
            tanggal: cells[4].innerHTML,
            jenisPerawatan: cells[5].innerHTML
        };
        data.push(row);
    }

    localStorage.setItem('ownerTableData', JSON.stringify(data));
}

/**
 * Load table data from LocalStorage.
 * @example
 * loadFromLocalStorage();
 */
function loadFromLocalStorage() {
    let data = JSON.parse(localStorage.getItem('ownerTableData'));

    if (data && data.length > 0) {
        let table = document.getElementById('ownerTable').getElementsByTagName('tbody')[0];
        for (let i = 0; i < data.length; i++) {
            let newRow = table.insertRow();
            let cell1 = newRow.insertCell(0);
            let cell2 = newRow.insertCell(1);
            let cell3 = newRow.insertCell(2);
            let cell4 = newRow.insertCell(3);
            let cell5 = newRow.insertCell(4);
            let cell6 = newRow.insertCell(5);
            let cell7 = newRow.insertCell(6);

            cell1.innerHTML = data[i].namaPemilik;
            cell2.innerHTML = data[i].nomorTlp;
            cell3.innerHTML = data[i].namaHewan;
            cell4.innerHTML = data[i].petType;
            cell5.innerHTML = data[i].tanggal;
            cell6.innerHTML = data[i].jenisPerawatan;
            cell7.innerHTML = `<div class="button-aksi">
                <button onclick="editRow(this)" class="edit-button"><i class="fas fa-edit"></i></button>
                <button onclick="deleteRow(this)" class="delete-button"><i class="fas fa-trash"></i></button>
            </div>`;
        }
    }
}

// Load data from LocalStorage when the page loads
window.onload = function() {
    loadFromLocalStorage();
};
