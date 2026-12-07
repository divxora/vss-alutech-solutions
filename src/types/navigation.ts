export type PageRoute = 'home' | 'about' | 'solutions' | 'sectors' | 'contact';

export type SeoRouteKey =
  | 'home'
  | 'about'
  | 'solutions'
  | 'industries'
  | 'contact'
  | 'brochure'
  | 'privacy'
  | 'terms';

export interface NavigationState {
  currentPage: PageRoute;
  targetSection?: string;
}
