export const buildProfileImageUrl = (key) => {
  if (!key) return "/default-avatar.png";

  return `https://learning-bucket-y792ha.s3.eu-west-1.amazonaws.com/${key}`;
};
