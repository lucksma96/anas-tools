<script setup lang="ts">
import { ref } from 'vue';

const inputText = ref<string>();
const outputText = ref<string>();

const replaceText = () => {
    const rgx = /(\w)(,)?\r?\n([a-zA-Z])/g;
    const rplc = '$1$2 $3';

    outputText.value = inputText.value?.replaceAll(rgx, rplc);
};

const copyOutput = async () => {
    if (!outputText.value) return;

    try {
        await navigator.clipboard.writeText(outputText.value);
    } catch (e) {
        console.error(e);
    }
};
</script>

<template>
    <v-container class="py-5">
        <v-card max-width="1200" class="mx-auto" elevation="2" rounded="xl">
            <v-card-item title="Entrada">
                <v-textarea v-model="inputText" clearable variant="outlined"></v-textarea>
            </v-card-item>

            <v-card-text>
                <v-btn variant="tonal" @click="replaceText">Substituir</v-btn>
            </v-card-text>

            <v-card-item title="Saída">
                <v-textarea id="outputTxt" :model-value="outputText" :readonly="true" variant="outlined"></v-textarea>
            </v-card-item>

            <v-card-actions>
                <v-btn @click="copyOutput">Copiar</v-btn>
            </v-card-actions>
        </v-card>
    </v-container>
</template>
