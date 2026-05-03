let daftarTugas = JSON.parse(localStorage.getItem('simpanan_tugas_karyawan')) || [];
let tabAktif = 'todo';

window.onload = function() {
    setWaktu();
    const hariIni = new Date().toISOString().split('T')[0];
    document.getElementById('task-deadline').value = hariIni;
    tampilkanTugas();
};

function setWaktu() {
    const sekarang = new Date();
    const daftarHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const daftarBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    document.getElementById('current-day').innerText = daftarHari[sekarang.getDay()];
    document.getElementById('current-date').innerText = sekarang.getDate() + ' ' + daftarBulan[sekarang.getMonth()] + ' ' + sekarang.getFullYear();
}

function simpanData() {
    localStorage.setItem('simpanan_tugas_karyawan', JSON.stringify(daftarTugas));
}

function gantiTab(namaTab) {
    tabAktif = namaTab;
    document.getElementById('tab-todo').classList.toggle('active', namaTab === 'todo');
    document.getElementById('tab-done').classList.toggle('active', namaTab === 'done');
    tampilkanTugas();
}

function tambahTugas() {
    const teksTugas = document.getElementById('task-input').value;
    const prioritas = document.getElementById('task-priority').value;
    const deadline = document.getElementById('task-deadline').value;

    if (teksTugas === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    const tugasBaru = {
        id: Date.now(),
        teks: teksTugas,
        prioritas: prioritas,
        deadline: deadline,
        status: 'todo',
        tanggalDibuat: new Date().toLocaleDateString('id-ID')
    };

    daftarTugas.push(tugasBaru);
    document.getElementById('task-input').value = "";
    simpanData();
    tampilkanTugas();
}

function tampilkanTugas() {
    const wadahList = document.getElementById('task-container');
    wadahList.innerHTML = "";

    const tugasTerfilter = daftarTugas.filter(function(t) {
        return t.status === tabAktif;
    });

    if (tugasTerfilter.length === 0) {
        // https://heroicons.com/ 
        // https://heroicons.com/ 
        // buka https://heroicons.com/ 
        wadahList.innerHTML = '<div class="empty-state"><svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg><p>Tidak ada tugas.</p></div>';
    } else {
        tugasTerfilter.forEach(function(tugas) {
            const tglSekarang = new Date().toISOString().split('T')[0];
            const apakahTerlambat = tugas.deadline < tglSekarang && tugas.status === 'todo';
            
            const kartu = document.createElement('div');
            kartu.className = 'task-card priority-' + tugas.prioritas.toLowerCase();
            
            kartu.innerHTML = `
                <div class="checkbox-container">
                    <input type="checkbox" ${tugas.status === 'done' ? 'checked' : ''} onchange="pindahStatus(${tugas.id})" class="task-checkbox">
                </div>
                <div class="task-content">
                    <div class="task-header">
                        <span class="priority-tag tag-${tugas.prioritas.toLowerCase()}">${tugas.prioritas}</span>
                        <span class="created-at">${tugas.tanggalDibuat}</span>
                    </div>
                    <p class="task-text ${tugas.status === 'done' ? 'completed' : ''}">${tugas.teks}</p>
                    <div class="task-footer">
                        <div class="deadline-info ${apakahTerlambat ? 'overdue' : ''}">
                            <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            <span>${tugas.deadline} ${apakahTerlambat ? '(LATE)' : ''}</span>
                        </div>
                        <button onclick="hapusSatuTugas(${tugas.id})" class="btn-delete">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                </div>
            `;
            wadahList.appendChild(kartu);
        });
    }

    const jumlahTodo = daftarTugas.filter(function(t) { return t.status === 'todo'; }).length;
    document.getElementById('task-count').innerText = jumlahTodo + " Tugas Tersisa";
}

function pindahStatus(idTugas) {
    for (let i = 0; i < daftarTugas.length; i++) {
        if (daftarTugas[i].id === idTugas) {
            if (daftarTugas[i].status === 'todo') {
                daftarTugas[i].status = 'done';
            } else {
                daftarTugas[i].status = 'todo';
            }
            break;
        }
    }
    simpanData();
    tampilkanTugas();
}

function hapusSatuTugas(idTugas) {
    daftarTugas = daftarTugas.filter(function(t) {
        return t.id !== idTugas;
    });
    simpanData();
    tampilkanTugas();
}

function konfirmasiHapusSemua() {
    if (daftarTugas.length === 0) return;
    document.getElementById('modal-message').innerText = "Apakah Anda yakin ingin menghapus semua tugas?";
    document.getElementById('modal-confirm-btn').onclick = function() {
        daftarTugas = [];
        simpanData();
        tampilkanTugas();
        tutupModal();
    };
    document.getElementById('modal-container').classList.add('active');
}

function tutupModal() {
    document.getElementById('modal-container').classList.remove('active');
}