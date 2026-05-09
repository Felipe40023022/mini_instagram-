import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonLabel, IonTitle, IonContent, IonItem, IonAvatar, IonList } from "@ionic/angular/standalone";

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonList, IonAvatar, IonItem, IonHeader, IonToolbar, IonTitle, IonLabel, IonContent]
})
export class HomePage {
  followedUsers = [
    { id: 1, name: 'Sarah Johnson', avatar: 'assets/avatars/sarah.png', postsCount: 89 },
    { id: 2, name: 'Mike Chen', avatar: 'assets/avatars/mike.png', postsCount: 45 },
    { id: 3, name: 'Lisa Martinez', avatar: 'assets/avatars/lisa.png', postsCount: 120 }
  ];

  constructor(private router: Router) {}

  goToProfile(user: any) {
    this.router.navigate(['/profile', user.id]);
  }
}
