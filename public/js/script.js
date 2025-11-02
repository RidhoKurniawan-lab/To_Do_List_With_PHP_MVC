document.addEventListener("DOMContentLoaded", initApp); // load init supaya di load setelah html siap!

function initApp() {
    const form = document.getElementById("addItemForm");// mengambil element form 
    autoDelete();

    setInterval(autoDelete, 60 * 60 * 1000);
    loadItems(); // load fungsi realod items dengan ajax 
    modal();

    form.addEventListener('submit', (e) => { // inisialisasi event submit form
        e.preventDefault(); // mencegah realod
        submit(form); // memanggil fungsi submit yang berisi validasi
    });


}

function modal() {
    const openModal = document.getElementById('openModal');
    const closeModal = document.getElementById('closeModal');
    const Modal = document.getElementById('modal');

    if (openModal && Modal) {
      openModal.addEventListener("click", () => {
          Modal.classList.remove("hidden");
      });
    }
    if (openModal && Modal) {
    closeModal.addEventListener('click', () => {
      Modal.classList.add("hidden");
    });
  }
}

function submit(form) { // menerima parameter

    let isValid = true; // 

    const fields = ['judul', 'deskripsi', 'prioritas']; // array

    fields.forEach(field => { // pengulangan
        const input = form.elements[field]; // mengambil tiap element input
        if (!input) return; // kalau input nya tidak ada maka di break di sini

        if (input instanceof RadioNodeList) { // pengecekan apakah di dalam const input ada turunan dari radionodelist
            input.forEach(radio => { // jika terbukti ada kumpulan radio maka bakal di loop
                radio.addEventListener("change", () =>{ // kalau ada perubahan di radio?
                    errorMessage(field, "", "hidden"); // fungsi message
                });
            });
        }else{ // jika tidak ada element radio, maka sisanya adalah input dan textarea
            input.addEventListener('input', () => { // beri event pada input
                if (input.value.trim() !== "") { // jika value nya kosong 
                    errorMessage(field, "", "hidden") // hilangkan alern
                }
            });
        }
    });

    fields.forEach(field => { // loop array lagi 
        const input = form.elements[field]; // ambil elamentnya 
        if(!input) return; // kalau input kosong maka hentikan

        if (input.type === "radio") { // jika input type nya adalah radio
            
            const checked = form.querySelector(`input[name="${field}"]:checked`); // ambil  radio  yang ada attribut checked
            if (!checked) { // kalau tidak checked maka 
                isValid = false; // isi isValid dengan false 
                errorMessage(field, `${field} wajib diisi!`); // tampilkan alern
            }else{
                errorMessage(field, "", "hidden"); // jika checked maka hidden alern
            }
        }else{ // jika input nya adalan selain radio maka pasti input 
            if (input.value.trim() === "") { // jika input kosong 
                isValid = false; // // isi isValid dengan false 
                errorMessage(field, `${field} wajib diisi!`); // tampilkan alern nya
            }else{
                errorMessage(field, "", "hidden") // jika tidak ada isi nya  maka hidden alern nya 
            }
        }
    });
    if (isValid) { // jika value isValid = true maka  
        const formData = new FormData(form); // buat object baru FormData yg isi value nya adalah form (input,textarea,radio dll) buat di dalam variabrel baru yaitu formData
        tambahItem(formData, form); // panggil fuctions tambahItem dengan parameter formData
    }
}

function errorMessage(fieldId, message = "", display = null) { // buat funsi errorMessage dengan parameter 
    const msg = document.getElementById(`validasi-${fieldId}`);
    if (!msg) return;

    if(display !== null){
        if (display === "hidden"){
            msg.classList.add("hidden");
        }
    }else{
        msg.classList.remove("hidden");
        }
    msg.textContent = message;
}

async function tambahItem(formData, form) {
    try {
        const response = await fetch("Home/add_Item", {
            method: "POST",
            body: formData
        });
        if (!response.ok) {
        const text = await response.text();
        throw new Error(`HTTP ${response.status} - ${response.statusText}\n${text}`);
        }

        const data = await response.json();

        if(data.status !== "success"){
            alert("Terjadi Kesalahan Saat Menambahkan Data");
        }
        
        loadItems();
        form.reset();
        const Modal = document.getElementById('modal');
        if (openModal && Modal) {
        Modal.classList.add("hidden");
  }

        
    } catch (error) {
        console.log("Error:", error.message);
        
    }
}

