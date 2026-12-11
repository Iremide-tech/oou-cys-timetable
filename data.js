// Default timetable data for OOU 100-Level Cyber Security
// Edit this file (or use Admin) to update the schedule

const DEFAULT_TIMETABLE = {
  lastUpdated: "2026-12-11",
  days: [
    {
      id: "monday",
      name: "MONDAY",
      icon: "📅",
      classes: [
        { time: "8:00 AM – 9:00 AM", course: "GST111", note: "Virtual", location: "" },
        { time: "9:00 AM – 10:00 AM", course: "OOU-GES151", note: "Virtual", location: "" },
        { time: "10:00 AM – 12:00 PM", course: "PHY101", note: "", location: "" }
      ]
    },
    {
      id: "tuesday",
      name: "TUESDAY",
      icon: "📅",
      classes: [
        { time: "8:00 AM – 10:00 AM", course: "COS101", note: "", location: "" },
        { time: "10:00 AM – 12:00 PM", course: "MTH101", note: "", location: "" },
        { time: "1:00 PM – 3:00 PM", course: "STA111", note: "", location: "" }
      ]
    },
    {
      id: "wednesday",
      name: "WEDNESDAY",
      icon: "💻",
      classes: [
        { time: "10:00 AM – 12:00 PM", course: "STA121", note: "FOR THOSE THAT ARE INTERESTED", location: "" }
      ]
    },
    {
      id: "thursday",
      name: "THURSDAY",
      icon: "📢",
      classes: [
        { time: "—", course: "No lecture listed", note: "Practical some times. Will be updated when and where", location: "" }
      ]
    },
    {
      id: "friday",
      name: "FRIDAY",
      icon: "🖥️",
      classes: [
        { time: "9:00 AM – 10:00 AM", course: "OOU-CSC103", note: "", location: "Computer Lab" },
        { time: "10:00 AM – 12:00 PM", course: "OOU-CSC105", note: "", location: "Senate Chamber" }
      ]
    }
  ]
};

// Make available globally
window.DEFAULT_TIMETABLE = DEFAULT_TIMETABLE;