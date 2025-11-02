<?php ob_start(); ?>
<main class="max-w-5xl mx-auto">
  <div class="flex justify-between items-center mb-5">
    <h1 class="text-2xl font-semibold">Task list</h1>
    <button id="openModal" class="p-2 rounded-full bg-white hover:bg-slate-200">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    </button>
  </div>

  <!-- Task list container -->
  <ul id="toDoList" class="space-y-3">
  </ul>

  <h1 class="text-2xl mt-10 font-semibold">Done</h1>
  <ul id="doneList" class="space-y-3">
  </ul>
</main>

<div id="modal" class="fixed inset-0  bg-black/80 flex justify-center items-center hidden ">
  <div class="bg-white p-6 rounded-2xl shadow-2xl w-100">
    <div class="flex justify-center items-center">
      <h2 class="text-1xl font-bold mb-5">Tambah To Do List</h2>
    </div>
    <form id="addItemForm">
      <div class="flex flex-col mb-3">
        <label for="judul">Judul</label>
        <input type="text" id="judul" name="judul" class="p-2 border rounded">
        <p id="validasi-judul" class="text-sm text-red-500 hidden"></p>
      </div>
      <div class="flex flex-col mb-3">
        <label for="Deskripsi">Deskripsi</label>
        <textarea name="deskripsi" id="Deskripsi" class="p-1 border rounded"></textarea>
        <p id="validasi-deskripsi" class="text-sm text-red-500 hidden"></p>
      </div>
      <p class="mt-5">Prioritas</p>
        <p id="validasi-prioritas" class="text-sm text-red-500 hidden"></p>
      <div class="flex gap-5 mb-9">
        <label for="Easy" class="flex items-center gap-1.5">
          <input id="Easy" type="radio" name="prioritas" value="Easy">
          Easy
        </label>
        <label for="Medium" class="flex items-center gap-1.5">
          <input id="Medium" type="radio" name="prioritas" value="Medium">
          Medium
        </label>
        <label for="Hard" class="flex items-center gap-1.5">
          <input id="Hard" type="radio" name="prioritas" value="Hard">
          Hard
        </label>
      </div>
      <div class="flex justify-between items-center">
        <button type="button" id="closeModal" class="ml-2 px-4 py-2 rounded border cursor-pointer hover:bg-slate-100">Batal</button>
        <button type="submit" class="bg-green-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-green-500/80">Simpan</button>
      </div>
    </form>
  </div>
</div>

<?php $content = ob_get_clean();
include '../app/views/layout/main.php'; ?>