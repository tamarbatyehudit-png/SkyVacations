import api from "./api";

export interface Vacation {
  id: number;
  destination: string;
  description: string;
  start_date: string;
  end_date: string;
  price: number;
  image_filename: string;
  likesCount: number;
  isLiked: number;
}

export async function getVacations(): Promise<Vacation[]> {
  const response = await api.get("/api/vacations");
  return response.data;
}

export async function likeVacation(vacationId: number): Promise<void> {
  await api.post(`/api/likes/${vacationId}`);
}

export async function unlikeVacation(vacationId: number): Promise<void> {
  await api.delete(`/api/likes/${vacationId}`);
}

export async function addVacation(formData: FormData): Promise<void> {
  await api.post("/api/vacations", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

export async function updateVacation(id: number, formData: FormData): Promise<void> {
  await api.put(`/api/vacations/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

export async function deleteVacation(id: number): Promise<void> {
  await api.delete(`/api/vacations/${id}`);
}

export async function getVacationById(id: number): Promise<Vacation> {
  const response = await api.get(`/api/vacations/${id}`);
  return response.data;
}