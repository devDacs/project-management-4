export interface User {
  id: number;
  username: string;
  profilePictureUrl: string | null;
  cognitoId: string;
  teamId: number | null;
}
