import { describe, it, expect } from "vitest";
import { generateAppointmentSlots } from "./appointment-slots";

describe("Appointment Slots", () => {
  it("should generate valid appointment slots", () => {
    const slots = generateAppointmentSlots();
    expect(slots).toBeDefined();
    expect(Array.isArray(slots)).toBe(true);
    expect(slots.length).toBeGreaterThan(0);

    slots.forEach((slot) => {
      expect(slot.id).toBeDefined();
      expect(slot.date).toBeDefined();
      expect(slot.time).toBeDefined();
    });
  });

  it("should generate slots in chronological order", () => {
    const slots = generateAppointmentSlots();
    for (let i = 1; i < slots.length; i++) {
      const prev = new Date(`${slots[i - 1].date}T${slots[i - 1].time}`);
      const curr = new Date(`${slots[i].date}T${slots[i].time}`);
      expect(curr.getTime()).toBeGreaterThanOrEqual(prev.getTime());
    }
  });
});
