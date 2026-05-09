import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeedPage } from './feed.page';

describe('FeedPage', () => {
  let component: FeedPage;
  let fixture: ComponentFixture<FeedPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FeedPage]
    }).compileComponents();

    fixture = TestBed.createComponent(FeedPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create FeedPage', () => {
    expect(component).toBeTruthy();
  });

  it('should have posts', () => {
    expect(component.posts.length).toBeGreaterThan(0);
  });
});
