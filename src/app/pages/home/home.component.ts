import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective } from '@wawjs/ngx-translate';
import { companyProfile } from '../../feature/company/company.data';

type ServiceCard = {
	icon: string;
	title: string;
	summary: string;
	route: string;
	label: string;
};

@Component({
	imports: [NgOptimizedImage, RouterLink, TranslateDirective],
	templateUrl: './home.component.html',
	styleUrl: './home.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
	protected readonly company = companyProfile;
	protected readonly services: ServiceCard[] = [
		{
			icon: 'hotel',
			title: 'Готель',
			summary: '6 категорій комфортних номерів, цілодобовий ресепшн, безкоштовне паркування',
			route: '/rooms',
			label: 'Переглянути номери',
		},
		{
			icon: 'restaurant_menu',
			title: 'Ресторан',
			summary: 'Українська та європейська кухня, сніданки, бізнес-ланчі, банкети, рум-сервіс',
			route: '/menu',
			label: 'Переглянути меню',
		},
		{
			icon: 'spa',
			title: 'SPA',
			summary: 'Сауна з басейном, велика сауна, контрастний басейн та масаж. Цілодобово.',
			route: '/spa',
			label: 'Дізнатись більше',
		},
		{
			icon: 'event_available',
			title: 'Конференції та банкети',
			summary: 'Конференц-зал, переговорна кімната, літні альтанки. Обладнання, Wi-Fi, паркування.',
			route: '/events',
			label: 'Дізнатись більше',
		},
	];
	protected readonly benefits = [
		'Охоронне паркування',
		'Цілодобовий ресепшн',
		'Рум-сервіс',
		'Wi-Fi у всіх номерах',
		'SPA 24/7',
		'2 км від центру міста',
	];
}
