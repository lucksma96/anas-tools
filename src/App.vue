<script setup lang="ts"></script>

<template>
    <v-app id="anastools">
        <v-navigation-drawer class="pt-4" color="grey-lighten-3" model-value>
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
