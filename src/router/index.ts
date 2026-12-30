import { createRouter, createWebHistory } from 'vue-router';

const TextSubstitutionView = () => import('@/views/TextSubstitutionView.vue');

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [{ path: '/text-substitution', component: TextSubstitutionView }],
});

export default router;
