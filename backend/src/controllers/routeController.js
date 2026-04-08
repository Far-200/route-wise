import { getShortestRoute } from "../services/graphService.js";

export function getRoute(req, res) {
  const { start, end } = req.query;

  if (!start || !end) {
    return res.status(400).json({
      error: "start and end are required",
    });
  }

  try {
    const result = getShortestRoute(start, end);

    res.json(result);
  } catch (err) {
    res.status(500).json({
      error: "Something went wrong",
    });
  }
}
