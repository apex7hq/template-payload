
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })

export async function getClients() {
    return payload.find({
        collection: 'Clients',
        depth: 1,
        sort: 'name',
    })
}

export async function getProjects() {
    return payload.find({
        collection: 'projects',
        depth: 1,
        sort: 'createdAt',
    })
}
