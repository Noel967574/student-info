import Event from "../../models/Event.js";
import httpStatus from "http-status";

export async function archiveEvent(req, res) {
  try {
    const { id } = req.params;
    const { archived } = req.body;
    const updated = await Event.findByIdAndUpdate(id, { archived }, { new: true });

    if (!updated) return res.status(httpStatus.NOT_FOUND).json({ status: "Not Found", message: "Event not found" });
    return res.status(httpStatus.OK).json({ status: "Success", event: updated, message: archived ? "Event archived" : "Event unarchived" });
  } catch (err) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ status: "Error", message: err.message });
  }
}
