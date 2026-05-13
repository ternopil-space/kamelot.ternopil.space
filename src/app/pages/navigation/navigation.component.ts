import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective } from '@wawjs/ngx-translate';

@Component({
	imports: [RouterLink, TranslateDirective],
	templateUrl: './navigation.component.html',
	styleUrl: './navigation.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationComponent {
	protected readonly navItems = [
		{ label: 'Готель та номери', icon: 'hotel', route: '/rooms' },
		{ label: 'Ресторан', icon: 'restaurant_menu', route: '/menu' },
		{ label: 'SPA', icon: 'spa', route: '/spa' },
		{ label: 'Конференції та банкети', icon: 'event_available', route: '/events' },
		{ label: 'Галерея', icon: 'photo_library', route: '/gallery' },
		{ label: 'Про комплекс', icon: 'info', route: '/about' },
		{ label: 'Контакти', icon: 'contact_phone', route: '/socials' },
	];
}
