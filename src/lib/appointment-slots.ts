// Generate appointment slots for next 7 days, 9 AM - 5 PM, 1hr intervals
export function generateAppointmentSlots(): {
  id: string;
  date: string;
  time: string;
}[] {
  const slots: { id: string; date: string; time: string }[] = [];
  const now = new Date();
  const startHour = 9;
  const endHour = 17;
  let idCounter = 1;

  for (let dayOffset = 1; dayOffset <= 7; dayOffset++) {
    const date = new Date(now);
    date.setDate(now.getDate() + dayOffset);

    // Skip weekends for demonstration
    if (date.getDay() === 0 || date.getDay() === 6) continue;

    const dateStr = date.toISOString().split("T")[0];

    for (let hour = startHour; hour < endHour; hour++) {
      const timeStr = `${hour.toString().padStart(2, "0")}:00`;
      slots.push({
        id: `slot-${idCounter++}`,
        date: dateStr,
        time: timeStr,
      });
    }
  }

  return slots;
}
