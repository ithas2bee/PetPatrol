export type PetSpecies = "Dog" | "Cat";

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  ageLabel: string;
  image: string;
}

export interface CareTask {
  id: string;
  petId: string;
  title: string;
  category: "Feeding" | "Water" | "Activity" | "Health";
  completed: boolean;
  timeLabel: string;
}

export interface HealthReminder {
  id: string;
  petId: string;
  title: string;
  dateLabel: string;
}
