import { Routes } from '@angular/router';
import { buildRouteMeta } from './services/seo.utils';

export const routes: Routes = [
	{
		path: '',
		data: {
			meta: buildRouteMeta('/'),
		},
		loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
	},
	{
		path: 'menu',
		data: {
			meta: buildRouteMeta('/menu'),
		},
		loadComponent: () => import('./pages/menu/menu.component').then((m) => m.MenuComponent),
	},
	{
		path: 'about',
		data: {
			meta: buildRouteMeta('/about'),
		},
		loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
	},
	{
		path: 'spa',
		data: {
			meta: buildRouteMeta('/spa'),
		},
		loadComponent: () => import('./pages/spa/spa.component').then((m) => m.SpaComponent),
	},
	{
		path: 'favorites',
		data: {
			meta: buildRouteMeta('/favorites'),
		},
		loadComponent: () => import('./pages/menu/menu.component').then((m) => m.MenuComponent),
	},
	{
		path: 'rooms',
		data: {
			meta: buildRouteMeta('/rooms'),
		},
		loadComponent: () => import('./pages/rooms/rooms.component').then((m) => m.RoomsComponent),
	},
	{
		path: 'navigation',
		data: {
			meta: buildRouteMeta('/navigation'),
		},
		loadComponent: () =>
			import('./pages/navigation/navigation.component').then((m) => m.NavigationComponent),
	},
	{
		path: 'gallery',
		data: {
			meta: buildRouteMeta('/gallery'),
		},
		loadComponent: () =>
			import('./pages/gallery/gallery.component').then((m) => m.GalleryComponent),
	},
	{
		path: 'dish/:slug',
		loadComponent: () => import('./pages/dish/dish.component').then((m) => m.DishComponent),
	},
	{
		path: 'room/:slug',
		loadComponent: () => import('./pages/room/room.component').then((m) => m.RoomComponent),
	},
	{
		path: 'events',
		data: {
			meta: buildRouteMeta('/events'),
		},
		loadComponent: () =>
			import('./pages/events/events.component').then((m) => m.EventsComponent),
	},
	{
		path: 'event/:slug',
		loadComponent: () => import('./pages/event/event.component').then((m) => m.EventComponent),
	},
	{
		path: 'questions',
		data: {
			meta: buildRouteMeta('/questions'),
		},
		loadComponent: () =>
			import('./pages/questions/questions.component').then((m) => m.QuestionsComponent),
	},
	{
		path: 'contacts',
		data: {
			meta: buildRouteMeta('/contacts'),
		},
		loadComponent: () =>
			import('./pages/socials/socials.component').then((m) => m.SocialsComponent),
	},
	{
		path: '**',
		redirectTo: '/',
	},
];
