<script setup lang="ts">
import { computed, ref } from 'vue';

const inputText = ref<string>('');
const outputText = ref<string>('');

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

const onClear = () => {
    inputText.value = outputText.value = '';
};

const buildLineCountHint = (text: string) => {
    if (!text) return;

    const lineCount = text.split('\n').length;
    if (!lineCount) return '';

    const linesText = lineCount === 1 ? 'linha' : 'linhas';
    return `${lineCount} ${linesText}`;
};

const inputLineCountHint = computed(() => buildLineCountHint(inputText.value));

const outputLineCountHint = computed(() => buildLineCountHint(outputText.value));
</script>

<template>
    <v-container class="py-5">
        <v-card max-width="1200" class="mx-auto px-1 py-3">
            <v-card-item title="Entrada">
                <v-textarea
                    v-model="inputText"
                    clearable
                    persistent-clear
                    autofocus
                    :hint="inputLineCountHint"
                    persistent-hint
                    variant="outlined"
                    @click:clear="onClear"
                ></v-textarea>
            </v-card-item>

            <v-card-text>
                <v-btn variant="tonal" color="secondary" @click="replaceText">Substituir</v-btn>
            </v-card-text>

            <v-card-item title="Saída">
                <v-textarea
                    id="outputTxt"
                    :model-value="outputText"
                    :readonly="true"
                    :hint="outputLineCountHint"
                    persistent-hint
                    variant="outlined"
                ></v-textarea>
                <v-btn variant="tonal" color="primary" class="mt-2" @click="copyOutput">Copiar</v-btn>
            </v-card-item>
        </v-card>
    </v-container>
</template>
