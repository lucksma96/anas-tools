<script setup lang="ts">
import { ref } from 'vue';

const drawer = ref(true);
</script>

<template>
    <v-app id="anas-utilities">
        <v-app-bar>
            <template v-slot:prepend>
                <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
            </template>

            <v-app-bar-title>Ana's Utilities</v-app-bar-title>
        </v-app-bar>

        <v-navigation-drawer v-model="drawer" temporary>
            <v-list>
                <v-list-item title="Substituição de Texto" link to="/text-substitution"></v-list-item>
            </v-list>
        </v-navigation-drawer>

        <v-main>
            <router-view v-slot="{ Component }">
                <v-fade-transition hide-on-leave>
                    <component :is="Component" />
                </v-fade-transition>
            </router-view>
        </v-main>
    </v-app>
</template>
