import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RoomService } from '../../feature/room/room.service';
import { TranslateDirective } from '@wawjs/ngx-translate';

type ContactLink = {
	label: string;
	href: string;
	description: string;
};

@Component({
	imports: [NgOptimizedImage, RouterLink, TranslateDirective],
	templateUrl: './rooms.component.html',
	styleUrl: './rooms.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoomsComponent {
	private readonly _roomService = inject(RoomService);

	protected readonly amenities = [
		'Комфортні номери',
		'Сніданки',
		'Ресторан на території',
		'Рум-сервіс',
		'Wi-Fi у номерах',
		'Охоронне паркування',
		'Цілодобовий ресепшн',
		'Лаундж-бар',
	];
	protected readonly loadingCards = [1, 2, 3];
	protected readonly rooms = this._roomService.rooms;
	protected readonly isLoading = this._roomService.isLoading;
	protected readonly hasRooms = computed(() => this.rooms().length > 0);

	protected readonly contactLinks: ContactLink[] = [
		{
			label: 'Зателефонувати (готель)',
			href: 'tel:+380673545686',
			description: '+38 067 354 56 86',
		},
		{
			label: 'Зателефонувати (готель)',
			href: 'tel:+380352514747',
			description: '+38 0352 51 47 47',
		},
		{
			label: 'Email (готель)',
			href: 'mailto:office@hotel-kamelot.te.ua',
			description: 'office@hotel-kamelot.te.ua',
		},
	];

	constructor() {
		effect(() => {
			this._roomService.loadTranslations();
		});
	}
}
