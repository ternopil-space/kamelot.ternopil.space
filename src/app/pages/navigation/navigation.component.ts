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
		{ label: 'About us', icon: 'info', route: '/about' },
		{ label: 'Rooms', icon: 'hotel', route: '/rooms' },

		{ label: 'Menu', icon: 'restaurant_menu', route: '/menu' },
		{ label: 'Spa', icon: 'spa', route: '/spa' },

		{ label: 'Events', icon: 'event', route: '/events' },
		{ label: 'Gallery', icon: 'photo_library', route: '/gallery' },

		{ label: 'FAQ', icon: 'help', route: '/questions' },
		{ label: 'Contacts', icon: 'contact_mail', route: '/contacts' },
	];
}
