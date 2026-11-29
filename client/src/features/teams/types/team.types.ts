export interface Team {
  id: number;
  teamName: string;
  productOwnerUserId: number | null;
  projectManagerUserId: number | null;

  teamProductOwner: TeamMemberSummary | null;
  teamProjectManager: TeamMemberSummary | null;
}
export interface TeamMemberSummary {
  username: string;
  profilePictureUrl: string | null;
}
