import { CollectionConfig } from "payload";

export const Projects:CollectionConfig = {
    slug:'projects',
    admin:{
        useAsTitle:'name'
    },
    fields:[
        {
            type:'text',
            name:'name',
            required:true,
        },
        {
            name:'description',
            type:'text',
            required:false,
        },
        {
            name:'category',
            type:'relationship',
            relationTo:'categories',
            required:true,
            hasMany:false,
        },
        {
            name:'thumbnail',
            type:'upload',
            relationTo:'media',
            
            hasMany:false,
        },
        {
            name:'media',
            type:'upload',
            relationTo:'media',
            hasMany:true,
        },
    ]
}