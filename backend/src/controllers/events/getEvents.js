import httpStatus from "http-status";
import Event from "../../models/Event.js";

export async function getEvents(req, res) {
  try {
    const { archive } = req.query;
    const now = new Date();

    // Step 1: Automatically mark expired events as archived
    await Event.updateMany(
      { endDate: { $lt: now }, archived: { $ne: true } },
      { archived: true }
    );

    // Step 2: Build query based on archive flag
    const query = {};
    if (archive === "true") {
      query.archived = true; // show archived (including expired)
    } else {
      query.archived = { $ne: true };
      query.endDate = { $gte: now }; // only active
    }

    // Step 3: Fetch events
    const events = await Event.find(query)
      .populate("author", "name email")
      .sort({ startDate: 1, createdAt: -1 });

    return res.status(httpStatus.OK).json({ status: "Success", events });
  } catch (err) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ status: "Error", message: err.message });
  }
}
