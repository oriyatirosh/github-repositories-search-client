export interface Owner {
  login: string;
  avatarUrl: string;
}

export interface Repository {
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string | null;
  owner: Owner;
}
export interface OwnerResponse {
  Login: string;
  AvatarUrl: string;
}
export interface RepositoryResponse {
  Name: string;
  FullName: string;
  HtmlUrl: string;
  Description: string | null;
  Owner: OwnerResponse;
}
