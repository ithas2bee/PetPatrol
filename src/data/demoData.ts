import type { CareTask, HealthReminder, Pet } from "../types";

export const demoPets: Pet[] = [
  {
    id: "buddy",
    name: "Buddy",
    species: "Dog",
    breed: "Golden Retriever",
    ageLabel: "3 years old",
    image: "/pet-patrol/images/dog-placeholder.svg",
  },
  {
    id: "whiskers",
    name: "Whiskers",
    species: "Cat",
    breed: "Domestic Shorthair",
    ageLabel: "2 years old",
    image: "/pet-patrol/images/cat-placeholder.svg",
  },
];

export const demoTasks: CareTask[] = [
  { id: "buddy-breakfast", petId: "buddy", title: "Breakfast", category: "Feeding", completed: false, timeLabel: "8:00 AM" },
  { id: "buddy-water", petId: "buddy", title: "Refresh water bowl", category: "Water", completed: true, timeLabel: "9:00 AM" },
  { id: "buddy-walk", petId: "buddy", title: "Daily walk", category: "Activity", completed: false, timeLabel: "4:00 PM" },
  { id: "whiskers-breakfast", petId: "whiskers", title: "Breakfast", category: "Feeding", completed: true, timeLabel: "8:00 AM" },
  { id: "whiskers-water", petId: "whiskers", title: "Refresh water bowl", category: "Water", completed: false, timeLabel: "9:00 AM" },
];

export const demoReminders: HealthReminder[] = [
  { id: "buddy-vet", petId: "buddy", title: "Routine veterinary checkup", dateLabel: "January 12" },
  { id: "whiskers-vaccine", petId: "whiskers", title: "Vaccination reminder", dateLabel: "January 20" },
];
