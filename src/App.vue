<script setup>
import { ref, onMounted } from "vue";
import fetchNui from "@utils/fetchNui";
import registerTheme from "@utils/registerTheme";
import { theme } from "@stores/theme";
import { useNuiEvent } from "@composables/useNuiEvent";
import { useKeyboard } from "@composables/useKeyboard";
import Circle from "@icons/Circle.vue";

const open = ref(false);
const valid = ref(false);
const options = ref([]);

useNuiEvent("Open", () => {
  open.value = true;
});

useNuiEvent("Close", () => {
  open.value = false;
  options.value = [];
  valid.value = false;
});

useNuiEvent("Left", () => {
  options.value = [];
  valid.value = false;
});

useNuiEvent("Valid", (payload) => {
  options.value = payload;
  valid.value = true;
});

useKeyboard("Escape", () => {
  if (open.value) {
    fetchNui("Close");
    open.value = false;
    options.value = [];
    valid.value = false;
  }
});

function select(index) {
  const option = options.value[index];
  if (!option) return;
  fetchNui("Select", {
    event: option.event,
    tunnel: option.tunnel,
    service: option.service,
  });
  open.value = false;
  valid.value = false;
}

function optionHtml(option) {
  return option.legend
    ? `<strong>${option.label}</strong><br/><span class="text-xs text-white/60">${option.legend}</span>`
    : option.label;
}

onMounted(() => {
  registerTheme({
    main: {
      rgb: true,
      fromTo: true,
      hover: true,
      grayscaleCheck: true,
      default: "#5865f2",
    },
    mainText: { rgb: true, default: "#ffffff" },
  });
});
</script>

<template>
  <div class="size-full flex items-center justify-center">
    <div class="relative">
      <Transition name="fade">
        <div v-if="open" class="!duration-150">
          <div
            :class="[
              'absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 transition-opacity',
              valid ? 'opacity-0' : 'opacity-100',
            ]"
          >
            <Circle class="w-4 h-4 drop-shadow-light" />
          </div>
          <div
            :class="[
              'absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 transition-opacity',
              valid ? 'opacity-100' : 'opacity-0',
            ]"
          >
            <Circle
              :class="[
                'w-4 h-4 drop-shadow-light',
                theme.grayscale ? 'text-neutral-300' : 'text-main',
              ]"
            />
          </div>
        </div>
      </Transition>

      <Transition name="fade" appear>
        <div
          v-if="open && options.length > 0"
          class="absolute top-0 left-full ml-6 -mt-3.5 flex flex-col items-start gap-1.5"
        >
          <div
            v-for="(option, index) in options"
            :key="index"
            class="relative bg-default bg-opacity-50 ring-1 rounded text-sm whitespace-nowrap overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full"
            :class="
              theme.grayscale
                ? 'ring-black/50 before:bg-black/75'
                : 'ring-main/75 before:bg-main/10 transition-colors hover:ring-main'
            "
          >
            <div
              class="absolute top-0 left-0 w-full h-full z-0 pointer-events-none opacity-50"
            >
              <div
                :class="[
                  'absolute -top-[34.5rem] -left-[30rem] w-[60rem] h-[60rem] opacity-40',
                  theme.grayscale
                    ? 'bg-shadow-circle-grayscale'
                    : 'bg-shadow-circle',
                ]"
              ></div>
              <div
                :class="[
                  'absolute -top-[17.5rem] -left-[15.5rem] w-[60rem] h-[60rem] opacity-20',
                  theme.grayscale
                    ? 'bg-shadow-circle-grayscale'
                    : 'bg-shadow-circle',
                ]"
              ></div>
              <div
                :class="[
                  'absolute -bottom-[15rem] -right-[8.25rem] w-[46rem] h-[45rem] opacity-40',
                  theme.grayscale
                    ? 'bg-shadow-circle-grayscale'
                    : 'bg-shadow-circle',
                ]"
              ></div>
              <div
                :class="[
                  'absolute -bottom-[20.5rem] -right-[17.5rem] w-[60rem] h-[60rem] opacity-20',
                  theme.grayscale
                    ? 'bg-shadow-circle-grayscale'
                    : 'bg-shadow-circle',
                ]"
              ></div>
            </div>
            <div
              :class="[
                'relative py-1 px-3 leading-4 transition-colors text-white/80 hover:text-white',
                theme.grayscale ? 'hover:bg-black/50' : 'hover:bg-main/30',
              ]"
              @click="select(index)"
              v-html="optionHtml(option)"
            ></div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>
