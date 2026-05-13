import { revalidatePath } from "next/cache";


export function revalidateClients() {
    revalidatePath('/clients')
}
export function revalidateProjects() {
    revalidatePath('/projects')
}