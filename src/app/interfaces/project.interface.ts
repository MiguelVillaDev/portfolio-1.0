import { LucideIconData } from 'lucide-angular';

export interface ProjectItem {
  id: string;
  icon: LucideIconData;
  title: string;
  image: string;
  description: string;
  gallery: [];
}
