import { createRouter, createWebHistory } from 'vue-router'
import EventListView from '@/views/EventListView.vue'
import AboutView from '@/views/AboutView.vue'
import StudentListView from '@/views/StudentListView.vue'
// import EventDetailView from '@/views/EventDetailView.vue'
import EventDetailView from '@/views/event/DetailView.vue'
import EventRegisterView from '@/views/event/RegisterView.vue'
import EventEditView from '@/views/event/EditView.vue'
import EventLayoutView from '@/views/event/LayoutView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import NetworkErrorView from '@/views/NetworkErrorView.vue'

const routes = [
  {
    path: '/events',
    name: 'event-list-view',
    component: EventListView,
    props: (route) => ({
      page: Number(route.query.page) || 1,
      // pageSize will be passed from App.vue via RouterView


    }),
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
  },
  {
    path: '/students',
    name: 'student-list-view',
    component: StudentListView,
  },
  {
    path: '/event/:id',
    name: 'event-layout-view',
    component: EventLayoutView,
    props: true,
    children: [
      {
        path: '',
        name: 'event-detail-view',
        component: EventDetailView,
        props: true,
      },
      {
        path: 'register',
        name: 'event-register-view',
        component: EventRegisterView,
        props: true,
      },
      {
        path: 'edit',
        name: 'event-edit-view',
        component: EventEditView,
        props: true,
      },
    ],
  },
  {
    path: '/network-error',
    name: 'network-error-view',
    component: NetworkErrorView
  },
  {
    path: '/404/:resource',
    name: '404-resource-view',
    component: NotFoundView,
    props: true
  },
  {
    path: '/:catchAll(.*)',
    name: 'not-found',
    component: NotFoundView
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
