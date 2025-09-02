import { createRouter, createWebHistory } from 'vue-router'
const ProductsListView = () => import('@/views/ProductsListView.vue')
const ProductCreateView = () => import('@/views/ProductCreateView.vue')

export default createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', redirect: '/products' },
        { path: '/products', name: 'products-list', component: ProductsListView },
        { path: '/products/new', name: 'product-create', component: ProductCreateView }
    ]
})