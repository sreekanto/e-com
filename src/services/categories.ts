import { apiClient } from "./api"

export const fetchCategories = async(url: string): Promise<string[]> => {
    const { data } = await apiClient.get(`${url}`)
    // console.log(data)
    return data
}