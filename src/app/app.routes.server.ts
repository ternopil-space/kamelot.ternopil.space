import { RenderMode, ServerRoute } from '@angular/ssr';
import { dishSlugs } from './feature/dish/dish.data';
import { eventSlugs } from './feature/event/event.service';
import { roomSlugs } from './feature/room/room.service';

export const serverRoutes: ServerRoute[] = [
	{
		path: 'dish/:slug',
		renderMode: RenderMode.Prerender,
		async getPrerenderParams() {
			return dishSlugs.map((slug) => ({ slug }));
		},
	},
	{
		path: 'event/:slug',
		renderMode: RenderMode.Prerender,
		async getPrerenderParams() {
			return eventSlugs.map((slug) => ({ slug }));
		},
	},
	{
		path: 'room/:slug',
		renderMode: RenderMode.Prerender,
		async getPrerenderParams() {
			return roomSlugs.map((slug) => ({ slug }));
		},
	},
	{
		path: '**',
		renderMode: RenderMode.Prerender,
	},
];
