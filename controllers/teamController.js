import Team from "../models/Team.js";
import fs from "fs";
import path from "path";

// Ensure uploads directory exists
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

export const getTeamMembers = async (req, res) => {
  try {
    const members = await Team.find().sort({ order: 1, createdAt: -1 });
    res.json({ members });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch team members" });
  }
};

export const createTeamMember = async (req, res) => {
  try {
    const { name, title, bio, order } = req.body;

    // Validation
    if (!name || !name.trim()) {
      return res.status(400).json({ error: "Name is required" });
    }
    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }

    const memberData = {
      name: name.trim(),
      title: title.trim(),
      bio: bio ? bio.trim() : "",
      order: order ? parseInt(order) : 0,
    };

    // Handle avatar if file was uploaded
    if (req.file) {
      memberData.avatar = `${process.env.BASE_URL || "http://localhost:5000"}/uploads/${req.file.filename}`;
    }

    const member = await Team.create(memberData);
    res.status(201).json(member);
  } catch (error) {
    // Clean up uploaded file if error occurs
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error("Error deleting file:", err);
      });
    }
    res.status(500).json({ error: "Failed to create team member" });
  }
};

export const updateTeamMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, title, bio, order } = req.body;

    // Validation
    if (!name || !name.trim()) {
      if (req.file) {
        fs.unlink(req.file.path, (err) => {
          if (err) console.error("Error deleting file:", err);
        });
      }
      return res.status(400).json({ error: "Name is required" });
    }
    if (!title || !title.trim()) {
      if (req.file) {
        fs.unlink(req.file.path, (err) => {
          if (err) console.error("Error deleting file:", err);
        });
      }
      return res.status(400).json({ error: "Title is required" });
    }

    // Get current member to check for old avatar
    const currentMember = await Team.findById(id);
    if (!currentMember) {
      if (req.file) {
        fs.unlink(req.file.path, (err) => {
          if (err) console.error("Error deleting file:", err);
        });
      }
      return res.status(404).json({ error: "Team member not found" });
    }

    const updateData = {
      name: name.trim(),
      title: title.trim(),
      bio: bio ? bio.trim() : "",
      order: order ? parseInt(order) : 0,
    };

    // Handle avatar if new file was uploaded
    if (req.file) {
      // Delete old avatar if it exists
      if (currentMember.avatar) {
        const oldFilePath = currentMember.avatar.split("/uploads/")[1];
        const fullPath = path.join(uploadDir, oldFilePath);
        fs.unlink(fullPath, (err) => {
          if (err) console.error("Error deleting old avatar:", err);
        });
      }
      updateData.avatar = `${process.env.BASE_URL || "http://localhost:5000"}/uploads/${req.file.filename}`;
    }

    const member = await Team.findByIdAndUpdate(id, updateData, { new: true });
    res.json(member);
  } catch (error) {
    // Clean up uploaded file if error occurs
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error("Error deleting file:", err);
      });
    }
    res.status(500).json({ error: "Failed to update team member" });
  }
};

export const deleteTeamMember = async (req, res) => {
  try {
    const { id } = req.params;

    const member = await Team.findByIdAndDelete(id);
    if (!member) {
      return res.status(404).json({ error: "Team member not found" });
    }

    // Delete avatar file if it exists
    if (member.avatar) {
      const fileName = member.avatar.split("/uploads/")[1];
      const filePath = path.join(uploadDir, fileName);
      fs.unlink(filePath, (err) => {
        if (err) console.error("Error deleting avatar:", err);
      });
    }

    res.json({ success: true, message: "Team member deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete team member" });
  }
};