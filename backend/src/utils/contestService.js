const contests = [
  {
    name: "Codeforces Round #945",
    platform: "codeforces",
    startTime: new Date("2026-01-25T20:00:00")
  }
];

function getThisWeekContests(platforms) {
  return contests.filter(c => platforms.includes(c.platform));
}

function getContestsStartingIn2Hours(platforms) {
  const now = new Date();
  return contests.filter(c => {
    const diff = (c.startTime - now) / (1000 * 60 * 60);
    return diff <= 2 && diff > 1.8 && platforms.includes(c.platform);
  });
}

module.exports = {
  getThisWeekContests,
  getContestsStartingIn2Hours
};
