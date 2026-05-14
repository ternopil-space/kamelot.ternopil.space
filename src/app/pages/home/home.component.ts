import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective } from '@wawjs/ngx-translate';
import { companyProfile } from '../../feature/company/company.data';
import { EventService } from '../../feature/event/event.service';
import { ReviewService } from '../../feature/review/review.service';
import { RoomService } from '../../feature/room/room.service';

type FeaturePreview = {
	eyebrow: string;
	title: string;
	summary: string;
	meta?: string;
	itemRoute: string;
	allRoute: string;
	seeAllLabel: string;
	imageSrc?: string;
	imageAlt?: string;
};

@Component({
	imports: [NgOptimizedImage, RouterLink, TranslateDirective],
	templateUrl: './home.component.html',
	styleUrl: './home.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
	private readonly _eventService = inject(EventService);
	private readonly _reviewService = inject(ReviewService);
	private readonly _roomService = inject(RoomService);

	protected readonly company = companyProfile;
	protected readonly horecaHighlights = [
		'Comfortable hotel rooms, a daily restaurant with breakfast service, and a 24/7 SPA zone all in one location.',
		'Conference halls, banquet spaces, and summer gazebos for hosting corporate events, weddings, and celebrations.',
		'Convenient city location with secure parking, Wi-Fi, and a professional team ready to support every guest.',
	];
	protected readonly featurePreviews = computed(() => {
		const event = this._eventService.events()[0];
		const review = this._reviewService.reviews()[0];
		const room = this._roomService.rooms()[0];
		const previews: Array<FeaturePreview | null> = [
			room
				? {
						eyebrow: 'Room',
						title: room.name,
						summary: room.description,
						meta: room.price,
						itemRoute: `/room/${room.slug}`,
						allRoute: '/rooms',
						seeAllLabel: 'See all rooms',
						imageSrc: room.image,
						imageAlt: room.imageAlt,
					}
				: null,
			event
				? {
						eyebrow: 'Event',
						title: event.title,
						summary: event.summary,
						meta: event.dateLabel,
						itemRoute: `/event/${event.slug}`,
						allRoute: '/events',
						seeAllLabel: 'See all events',
					}
				: null,
			review
				? {
						eyebrow: 'Guest feedback',
						title: review.title,
						summary: review.body,
						meta: review.author,
						itemRoute: `/review/${review.slug}`,
						allRoute: '/reviews',
						seeAllLabel: 'See all reviews',
					}
				: null,
		];

		return previews.filter((preview): preview is FeaturePreview => preview !== null);
	});

	constructor() {
		effect(() => {
			this._eventService.loadTranslations();
			this._reviewService.loadTranslations();
			this._roomService.loadTranslations();
		});
	}
}
