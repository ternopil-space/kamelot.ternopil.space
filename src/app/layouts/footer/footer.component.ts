import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateDirective } from '@wawjs/ngx-translate';

@Component({
	selector: 'app-footer',
	imports: [RouterLink, RouterLinkActive, TranslateDirective],
	templateUrl: './footer.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
	protected readonly navItems = [
		{ label: 'Навігація', icon: 'navigation', route: '/navigation', exact: true },
		{ label: 'Номери', icon: 'hotel', route: '/rooms', exact: true },
		{ label: 'Ресторан', icon: 'restaurant_menu', route: '/menu', exact: true },
		{ label: 'SPA', icon: 'spa', route: '/spa', exact: true },
		{ label: 'Контакти', icon: 'share', route: '/socials', exact: true },
	];
}
