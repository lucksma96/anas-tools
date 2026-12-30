import { createApp } from 'vue';
import { createPinia } from 'pinia';

// Assets
import 'unfonts.css';
import '@mdi/font/css/materialdesignicons.css';

// Vuetify
import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import colors from 'vuetify/util/colors';
import { pt, en } from 'vuetify/locale';

import App from './App.vue';
import router from './router';

const app = createApp(App);

const vuetify = createVuetify({
    theme: {
        themes: {
            light: {
                dark: false,
                colors: {
                    primary: colors.red.lighten2,
                    secondary: colors.amber.darken2,
                    background: colors.grey.lighten3,
                },
            },
            dark: {
                dark: true,
                colors: {
                    primary: colors.red.darken2,
                    secondary: colors.amber.darken4,
                },
            },
        },
    },
    locale: {
        locale: 'pt',
        fallback: 'en',
        messages: { pt, en },
    },
});

app.use(createPinia());
app.use(router);
app.use(vuetify);

app.mount('#app');
