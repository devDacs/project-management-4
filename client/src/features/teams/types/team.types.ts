export interface Team {
  id: number;
  teamName: string;
  productOwnerUserId: number | null;
  projectManagerUserId: number | null;
}
