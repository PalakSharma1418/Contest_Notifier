import axios from "axios";

export const getContests = async (req, res) => {
  const { platform } = req.query;

  const response = await axios.get("https://kontests.net/api/v1/all");
  let contests = response.data;

  if (platform) {
    contests = contests.filter(
      c => c.site.toLowerCase() === platform.toLowerCase()
    );
  }

  res.json(contests);
};
