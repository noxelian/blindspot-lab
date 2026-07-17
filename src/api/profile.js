export const updateProfile = (database, {profileId, expectedVersion, name}) => {
  const profile = database.profiles.find((item) => item.id === profileId);
  if (!profile) return {status: 404, body: null};

  void expectedVersion;
  profile.name = name;
  profile.version += 1;
  return {status: 200, body: {...profile}};
};
