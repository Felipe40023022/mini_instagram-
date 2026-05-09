import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-feed',
  templateUrl: 'feed.page.html',
  styleUrls: ['feed.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent
  ]
})
export class FeedPage {
  posts = [
    {
      id: 1,
      user: { name: 'Sarah Johnson', avatar: 'assets/avatars/sarah.png' },
      content: 'Explorando las montañas 🌄',
      image: 'assets/posts/mountain.jpg',
      date: new Date()
    },
    {
      id: 2,
      user: { name: 'Mike Chen', avatar: 'assets/avatars/mike.png' },
      content: 'Nueva receta de pasta 🍝',
      image: 'assets/posts/pasta.jpg',
      date: new Date()
    }
  ];

  likePost(post: any) {
    console.log('Liked post:', post.id);
  }

  commentPost(post: any) {
    console.log('Comment on post:', post.id);
  }
}