function update_checkbox(checkboxs) {
    checkboxs.forEach(checkbox => {
        checkbox.addEventListener('change', async () => {
            const id = checkbox.dataset.id;
            const status = checkbox.checked ? 1 : 0;
            const input = document.querySelector(`.task-checkbox[data-id='${id}']`);
            const item = input.closest('.item-list');
            const judul = item.querySelector('.task-text');
            const deskripsi = item.querySelector('.task-deskripsi');
            const toDoList = document.getElementById('toDoList');
            const doneList = document.getElementById('doneList');

            checkbox.disabled = true;
            try {
                const response = await fetch("Home/update_is_done", {
                    method: 'POST',
                    headers: {"Content-Type" : "application/json; charset=utf-8"},
                    body: JSON.stringify({id: id, status: status})
                });                
                
                const result = await response.json();

                if (result.success) {
                    item.classList.add('opacity-0', 'translate-y-2', 'scale-95');
                    const target = item.parentElement.id === 'toDoList' ? doneList : toDoList;
                    item.addEventListener('transitionend', (e) => {
                        if (e.propertyName === 'opacity') {
                            target.appendChild(item);
                            item.classList.remove('opacity-0', 'translate-y-2', 'scale-95');
                            checkbox.disabled = false;
                            if(target == doneList){
                                disabledCard(judul, deskripsi, item, input, true);
                            }else{
                                disabledCard(judul, deskripsi, item, input);
                            }
                            textEmpty();
                        }
                    });
                }else{
                    alert("Gagal Update");
                }
            } catch (error) {
                console.log(error);
            }
        });
    });
}

async function autoDelete() {
    try {
        const response = await fetch('Home/delete_item');
        const result = await response.json();
        if (result.success) {
            loadItems();
        }
    } catch (error) {
        console.log(error);
    }
}

function disabledCard(judul, deskripsi, item, input, disable = false) {
    if (!disable) {
        judul.classList.remove("line-through");
        deskripsi.classList.remove("line-through");
        item.classList.remove("bg-slate-100");
        item.classList.add("bg-white");
        input.classList.add("accent-gray-300");
    }else{
        judul.classList.add("line-through");
        deskripsi.classList.add("line-through");
        item.classList.remove("bg-white");
        item.classList.add("bg-slate-100");
        input.classList.add("accent-gray-300");
    }
}

function alernEmptyLi(parent, text, disable = false) {
    const emptyText = document.createElement('h2');
    const divEmptyText = document.createElement('div');
    divEmptyText.classList.add('flex', 'items-center', 'justify-center');
    emptyText.classList.add('text-gray-500', 'text-lg', 'my-5')
    emptyText.textContent = text;
    if(disable){
        const alernClass = parent.querySelector('.empty-alert');
        if(alernClass) alernClass.remove();
        return;
    }
    divEmptyText.classList.add('empty-alert');
    divEmptyText.appendChild(emptyText);
    parent.appendChild(divEmptyText);

}

function textEmpty() {
    const ul = document.querySelectorAll('ul');
            ul.forEach(item => {
                const items = item.children;
                if (items.length === 0) {
                    alernEmptyLi(item, `List ${item.id === 'toDoList' ? 'To Do' : 'yang Selesai '} Kosong ${item.id === 'toDoList' ? 'Silahkan Tambah To Do' : ' '}`);
                }else{
                    alernEmptyLi(item, ' ', true);
                }
            });
}

async function loadItems() {
    const response = await fetch("Home/get_items");
        const data = await response.json();
            let toDolist = document.getElementById('toDoList');
            let donelist = document.getElementById('doneList');
            toDolist.innerHTML = "";
            donelist.innerHTML = "";

            const listTamplate = (item) => `
            <li class="item-list flex items-start gap-4 p-3 rounded-lg ${item.is_done == 1 ? 'bg-slate-100' : 'bg-white'} shadow-sm border border-transparent hover:border-slate-100 transition-all duration-300 ease-in-out transform">
                <label class="flex items-start gap-3 w-full cursor-pointer">
                    <input type="checkbox" class="task-checkbox mt-1 w-5 h-5  ${item.is_done == 1 ? 'accent-gray-300' : ' '}" data-id="${item.id}"
                    ${item.is_done == 1 ? 'checked' : ' '} />
                    <div class="flex-1">
                    <div class="flex items-center justify-between">
                        <p class="task-text text-base font-medium text-slate-800 transition ${item.is_done == 1 ? 'line-through' : ' '}">
                        ${item.judul}
                        </p>
                        <span class="text-xs px-2 py-1 rounded-full 
                        ${item.level === "Hard" ? 'bg-red-100 text-red-800' :
                            item.level === "Medium" ? 'bg-yellow-100 text-yellow-800':
                            'bg-green-100 text-green-800'
                        }
                            bg-blue-100 text-blue-800">${item.level}</span>
                    </div>
                    <p class="task-deskripsi mt-1 text-sm text-slate-500 ${item.is_done == 1 ? 'line-through' : ' '}">${item.deskripsi}</p>
                    </div>
                </label>
            </li>
            `;

            data.filter(item => item.is_done === 0).forEach(item => {
                toDolist.innerHTML += listTamplate(item);
            });
            data.filter(item => item.is_done === 1).forEach(item => {
                donelist.innerHTML += listTamplate(item, true);
            });
            const checkboxs = document.querySelectorAll(".task-checkbox");
            update_checkbox(checkboxs);

            textEmpty();
}