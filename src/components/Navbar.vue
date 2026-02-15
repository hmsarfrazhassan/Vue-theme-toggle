<script setup>
import { themeStore } from "../stores/themeStore";
</script>

<template>
  <div class="h-20 bg-green-200 w-full flex justify-between items-center px-10">
    <div class="text-3xl font-semibold text-black">Navbar</div>
    <div>
      <button
        class="h-10 flex justify-center items-center px-3 rounded-md cursor-pointer text-white bg-sky-700 hover:bg-sky-800 active:bg-sky-900"
        @click="themeStore.toggleTheme()"
      >
        Switch theme
      </button>
    </div>
  </div>
</template>
