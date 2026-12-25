import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { WhatsAppService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-site-footer',
  imports: [MatIcon],
  templateUrl: './site-footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  private readonly whatsapp = inject(WhatsAppService);

  protected readonly site = SITE_CONFIG;
  protected readonly year = new Date().getFullYear();
  protected readonly chatLink = computed(() => this.whatsapp.buildChatLink());
}
