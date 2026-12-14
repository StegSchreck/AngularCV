export class CvItem {
  title!: string;
  subtitle!: string;
  begin?: string;
  end?: string;
  description?: string;
  tags?: string[];
  link?: string;
  thumbnail?: string;
  attachment?: string;
  positions?: CvItem[];
}
