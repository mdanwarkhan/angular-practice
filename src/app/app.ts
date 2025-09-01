import { Component, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatSidenavModule, MatDrawer } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { BreakpointObserver, LayoutModule } from '@angular/cdk/layout';
import { AuthService } from './core/auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
    LayoutModule,
  ],
  styleUrls: ['./app.scss'],
})
export class App {
  @ViewChild(MatDrawer) drawer!: MatDrawer;
  isMobile = false;

  constructor(private breakpointObserver: BreakpointObserver, public auth: AuthService) {
    this.breakpointObserver.observe(['(max-width: 768px)']).subscribe((result) => {
      this.isMobile = result.matches;
      if (!this.isMobile) {
        this.drawer?.open();
      }
    });
  }

  toggleDrawer() {
    this.drawer.toggle();
  }

  onNavItemClick(): void {
    if (this.isMobile) {
      this.drawer.close();
    }
  }
}
